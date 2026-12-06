import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp,rm,readFile,readdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {Drafts,extract,scanHistory} from '../engine.js'
import {compile,facts} from '../recipe.js'
const ev=(turn,goal,answer)=>[{type:'turn/start',data:{turn}},{type:'user/message',data:{source:{kind:'user'},content:[{type:'text',text:goal}]}},{type:'assistant/message',data:{message:{content:[{type:'text',text:answer}]}}},{type:'turn/end',data:{turn,reason:{kind:'completed'}}}]
test('reviewed Chinese rules survive capture, preview, draft save and installation',async()=>{
 const home=await mkdtemp(join(tmpdir(),'ss-draft-'));try{
 const events=ev(1,'整理技术文章\n限制：不要覆盖原稿。','1. 检查术语表。\n2. 生成格式化副本。\n**输入：** 一份草稿及术语表\n验收：原文代码块逐字不变。\n输出：新的 Markdown 文件')
 const d=new Drafts(home),c=await d.observe('/example',extract(events,'demo',1),true)
 assert.equal(c.inputs,'一份草稿及术语表');assert.equal(c.limits,'不要覆盖原稿。')
 const original=await d.review('/example',c.id,'preview',{});assert.deepEqual(original.warnings,['when']);assert(!original.markdown.includes('demo'))
 await assert.rejects(readdir(join(home,'skills')),{code:'ENOENT'})
 await d.review('/example',c.id,'saveDraft',{when:'整理带代码的中文文章时',checks:'保留所有代码块与链接。'})
 const saved=(await new Drafts(home).list('/example'))[0];assert.equal(saved.checks,'保留所有代码块与链接。')
 await d.observe('/example',extract(events,'demo',1),true);assert.equal((await d.list('/example'))[0].checks,saved.checks)
 const before=await d.review('/example',c.id,'preview',{}),id=await d.review('/example',c.id,'install',{})
 assert.deepEqual(before.warnings,[]);assert.equal(await readFile(join(home,'skills',id,'SKILL.md'),'utf8'),before.markdown)
 assert.match(before.markdown,new RegExp('name: '+id+'\\n'));assert.match(before.markdown,/适用于整理带代码的中文文章时/);assert.match(before.markdown,/## 验收标准\n\n保留所有代码块与链接/)
 }finally{await rm(home,{recursive:true,force:true})}
})
test('no invented evidence; warnings for personal material and masked common credentials',()=>{
 const raw={title:'Prepare copy',body:'Save a copy to /Users/example/path with Bearer abcdef1234567890.'}
 const v=compile('x',raw);assert.deepEqual(v.warnings,['when','output','checks','private']);assert(!v.markdown.includes('abcdef'));assert(!v.markdown.includes('## Acceptance'));assert.match(v.markdown,/## Procedure/)
 assert.throws(()=>compile('x',{...raw,when:'x'.repeat(601)}),/invalidField/)
 assert.throws(()=>compile('x',{...raw,title:{}}),/invalidField/)
 assert.equal(facts(['Do not overwrite the source.']).limits,'Do not overwrite the source.')
})
test('history keeps the latest candidate rules together instead of merging contradictory outputs',()=>{
 const events=[...ev(1,'Format article headings','1. Check the headings.\n2. Export the copy.\n3. Save a backup.\nOutput: PDF file'),...ev(2,'Format article headings','1. Check the headings.\n2. Export the copy.\nOutput: Markdown file\nAcceptance: Keep code fences unchanged.')]
 const [c]=scanHistory(events,'s').candidates
 assert.equal(c.ref.turn,2);assert.deepEqual(c.sources.map(r=>r.turn),[1,2]);assert.equal(c.output,'Markdown file');assert(!c.body.includes('backup'))
})
