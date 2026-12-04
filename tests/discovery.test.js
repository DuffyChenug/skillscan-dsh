import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp,rm,readdir,readFile,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {apply} from '../index.js'
import {extract,DEFAULTS} from '../engine.js'
const body='1. Verify dates.\n2. Review titles. 😀'
const size=Array.from(body.replace(/\s/gu,'')).length
function turn(id,n,cwd='/demo/wiki',answer=body){
 const events=[{type:'turn/start',data:{turn:n}},{type:'user/message',data:{source:{kind:'user'},content:[{type:'text',text:'Review weekly notes '+n}]}},{type:'assistant/message',data:{message:{content:[{type:'reasoning',text:'ignore'}, {type:'text',text:answer}]}}},{type:'turn/end',data:{turn:n,reason:{kind:'completed'}}}]
 const s={id,header:{cwd},reads:0,snapshotEvents(){s.reads++;return events}}
 return {s,events,end:events.at(-1)}
}
function boot(){
 let handler,listener
 const sessions=new Map()
 apply({skills:{register(){}},sessions:{get:id=>sessions.get(id)},sessionPersistence:{stat:async()=>null},connection:{fetch:{register:r=>{handler=r.fetch}}},on:(k,f)=>listener=f,effect:f=>f()})
 return {add(t){sessions.set(t.s.id,t.s)},run(t){sessions.set(t.s.id,t.s);listener(t.s,t.end)},async api(id,data){
 const res=await handler(new Request('http://localhost/api/skillscan.drafts?session='+id,data?{method:'POST',headers:{'x-skillscan':'review','content-type':'application/json'},body:JSON.stringify(data)}:{}))
 return {status:res.status,...await res.json()}
 }}
}
test('workspace settings, full character boundary, persisted pause, manual capture and honest evidence',async()=>{
 const old=process.env.DSH_HOME,root=await mkdtemp(join(tmpdir(),'skillscan-discovery-'));process.env.DSH_HOME=root
 try{
 let host=boot();const a=turn('one',1),other=turn('other',1,'/demo/other');host.add(a);host.add(other)
 const set=async(s,id='one')=>host.api(id,{action:'settings',settings:s})
 assert.deepEqual((await host.api('one')).settings,DEFAULTS)
 for(const invalid of [{enabled:'false'},{repeats:4},{minChars:-1},{minChars:1.5},{minChars:100001}]){
  assert.equal((await set({...DEFAULTS,...invalid})).status,400)
 }
 const off={enabled:false,repeats:2,minChars:size};await set(off)
 host=boot();host.add(a);host.add(other);assert.deepEqual((await host.api('one')).settings,off)
 const [folder]=await readdir(join(root,'skillscan')),file=join(root,'skillscan',folder,'drafts.json')
 const before=await readFile(file,'utf8');host.run(a);assert.equal((await host.api('one')).cards.length,0)
 assert.equal(a.s.reads,0);assert.equal(await readFile(file,'utf8'),before)
 const manual=await host.api('one',{action:'capture'});assert.equal(manual.card.mode,'manual');assert.equal(a.s.reads,1)
 assert.equal(JSON.parse(await readFile(file)).seen.length,0)
 assert.deepEqual((await host.api('other')).settings,DEFAULTS)
 await set({...off,enabled:true,minChars:size+1})
 host.run(turn('short',2));await host.api('one');assert.equal(JSON.parse(await readFile(file)).seen.length,0)
 await set({...off,enabled:true})
 host.run(turn('two',3));host.run(turn('two',3));assert.equal((await host.api('one')).cards.filter(c=>c.mode==='auto').length,0)
 host.run(turn('three',7));let [auto]=(await host.api('one')).cards.filter(c=>c.mode==='auto')
 assert.equal(auto.triggerRepeats,2);assert.deepEqual(auto.sources.map(r=>[r.session,r.turn,r.signal]),[['two',3,'steps'],['three',7,'steps']])
 await set({...off,enabled:false});const paused=await readFile(file,'utf8');host.run(turn('paused',9));await host.api('one');assert.equal(await readFile(file,'utf8'),paused)
 for(let i=0;i<4;i++)host.run(turn('other',i+1,'/demo/other'));await host.api('other')
 // An independent third workspace tests five, cross-conversation provenance and the five-reference limit.
 const first=turn('five',1,'/five');host.add(first);await set({...DEFAULTS,repeats:5},'five')
 for(let i=1;i<=4;i++)host.run(turn('r'+i,i,'/five'));assert.equal((await host.api('five')).cards.length,0)
 host.run(turn('r5',5,'/five'));assert.equal((await host.api('five')).cards[0].triggerRepeats,5)
 host.run(turn('r6',6,'/five'));const six=(await host.api('five')).cards[0];assert.equal(six.count,6);assert.deepEqual(six.sources.map(r=>r.turn),[2,3,4,5,6])
 for(let i=7;i<=10;i++)host.run(turn('r'+i,i,'/five'))
 assert.deepEqual((await host.api('five')).cards[0].sources.map(r=>r.turn),[6,7,8,9,10])
 // Simulate a v0.2.0 record with counts but no historic per-turn metadata.
 const legacy=JSON.parse(await readFile(file,'utf8'));delete legacy.settings;legacy.seen.forEach(r=>delete r.source)
 const card=legacy.cards.find(c=>c.mode==='auto');delete card.sources;delete card.triggerRepeats;await writeFile(file,JSON.stringify(legacy))
 host=boot();host.add(a);const restored=await host.api('one');assert.deepEqual(restored.settings,DEFAULTS)
 assert.equal(restored.cards.find(c=>c.id===card.id).ref.turn,7)
 host.run(turn('after-upgrade',12));auto=(await host.api('one')).cards.find(c=>c.id===card.id)
 assert.equal(auto.count,3);assert.deepEqual(auto.sources.map(r=>r.turn),[7,12]);assert.equal(auto.triggerRepeats,undefined)
 }finally{if(old===undefined)delete process.env.DSH_HOME;else process.env.DSH_HOME=old;await rm(root,{recursive:true,force:true})}
})
test('counts non-whitespace Unicode characters in the whole visible reply, excluding reasoning',()=>{
 const t=turn('test',1,'/demo','甲 😀 \n乙');assert.equal(extract(t.events,'test',1).replyChars,3)
 const big=turn('test',1,'/demo','a'.repeat(12000));assert.equal(extract(big.events,'test',1).replyChars,12000)
})
