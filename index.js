import { homedir } from 'node:os'
import { join, isAbsolute } from 'node:path'
import { readFileSync } from 'node:fs'
import { Drafts, extract, latest, scanHistory } from './engine.js'

export const name='skillscan'
export const inject=['skills','sessions','sessionPersistence','connection']
const home=()=>process.env.DSH_HOME?.trim() || join(homedir(),'.dsh')
const text=readFileSync(new URL('./skills/mine-skills/SKILL.md',import.meta.url),'utf8').replace(/^---[\s\S]*?---\s*/,'').trim()
export function apply(ctx){
  ctx.skills.register({name:'mine-skills',description:'Save a reusable method from this conversation. 保存当前对话的方法。',content:text,source:'runtime',invocation:{modelInvocable:true,userInvocable:true}})
  const drafts=new Drafts(home())
  ctx.on('session/event',(s,e)=>{
    if(e.type!=='turn/end'||e.data.reason?.kind!=='completed'||s.header?.origin==='subagent'||!isAbsolute(s.header?.cwd||''))return
    drafts.observe(s.header.cwd,()=>extract(s.snapshotEvents(s.inheritedEventCount||0),s.id,e.data.turn))
      .catch(err=>ctx.logger?.warn?.('[skillscan] turn capture unavailable: '+(err.code||'error')))
  })
  async function handle(req){
    const url=new URL(req.url)
    const json=(x,status=200)=>Response.json(x,{status,headers:{'cache-control':'no-store'}})
    // Custom header + JSON prevent a third-party HTML form from triggering writes.
    if(req.method==='POST' && (req.headers.get('x-skillscan')!=='review' || !req.headers.get('content-type')?.startsWith('application/json')))return json({error:'invalid'},400)
    const sid=url.searchParams.get('session')
    if(!sid || sid.length>200)return json({error:'session'},400)
    try{
      const live=ctx.sessions.get(sid),header=live?.header || (await ctx.sessionPersistence.stat(sid))?.header
      if(!header || header.origin==='subagent'||!isAbsolute(header.cwd||''))return json({error:'session'},404)
      if(req.method==='GET')return json(await drafts.state(header.cwd))
      const raw=await req.text();if(raw.length>12000)return json({error:'large'},413)
      let p;try{p=JSON.parse(raw)}catch{return json({error:'invalid'},400)}
      if(p?.action==='settings')return json({settings:await drafts.configure(header.cwd,p.settings)})
      if(['capture','historyPreview','historyImport'].includes(p?.action)){
        let events
        if(live)events=live.snapshotEvents(live.inheritedEventCount||0)
        else{const h=await ctx.sessionPersistence.open(sid,'read');try{events=(await h.read(h.inheritedEventCount||0)).events}finally{await h.close()}}
        if(p.action!=='capture'){
          const result=scanHistory(events,sid)
          if(p.action==='historyImport')return json(await drafts.importHistory(header.cwd,[...result.candidates,...result.other],p.keys))
          return json(result)
        }
        const t=latest(events,sid)
        if(!t)return json({error:'noTurn'},409)
        return json({card:await drafts.observe(header.cwd,t,true)})
      }
      if(['install','dismiss'].includes(p?.action) && typeof p.id==='string')return json({result:await drafts.review(header.cwd,p.id,p.action,p)})
      return json({error:'invalid'},400)
    }catch(e){if(e.message==='selection')return json({error:'selection'},400);if(e.message==='settings')return json({error:'badSettings'},400);return json({error:({missing:'missing',empty:'empty'})[e.message]|| (e.code==='EEXIST'?'conflict':'failed')},409)}
  }
  ctx.effect(()=>ctx.connection.fetch.register({path:'/api/skillscan.drafts',methods:['GET','POST'],requestBody:'buffered',fetch:handle}),'skillscan drafts')
}
