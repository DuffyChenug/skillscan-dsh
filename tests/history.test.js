import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp,readdir,rm} from 'node:fs/promises'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {apply} from '../index.js'
function turn(n,goal,answer,reason='completed'){return [
  {type:'turn/start',data:{turn:n}},
  {type:'user/message',data:{source:{kind:'user'},content:[{type:'text',text:goal}]}},
  {type:'assistant/message',data:{message:{content:[{type:'reasoning',text:'hidden reasoning sentinel'},{type:'text',text:answer}]}}},
  {type:'turn/end',data:{turn:n,reason:{kind:reason}}}
]}
test('manual scan of an archived 85-turn conversation is private, selective, and repeatable',async()=>{
 const home=await mkdtemp(join(tmpdir(),'skillscan-archive-')),old=process.env.DSH_HOME
 process.env.DSH_HOME=home
 try{
  const events=[]
  for(let n=1;n<=85;n++){
   if([1,81].includes(n))events.push(...turn(n,'Review project invoices','1. Check the invoice total.\n2. Verify the due date.'+(n===81?'\n3. Record the payment terms.':'')))
   else if(n===85)events.push(...turn(n,'Archive a report','1. Export report PDF.\n2. Save a backup copy.'))
   else events.push(...turn(n,'Question '+n,'Plain answer.',n===27?'error':'completed'))
  }
  let handler,opened=0,closed=0
  const sid='archived-A',other='archived-B'
  apply({skills:{register(){}},sessions:{get(){}},sessionPersistence:{stat:async id=>[sid,other].includes(id)?{header:{cwd:'/example'}}:null,
    open:async(id,mode)=>{assert.equal(mode,'read');opened++;return {inheritedEventCount:3,read:async offset=>{assert.equal(offset,3);return {events:id===sid?events:[]}},close:()=>closed++}}},
    connection:{fetch:{register:r=>handler=r.fetch}},on(){},effect:f=>f()})
  const call=async(id,data)=>{const r=await handler(new Request('http://localhost/api/skillscan.drafts?session='+id,data?{method:'POST',headers:{'x-skillscan':'review','content-type':'application/json'},body:JSON.stringify(data)}:{}));return [r.status,await r.json()]}
  const scan=async()=>(await call(sid,{action:'historyPreview'}))[1]
  const first=await scan();assert.deepEqual(await readdir(home),[])
  assert.equal(first.total,85);assert.equal(first.completed,84);assert.equal(first.candidates.length,2)
  assert.deepEqual(first.candidates[0].sources.map(r=>r.turn),[1,81]);assert.match(first.candidates[0].body,/payment terms/)
  assert.equal(first.other.length,81);assert.ok(!JSON.stringify(first).includes('hidden reasoning sentinel'))
  await call(sid,{action:'settings',settings:{enabled:false,repeats:5,minChars:100000}})
  const r=await scan(),keys=[r.candidates[0].key,r.other[0].key]
  assert.equal((await call(other,{action:'historyImport',keys}))[0],400)
  assert.equal((await call(sid,{action:'historyImport',keys:[]}))[0],400)
  assert.deepEqual((await call(sid,{action:'historyImport',keys}))[1],{added:2,existing:0})
  assert.deepEqual((await call(sid,{action:'historyImport',keys}))[1],{added:0,existing:2})
  const cards=(await call(sid))[1].cards;assert.equal(cards.length,2);assert.ok(cards.every(c=>c.mode==='history' && c.status==='draft'))
  await call(sid,{action:'dismiss',id:cards[0].id})
  assert.deepEqual((await call(sid,{action:'historyImport',keys}))[1],{added:0,existing:2})
  assert.equal((await call(sid))[1].cards.length,1);assert.equal(opened,closed)
 }finally{if(old===undefined)delete process.env.DSH_HOME;else process.env.DSH_HOME=old;await rm(home,{recursive:true,force:true})}
})
