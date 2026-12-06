// Local, extractive drafts. No model, executable transcript or network access.
import {prepare,archive,publicRows} from './bundle.js'
import {facts, redact} from './recipe.js'
import { createHash, randomUUID } from 'node:crypto'
import { mkdir, readFile, writeFile, rename, rm, stat, readdir, lstat } from 'node:fs/promises'
import { join } from 'node:path'
const hash = s => createHash('sha256').update(s).digest('hex').slice(0,24)
const clean = s => redact(String(s || '')).replace(/[\u0000-\u0008]/g,'').trim()
export const DEFAULTS=Object.freeze({enabled:true,repeats:3,minChars:0})
function validSettings(s){
  return s && typeof s.enabled==='boolean' && [2,3,5].includes(s.repeats) &&
    Number.isSafeInteger(s.minChars) && s.minChars>=0 && s.minChars<=100000
}
const words = s => {
  const text = s.toLowerCase().replace(/https?:\/\/\S+|\d+/g,' ').replace(/请帮我|帮我|麻烦|please|could you|can you/gi,' ')
  const out = new Set(text.match(/[a-z]{3,}/g)?.filter(w=>!['the','and','for','this','that','with','from','into','then'].includes(w)) || [])
  for(const run of text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]+/gu)||[]) for(let i=1;i<run.length;i++)out.add(run.slice(i-1,i+1))
  return [...out].slice(0,100)
}
function sim(a,b){ const s=new Set(b); return a.filter(x=>s.has(x)).length/Math.max(1,Math.sqrt(a.length*b.length)) }
const visible = blocks => (blocks || []).filter(x=>x.type==='text').map(x=>x.text).join('\n')
export function extract(events, id, turn) {
  const end = events.findLastIndex(e=>e.type==='turn/end' && e.data.turn===turn)
  if(end<0 || events[end].data.reason?.kind!=='completed') return null
  let start=end-1
  while(start>=0 && events[start].type!=='turn/start')start--
  if(start<0 || events[start].data.turn!==turn)return null
  const rows=events.slice(start+1,end)
  const prompt=clean(rows.filter(e=>e.type==='user/message' && e.data.source?.kind==='user').map(e=>visible(e.data.content)).join('\n')).slice(0,500)
  const rawAnswer=rows.filter(e=>e.type==='assistant/message').map(e=>visible(e.data.message?.content)).filter(Boolean).at(-1) || ''
  const answer=clean(rawAnswer).slice(0,9000)
  if(!prompt || !answer)return null
  const lines=answer.replace(/\x60{3}[\s\S]*?(?:\x60{3}|$)/g,'').split(/\n+/).map(x=>x.trim()).filter(Boolean)
  const steps=lines.filter(x=>/^(?:[-*•]|\d+[.)、]|第.{1,3}步)/u.test(x)).map(x=>x.replace(/^(?:[-*•]|\d+[.)、])\s*/,'').trim()).filter(x=>x.length>3)
  const tools=[...new Set(rows.filter(e=>e.type==='tool/call').map(e=>e.data.name).filter(Boolean))]
  const ordered=/先.{2,120}(?:再|然后|最后)|\bfirst\b.{2,150}\bthen\b/is.test(answer)
  const signal=steps.length>=2?'steps':ordered?'sequence':tools.length>=2?'tools':null
  const procedural=Boolean(signal)
  let replyChars=0
  for(const ch of rawAnswer){if(!/\s/u.test(ch) && ++replyChars===100000)break}
  return { ...facts(lines),...facts(prompt.split(/\n+/)),replyChars,signal,key:hash(id+'/'+turn),turn,id,title:prompt.split('\n')[0].slice(0,75),goal:prompt,body:(steps.length>=2?steps.slice(0,8):lines.slice(0,8)).map(x=>x.slice(0,400)).join('\n').slice(0,2400),terms:words(prompt),procedural,time:events[end].time || Date.now() }
}
export function latest(events,id){
  const recent=[]
  for(let i=events.length-1;i>=0 && recent.length<4;i--) if(events[i].type==='turn/end'){
    let s=i-1; while(s>=0 && events[s].type!=='turn/start')s--
    const t=extract(events.slice(Math.max(s,0),i+1),id,events[i].data.turn)
    if(t?.body)recent.push(t)
    i=Math.max(s,0)
  }
  // Acknowledgements such as “好的” should not displace the method just discussed.
  return recent[0] && /^(?:好的?|继续|可以|谢谢|对|没问题|ok(?:ay)?|yes|thanks|continue)[。.!！\s]*$/i.test(recent[0].goal) ? recent.slice(1).find(t=>t.procedural) || recent[0] : recent[0]
}
// Explicit replay only. Work on each completed turn once, in its original session.
export function scanHistory(events,sid){
  let start=-1,completed=0,total=0
  const groups=[],others=[],seen=new Set()
  for(let i=0;i<events.length;i++){
    const e=events[i]
    if(e.type==='turn/start'){total++;start=i;continue}
    if(e.type!=='turn/end' || start<0)continue
    const slice=events.slice(start,i+1);start=-1
    if(e.data.reason?.kind!=='completed' || seen.has(e.data.turn))continue
    seen.add(e.data.turn);completed++
    const t=extract(slice,sid,e.data.turn)
    if(!t?.body)continue
    const evidenceFields=Object.fromEntries(['when','inputs','output','checks','limits','example'].filter(k=>t[k]).map(k=>[k,t[k]]))
    const uncertain=/(?:未确定|没定|待讨论|还没想好|not decided|undecided)/i.test(t.goal)
    const corrected=/(?:改为|改成|最终用|以这次为准|instead use|use .+ instead)/i.test(t.goal)
    const fallback={...evidenceFields,key:t.key,title:t.title,goal:t.goal,body:t.body,ref:{session:sid,turn:t.turn},count:1,sources:[{session:sid,turn:t.turn,excerpt:t.title.slice(0,64),signal:t.signal}]}
    others.push(fallback)
    const previousGroup=groups.find(g=>g.ref?.turn===t.turn-1)
    if(previousGroup && (uncertain||corrected)){
      // Only substitute an explicit old/new pair inside the immediately preceding method.
      // Never infer a replacement for an ambiguous or unrelated discussion.
      const pair=t.goal.match(/(?:不要再用|不要用|不再用|不要|把)\s*[「“"']?([^，,。；;\n」”"']{1,80})[」”"']?\s*[，,]?\s*(?:统一)?改(?:成|为)\s*[「“"']?([^。；;\n」”"']{1,100})/u)
      if(pair && !uncertain){const old=pair[1].trim(),replacement=pair[2].trim()
        for(const k of ['body','inputs','output','checks','limits','example'])
          if(previousGroup[k]?.includes(old))previousGroup[k]=previousGroup[k].replaceAll(old,replacement)
      }

      previousGroup.questions=[...new Set([...(previousGroup.questions||[]),t.goal.slice(0,500)])].slice(-5)
      previousGroup.sources.push({session:sid,turn:t.turn,excerpt:t.goal.slice(0,64),signal:t.signal})
      if(!t.procedural)continue
    }
    if(!t.procedural || /^[{\[]/.test(t.goal.trim()))continue
    const raw=slice.filter(x=>x.type==='assistant/message').map(x=>visible(x.data.message?.content)).filter(Boolean).at(-1)||''
    const lines=clean(raw).slice(0,12000).replace(/`{3}[\s\S]*?(?:`{3}|$)/g,'').split(/\n+/)
    const steps=lines.map(x=>x.trim().match(/^(?:[-*•]\s+|\d+[.)、]\s*|第.{1,3}步[：:、\s]*)\s*(.+)$/u)?.[1])
      .filter(Boolean).map(x=>x.replace(/\*\*|`/g,'').trim())
    // Lists of facts, headings and status summaries are poor skill instructions.
    const action=/(?:^[^：:]{0,14}[：:]\s*|^(?:先|再|然后|最后|把|将|在|用|从|按|去|把它|请|依次)?|→\s*)(?:阅读|核验|隔离|切段|解析|合并|导入|打开|选择?|找到?|创建|比较|归类|分类|列出|清理|写入|检查|导出|记录|保存|标注|安装|读取|扫描|定位|复核|验证|确认|测试|筛选|整理|提取|提炼|备份|重启|删除|运行|提交|切换|设置|收集|拆分|汇总|核对|对比|更新|生成|点击|复制|输入|启动|准备|添加|抽取|设计|remove\b|check\b|verify\b|collect\b|compare\b|review\b|sort\b|label\b|group\b|save\b|make\b|create\b|add\b|copy\b|export\b|write\b|test\b|run\b|open\b|choose\b|select\b|read\b|install\b|filter\b|validate\b|extract\b|record\b|build\b|set\b)/i
    const actionable=steps.filter(x=>x.length>3 && !/^(?:我|已完成|已安装|上次|刚刚)/.test(x) && (action.test(x) ||
      /^(?:在.{1,15}(?:后|中|前|里)|每次.{1,15}后|改完后|首先|完成后|随后)[，,、\s]*(?:运行|检查|验证|核对|保存|同步|测试|移除|提交)/.test(x)))
    const sequence=lines.map(x=>x.trim().replace(/\*\*/g,'')).find(x=>{
      if(x.length>450 || /[?？]|^(?:#|\||>)/.test(x))return false
      const pair=x.match(/(?:先|\bfirst\b)[，,：:\s]*(.{2,100}?)(?:再|然后|最后|\bthen\b)[，,：:\s]*(.{2,100})/i)
      return pair && action.test(pair[1].trim()) && action.test(pair[2].trim())
    })
    if(actionable.length<2 && !sequence)continue
    const methodLines=actionable.length>=2?actionable.slice(0,8):[sequence]
    const vague=t.terms.length<2 || /^(?:好的?|嗯|对|可以|同意|继续|重试|重启了|再来|开始|先一再二|先1后2|往下走|ok(?:ay)?|yes|thanks|continue|go ahead|try again|please proceed|done|[\s，,。.！!、])+$/i.test(t.goal)
    t.body=methodLines.map(x=>x.slice(0,400)).join('\n')
    const method=words(t.body),topic=vague?method:t.terms
    if(vague || t.title.length<9 || /[?？]$/.test(t.title))t.title=methodLines[0].replace(/^[#>*\s]+/,'').slice(0,68)
    let best=null,bestScore=0
    for(const g of groups){
      const p=sim(g.topic,topic),b=sim(g.method,method)
      if(((p>=0.55 && b>=0.18) || (p>=0.28 && b>=0.65)) && p+b>bestScore){best=g;bestScore=p+b}
    }
    if(!best){best={key:t.key,topic,method,title:t.title,goal:t.goal,body:t.body,sources:[],ref:null};groups.push(best)}
    if(!best.ref || t.turn>=best.ref.turn){for(const k of ['when','inputs','output','checks','limits','example'])if(best[k] && evidenceFields[k] && best[k]!==evidenceFields[k] && !corrected)best.questions=[...new Set([...(best.questions||[]),best[k]+' → '+evidenceFields[k]])].slice(-5);for(const k of ['when','inputs','output','checks','limits','example'])delete best[k];Object.assign(best,{...evidenceFields,title:t.title,body:t.body,goal:t.goal,ref:{session:sid,turn:t.turn}})}
    // Keep one coherent procedure; earlier source turns remain available in review.
    if(!best.sources.some(r=>r.turn===t.turn))best.sources.push({session:sid,turn:t.turn,excerpt:t.title.slice(0,64),signal:t.signal})
  }
  const candidates=groups.sort((a,b)=>b.sources.length-a.sources.length || a.sources[0].turn-b.sources[0].turn)
    .map(({topic,method,...c})=>({...c,count:c.sources.length}))
  const used=new Set(candidates.flatMap(c=>c.sources.map(s=>s.turn)))
  return {total,completed,candidates,other:others.filter(c=>!used.has(c.ref.turn))}
}
export class Drafts {
  constructor(home){this.home=home;this.queues=new Map()}
  async run(cwd,fn){
    const key=hash(cwd), path=join(this.home,'skillscan',key)
    const previous=this.queues.get(key)||Promise.resolve()
    const task=previous.catch(()=>{}).then(async()=>{
      await mkdir(path,{recursive:true,mode:0o700})
      const file=join(path,'drafts.json')
      const lock=join(path,'write.lock')
      for(let n=0;;n++){try{await mkdir(lock);break}catch(e){if(e.code!=='EEXIST'||n>=100)throw e
        if(Date.now()-(await stat(lock).catch(()=>({mtimeMs:Date.now()}))).mtimeMs>60000)await rm(lock,{recursive:true,force:true})
        await new Promise(r=>setTimeout(r,20))}}
      try{
        let db;try{db=JSON.parse(await readFile(file,'utf8'))}catch(e){if(e.code!=='ENOENT')throw e;db={seen:[],cards:[]}}
        const {value,changed}=await fn(db)
        if(changed){const tmp=file+'.'+randomUUID();await writeFile(tmp,JSON.stringify(db),{mode:0o600});await rename(tmp,file)}
        return value
      }finally{await rm(lock,{recursive:true,force:true})}
    })
    this.queues.set(key,task)
    try{return await task}finally{if(this.queues.get(key)===task)this.queues.delete(key)}
  }
  configure(cwd,s){
    if(!validSettings(s))throw Error('settings')
    const settings={enabled:s.enabled,repeats:s.repeats,minChars:s.minChars}
    return this.run(cwd,db=>{db.settings=settings;return {value:settings,changed:true}})
  }
  observe(cwd,input,manual=false){
    // Check the workspace preference before asking the host for conversation data.
    return this.run(cwd,db=>{
      const settings=db.settings || DEFAULTS
      const skip={value:null,changed:false}
      if(!manual && !settings.enabled)return skip
      const t=typeof input==='function'?input():input
      if(!t?.body)return skip
      const eligible=settings.enabled && t.procedural && t.terms.length>=2 && t.replyChars>=settings.minChars
      if(!manual && !eligible)return skip
      const old=db.seen.find(x=>x.key===t.key)
      const matches=eligible?db.seen.filter(x=>sim(x.terms,t.terms)>=0.52):[]
      const gid=old?.group || matches.sort((a,b)=>sim(b.terms,t.terms)-sim(a.terms,t.terms))[0]?.group || t.key
      const ref={session:t.id,turn:t.turn}
      const source={...ref,excerpt:t.title.slice(0,64),signal:t.signal}
      if(eligible && !old){
        db.seen.push({key:t.key,group:gid,terms:t.terms,source})
        db.seen=db.seen.slice(-500)
      }
      const group=db.seen.filter(x=>x.group===gid)
      const count=group.length
      let card=db.cards.find(c=>c.group===gid && c.status==='draft')
      const previous=db.cards.find(c=>c.group===gid)
      if(!card && (manual || (!previous && count>=settings.repeats))){
        card={id:randomUUID(),group:gid,title:t.title,goal:t.goal,body:t.body,mode:manual?'manual':'auto',count,ref,status:'draft'}
        if(!manual)card.triggerRepeats=settings.repeats
        db.cards.push(card)
      }else if(card && manual && !card.edited){
        Object.assign(card,{title:t.title,goal:t.goal,body:t.body,ref,mode:'manual'})
      }
      if(card){
        if(card.ref.session===t.id && card.ref.turn===t.turn && !card.edited){
          for(const k of ['when','inputs','output','checks','limits','example']){if(t[k])card[k]=t[k];else delete card[k]}
        }
        card.count=Math.max(count,card.count)
        // Keep real source references, including the sole reference in legacy drafts.
        const evidence=new Map()
        for(const r of [...(previous===card && previous.ref?[previous.ref]:[]),...(card.sources||[]),...group.map(x=>x.source),...(!group.some(x=>x.key===t.key && x.source)?[source]:[])]){
          if(!r)continue
          const k=JSON.stringify([r.session,r.turn]),merged={...evidence.get(k),...r};evidence.delete(k);evidence.set(k,merged)
        }
        card.sources=[...evidence.values()].slice(-5)
      }
      return {value:card,changed:manual || !old}
    })
  }
  importHistory(cwd,candidates,keys){
    if(!Array.isArray(keys)||!keys.length||!keys.every(k=>typeof k==='string')||new Set(keys).size!==keys.length)throw Error('selection')
    const selected=new Set(keys),rows=candidates.filter(c=>selected.has(c.key))
    if(rows.length!==keys.length)throw Error('selection')
    return this.run(cwd,db=>{
      const recorded=new Set(db.cards.map(c=>c.historyKey).filter(Boolean));let added=0
      for(const {key,...c} of rows){
        if(recorded.has(key))continue
        db.cards.push({...c,id:randomUUID(),historyKey:key,group:'history:'+key,status:'draft',mode:'history'})
        added++
      }
      return {value:{added,existing:rows.length-added},changed:added>0}
    })
  }
  async state(cwd){
    await this.queues.get(hash(cwd))?.catch(()=>{})
    try{const db=JSON.parse(await readFile(join(this.home,'skillscan',hash(cwd),'drafts.json'),'utf8'))
      return {settings:db.settings||DEFAULTS,cards:db.cards.filter(c=>c.status==='draft').reverse().map(c=>({...c,resources:publicRows(c.resources||[])})),installed:db.cards.filter(c=>c.status==='installed').slice(-30).reverse().map(c=>({id:c.id,title:c.title,slug:c.identifier||'skillscan-'+c.id,trial:c.trial||null}))}
    }catch(e){if(e.code==='ENOENT')return {settings:DEFAULTS,cards:[]};throw e}
  }
  async list(cwd){return (await this.state(cwd)).cards}
  async diagnose(){
    const root=join(this.home,'skills'),out=[]
    for(const e of await readdir(root,{withFileTypes:true}).catch(err=>{if(err.code==='ENOENT')return [];throw err})){
      if(!e.isDirectory()||!e.name.startsWith('skillscan-'))continue
      const f=join(root,e.name,'SKILL.md'),st=await lstat(f).catch(()=>null)
      if(!st?.isFile()||st.size>250000){out.push({folder:e.name,issue:'file'});continue}
      const m=(await readFile(f,'utf8')).match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)
      const name=m?.[1].match(/^name:\s*([^\n]+)$/m)?.[1]?.trim()?.replace(/^(['"])(.*)\1$/,'$2')
      if(name!==e.name)out.push({folder:e.name,issue:'name'})
    }
    return out
  }
  review(cwd,id,action,input){
    return this.run(cwd,async db=>{
      if(action==='trial'){
        const c=db.cards.find(x=>x.id===id&&x.status==='installed')
        if(!c||!['passed','failed'].includes(input.outcome))throw Error('invalidField')
        c.trial={outcome:input.outcome,time:Date.now()};return {value:c.trial,changed:true}
      }
      const c=db.cards.find(c=>c.id===id && c.status==='draft');if(!c)throw Error('missing')
      if(action==='dismiss'){c.status='dismissed'; return {value:true,changed:true}}
      const built=prepare(id,{...c,...input},c.resources||[])
      const resolved=input.resolved??c.resolved??false
      if(typeof resolved!=='boolean')throw Error('invalidField')
      if(c.questions?.length&&!resolved)built.errors.push('rules')
      const {slug,markdown,fields,resources}=built,summary={markdown,warnings:built.warnings,errors:built.errors,resources:publicRows(resources),format:built.format}
      if(action==='preview')return {value:summary,changed:false}
      if(action==='saveDraft'){Object.assign(c,fields,{resources,resolved,edited:true});return {value:true,changed:true}}
      if(action!=='install'&&action!=='export')throw Error('invalidField')
      if(built.errors.length)throw Error('incomplete')
      if(action==='export')return {value:{name:slug+'.zip',data:archive(built).toString('base64')},changed:false}
      const root=join(this.home,'skills'),dir=join(root,slug)
      await mkdir(root,{recursive:true,mode:0o700})
      await mkdir(dir,{mode:0o700})
      try{
        for(const r of resources.filter(x=>x.file)){
          await mkdir(join(dir,r.file.path.split('/')[0]),{recursive:true,mode:0o700})
          await writeFile(join(dir,r.file.path),Buffer.from(r.file.data,'base64'),{flag:'wx',mode:0o600})
        }
        await writeFile(join(dir,'SKILL.md'),markdown,{flag:'wx',mode:0o600})
      }catch(e){await rm(dir,{recursive:true,force:true});throw e}
      c.status='installed';Object.assign(c,fields,{resources:publicRows(resources)});return {value:slug,changed:true}
    })
  }
}
