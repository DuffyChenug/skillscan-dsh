import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp,readFile,writeFile,mkdir,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {Drafts,scanHistory} from '../engine.js'
import {prepare,publicRows} from '../bundle.js'
import {routeOf,suggest} from '../assist.js'
const row={type:'template',key:'template',mode:'bundle',file:{name:'release.md',data:Buffer.from('checked\n').toString('base64')}}
async function fixture(fn){
 const home=await mkdtemp(join(tmpdir(),'ss-resource-'));try{const d=new Drafts(home),w='/fiction',c=await d.observe(w,{title:'Review release',goal:'Review the release',body:'Open the team template.',id:'synthetic',turn:1,key:'t',terms:[]},true),q=(action,raw={})=>d.review(w,c.id,action,raw);await fn({home,d,w,c,q})}finally{await rm(home,{force:true,recursive:true})}
}
test('deferred question, read-only preview, persistence without sending saved bytes, removal and runtime alternative',()=>fixture(async({q,d,w})=>{
 assert.match((await q('preview')).errors.join(' '),/missing/)
 await q('saveDraft',{resources:[{...row,file:undefined,mode:'later'}]});await assert.rejects(q('export'),/incomplete/)
 await q('saveDraft',{resources:[row]});const card=(await d.list(w))[0];assert.equal(card.resources[0].file.data,undefined)
 assert.equal((await q('preview',{resources:card.resources})).errors.length,0)
 const removed=[{...card.resources[0],file:undefined}];await assert.rejects(q('install',{resources:removed}),/incomplete/);await assert.rejects(q('export',{resources:removed}),/incomplete/)
 const out=await q('preview',{resources:[{...row,mode:'runtime',file:undefined}]});assert.deepEqual(out.errors,[]);assert.match(out.markdown,/supplies at run time/)
}))
test('installed and exported packages contain exactly selected assets, are distinct from manual trial state',()=>fixture(async({home,q,d,w})=>{
 const payload={resources:[row],identifier:'release-check'},z=await q('export',payload);const dest=join(home,'preview.zip');await writeFile(dest,Buffer.from(z.data,'base64'))
 assert.equal(execFileSync('unzip',['-p',dest,'release-check/assets/release.md']).toString(),'checked\n')
 const slug=await q('install',payload);assert.equal(slug,'release-check');assert.equal(await readFile(join(home,'skills',slug,'SKILL.md'),'utf8'),execFileSync('unzip',['-p',dest,'release-check/SKILL.md']).toString());assert.equal((await d.state(w)).installed[0].trial,null)
 await q('trial',{outcome:'passed'});assert.equal((await d.state(w)).installed[0].trial.outcome,'passed')
}))
test('references, optional directories, identifiers and unselected files are validated',()=>{
 const p={title:'Inspect',body:'Read [data](references/terms.csv).'}
 assert.match(prepare('abc',p).errors[0],/terms.csv/)
 assert.deepEqual(prepare('abc',{...p,body:'Review the text. No script needed.'}).resources,[])
 assert(prepare('abc',{...p,identifier:'../example'}).errors.includes('name'))
 assert.throws(()=>prepare('abc',{...p,resources:[{...row,file:{...row.file,name:'../PRIVATE'}}]}),/badFile/)
 const missing=prepare('abc',{...p,resources:[{key:'references/terms.csv',type:'glossary',mode:'bundle',file:row.file}]});assert(missing.errors.some(x=>x.startsWith('filename:')))
 const outside=prepare('abc',{...p,resources:[{key:'references/terms.csv',type:'glossary',mode:'runtime'}]});assert(!outside.markdown.includes('references/'));assert(!outside.errors.length)
 assert.deepEqual(publicRows([]),[])
})
test('legacy diagnosis is read-only and mismatched names are visible',()=>fixture(async({home,d})=>{
 const dir=join(home,'skills/skillscan-legacy');await mkdir(dir,{recursive:true});const f=join(dir,'SKILL.md'),text='---\nname: changed-name\ndescription: legacy\n---\nBody';await writeFile(f,text);assert.deepEqual(await d.diagnose(),[{folder:'skillscan-legacy',issue:'name'}]);assert.equal(await readFile(f,'utf8'),text)
}))
test('AI returns only proposals; scoped input, current model, no tools or attachment bytes; bad output fails cleanly',async()=>{
 const r=routeOf([{type:'request/header',data:{header:{config:{provider:'local',model:'tiny'}}}}]);let seen
 const llm={prepareCall:async route=>({config:route,async *stream(opts){seen=opts;yield {type:'text-delta',text:'{"body":"Check headings","extra":"ignore"}'};yield {type:'finish',reason:{kind:'stop'}}}})}
 assert.deepEqual(await suggest(llm,r,'Only this text','s'),{body:'Check headings'});assert.equal(seen.messages[0].content[0].text,'<source>\nOnly this text\n</source>');assert.equal(seen.tools,undefined)
 await assert.rejects(suggest(null,r,'x','s'),/noModel/);await assert.rejects(suggest({prepareCall:async()=>({async *stream(){yield {type:'finish',reason:{kind:'error'}}}})},r,'x','s'),/badAI/)
})
test('explicit correction updates matched wording and unresolved exceptions stay in review',()=>{
 const t=(n,p,a)=>[{type:'turn/start',data:{turn:n}},{type:'user/message',data:{source:{kind:'user'},content:[{type:'text',text:p}]}},{type:'assistant/message',data:{message:{content:[{type:'text',text:a}]}}},{type:'turn/end',data:{turn:n,reason:{kind:'completed'}}}]
 const {candidates}=scanHistory([...t(1,'设计海报适配','1. 选择方图裁中间。\n2. 检查标题位置。'),...t(2,'不要用方图裁中间，改成主体等比缩放。还有安全边距未确定。','好的。')],'a');assert(candidates[0].questions[0].includes('未确定'))
 const b=scanHistory([...t(1,'设计海报适配','1. 选择方图裁中间。\n2. 检查标题位置。'),...t(2,'不要用方图裁中间，改成主体等比缩放。','好的。')],'a');assert(!b.candidates[0].body.includes('方图裁中间'));assert(b.candidates[0].body.includes('主体等比缩放'))
})
