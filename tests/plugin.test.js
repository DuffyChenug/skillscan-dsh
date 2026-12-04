import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp,rm,readFile,mkdir,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {apply} from '../index.js'
import {Drafts,extract} from '../engine.js'
test('one plugin, two paths, exact session, review and non-destructive install',async()=>{
 const old=process.env.DSH_HOME, home=await mkdtemp(join(tmpdir(),'skillscan-test-'));process.env.DSH_HOME=home
 try{
  let handler,onTurn,skill;const sessions=new Map()
  const ctx={skills:{register:s=>skill=s},sessions:{get:id=>sessions.get(id)},sessionPersistence:{stat:async()=>null},connection:{fetch:{register:r=>{handler=r.fetch}}},on:(n,f)=>onTurn=f,effect:f=>f()}
  apply(ctx);assert.ok(skill.content);assert.ok(handler && onTurn)
  function make(id,goal,cwd='/test/work',reason='completed',answer='1. Check the header row.\n2. Verify dates in every row.'){
   const events=[{type:'turn/start',data:{turn:1}},{type:'user/message',data:{source:{kind:'user'},content:[{type:'text',text:goal}]}},{type:'assistant/message',data:{message:{content:[{type:'text',text:answer}]}}},{type:'turn/end',data:{turn:1,reason:{kind:reason}}}]
   const s={id,header:{cwd},snapshotEvents:()=>events};sessions.set(id,s);return [s,events.at(-1)]
  }
  const call=async(id,data)=>{const r=await handler(new Request('http://localhost/api/skillscan.drafts?session='+id,data?{method:'POST',headers:{'x-skillscan':'review','content-type':'application/json'},body:JSON.stringify(data)}:{}));return [r.status,await r.json()]}
  const list=async id=>(await call(id))[1].cards
  const first=make('s1','Check spreadsheet date columns for March');onTurn(...first);onTurn(...first)
  onTurn(...make('s2','Check spreadsheet date columns for April'));assert.equal((await list('s1')).length,0)
  onTurn(...make('bad','Check spreadsheet date columns for February','/test/work','error'))
  onTurn(...make('else','Check spreadsheet date columns for April','/else'));assert.equal((await list('s1')).length,0)
  onTurn(...make('s3','Check spreadsheet date columns for May'))
  const [auto]=await list('s1');assert.equal(auto.mode,'auto');assert.equal(auto.count,3)
  assert.equal((await list('else')).length,0)
  make('unique','保留这一版的标题格式','/else','completed','小标题用动词开头。')
  const [code,{card}]=await call('unique',{action:'capture'});assert.equal(code,200);assert.equal(card.goal,'保留这一版的标题格式');assert.equal(card.mode,'manual')
  assert.equal((await call('s1',{action:'install',id:card.id,title:'x',body:'y'}))[0],409)
  const result=await call('unique',{action:'install',id:card.id,title:'写标题',body:'用动词开头。'})
  const body=await readFile(join(home,'skills',result[1].result,'SKILL.md'),'utf8');assert.match(body,/用动词开头。/)
  assert.equal((await list('unique')).length,0)
  const dir=join(home,'skills','skillscan-'+auto.id);await mkdir(dir);await writeFile(join(dir,'SKILL.md'),'original')
  assert.equal((await call('s1',{action:'install',id:auto.id,title:'replace',body:'replace'}))[1].error,'conflict');assert.equal(await readFile(join(dir,'SKILL.md'),'utf8'),'original')
  assert.equal((await new Drafts(home).list('/test/work')).length,1)
  assert.equal((await call('s1',{action:'dismiss',id:auto.id}))[0],200)
  assert.equal((await list('s1')).length,0)
  assert.equal((await call('unknown',{action:'capture'}))[0],404)
 }finally{if(old===undefined)delete process.env.DSH_HOME;else process.env.DSH_HOME=old;await rm(home,{recursive:true,force:true})}
})
test('Chinese procedural variants qualify; failed turns and informational replies do not count',async()=>{
 const root=await mkdtemp(join(tmpdir(),'skillscan-zh-'))
 try{
  const d=new Drafts(root),sample=(goal,i,body,reason='completed')=>extract([
   {type:'turn/start',data:{turn:i}},{type:'user/message',data:{source:{kind:'user'},content:[{type:'text',text:goal}]}},
   {type:'assistant/message',data:{message:{content:[{type:'reasoning',text:'private'},{type:'text',text:body}]}}},
   {type:'turn/end',data:{turn:i,reason:{kind:reason}}}
  ],'conversation-one',i)
  await d.observe('/wiki',sample('整理本周读书笔记',1,'完成了。'))
  await d.observe('/wiki',sample('整理本周读书笔记',2,'1. 摘取关键观点\n2. 标注页码来源','error'))
  for(let i=0;i<3;i++)await d.observe('/wiki',sample(['整理本周读书笔记','整理这周读书笔记','整理本周读书笔记做成清单'][i],3+i,'1. 摘取关键观点\n2. 标注页码来源'))
  const [card]=await d.list('/wiki');assert.equal(card.count,3);assert.equal(card.body,'摘取关键观点\n标注页码来源')
 }finally{await rm(root,{recursive:true,force:true})}
})
