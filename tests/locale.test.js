import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
test('dock follows live DSH language; explicit choice persists; falls back to English',async()=>{
 let bundle,render,rerender,observe,cleanup,langOverride=null
 let index=0
 const states=[],doc={documentElement:{lang:'zh-CN'}},effects=[]
 const react={createElement:(tag,props,...children)=>({tag,props,children}),
  useState(init){const n=index++;if(!(n in states))states[n]=typeof init==='function'?init():init
   return [states[n],v=>{states[n]=v}]},
  useEffect(cb){effects.push(cb)}}
 const win={__ModuleLoader__:{load:b=>bundle=b},addEventListener(){},removeEventListener(){}}
 runInNewContext(readFileSync(new URL('../client.js',import.meta.url),'utf8'),{fetch:async()=>({ok:true,json:async()=>({settings:{enabled:true,repeats:3,minChars:0}})}),window:win,document:doc,navigator:{language:'en-US'},localStorage:{getItem:()=>langOverride,setItem:(k,v)=>{langOverride=v}},MutationObserver:class{constructor(cb){observe=cb}observe(){}disconnect(){}}})
 bundle.factory(()=>react).apply({get:()=>({inject:(k,cb)=>cb(),register:(slot,fn)=>render=fn})})
 const view=render({sessionId:'demo'});rerender=()=>{index=0;const values=[];function walk(n){if(Array.isArray(n))return n.forEach(walk);if(n?.tag){values.push(n);n.children.forEach(walk)}}walk(view.tag(view.props));return values}
 let row=rerender();cleanup=effects[0]();assert.equal(row.filter(n=>n.tag==='button').length,3);assert.ok(!row.some(n=>n.tag==='select'))
 assert.equal(row.find(n=>n.props?.className==='ss4-save').props['aria-label'],'记住这次做法')
 await row.find(n=>n.props?.className==='ss4-gear').props.onClick()
 doc.documentElement.lang='en-GB';observe();row=rerender();assert.equal(row.find(n=>n.props?.className==='ss4-gear').props.title,'SkillScan settings')
 row.find(n=>n.props?.['aria-label']==='Language').props.onChange({target:{value:'zh'}});assert.equal(langOverride,'zh')
 doc.documentElement.lang='fr-FR';observe();row=rerender();assert.equal(row.find(n=>n.props?.className==='ss4-save').props['aria-label'],'记住这次做法')
 row.find(n=>n.props?.['aria-label']==='语言').props.onChange({target:{value:'auto'}});row=rerender();assert.equal(row.find(n=>n.props?.className==='ss4-save').props['aria-label'],'Save this method')
 cleanup()
})
test('bilingual review explains matching, discloses missing sources, and saves workspace settings',async()=>{
 for(const lang of ['zh-CN','en-US']){
  const zh=lang.startsWith('zh'), states=[];let i,render,bundle,req;const effects=[]
  const cards=[{title:'Synthetic recipe',goal:'Synthetic request',body:'Synthetic steps',id:'demo',mode:'auto',count:3,ref:{session:'demo',turn:9}}]
  const react={createElement:(tag,props,...children)=>({tag,props,children}),useState(init){const n=i++;if(!(n in states))states[n]=typeof init==='function'?init():init;return [states[n],v=>states[n]=v]},useEffect(f){effects.push(f)}}
  const fetch=async(path,init)=>{if(init?.body)req=JSON.parse(init.body);return {ok:true,json:async()=>({settings:{enabled:true,repeats:3,minChars:0},cards})}}
  runInNewContext(readFileSync(new URL('../client.js',import.meta.url),'utf8'),{window:{__ModuleLoader__:{load:b=>bundle=b}},document:{documentElement:{lang}},localStorage:{getItem:()=>null},setInterval:()=>0,clearInterval(){},fetch})
  bundle.factory(()=>react).apply({get:()=>({inject:(k,f)=>f(),register:(s,f)=>render=f})})
  const view=render({sessionId:'demo'})
  function nodes(){i=0;const out=[];function walk(n){if(Array.isArray(n)){n.forEach(walk);return}if(!n || typeof n!=='object')return;out.push(n);n.children.forEach(walk)}walk(view.tag(view.props));return out}
  const button=label=>nodes().find(x=>x.tag==='button' && String(x.props?.['aria-label']||x.children[0]||'').startsWith(label))
  nodes();effects[1]();await new Promise(resolve=>setImmediate(resolve))
  await button(zh?'SkillScan 设置':'SkillScan settings').props.onClick()
  nodes().find(n=>n.props?.type==='checkbox').props.onChange({target:{checked:false}})
  nodes().find(n=>n.tag==='form').props.onSubmit({preventDefault(){}})
  await new Promise(resolve=>setImmediate(resolve));assert.deepEqual(req,{action:'settings',settings:{enabled:false,repeats:3,minChars:0}})
  button(zh?'待审核':'Drafts').props.onClick();await new Promise(resolve=>setImmediate(resolve))
  button(zh?'审核':'Review').props.onClick()
  let strings=nodes().flatMap(n=>n.children.filter(x=>typeof x==='string'))
  for(const phrase of zh?['为什么推荐','来源轮次 · 1','当前对话 · 来源轮次 9','只显示仍有记录']:['Why this was suggested','Source turns · 1','This conversation · Source turn 9','Only available sources'])assert.ok(strings.some(x=>x.includes(phrase)),phrase)
  assert.ok(!strings.some(x=>x.includes('门槛为')||x.includes('threshold when suggested')))
  cards[0].sources=[{session:'demo',turn:1,excerpt:'Example A',signal:'steps'},{session:'other-session',turn:7,excerpt:'Example B',signal:'tools'}];cards[0].triggerRepeats=2
  strings=nodes().flatMap(n=>n.children.filter(x=>typeof x==='string'))
  for(const phrase of ['Example A','Example B',zh?'使用了多种工具':'Multiple tools used',zh?'门槛为 2':'was 2 turns'])assert.ok(strings.some(x=>x.includes(phrase)),phrase)
 }
})

test('review preview precedes install and is invalidated when the method changes',async()=>{
 for(const lang of ['zh-CN','en-US']){
  const zh=lang.startsWith('zh'), states=[];let i,render,bundle,req;const effects=[]
  const cards=[{title:'Synthetic recipe',goal:'Synthetic request',body:'Synthetic steps',id:'demo',mode:'auto',count:3,ref:{session:'demo',turn:9}}]
  const react={createElement:(tag,props,...children)=>({tag,props,children}),useState(init){const n=i++;if(!(n in states))states[n]=typeof init==='function'?init():init;return [states[n],v=>states[n]=v]},useEffect(f){effects.push(f)}}
  const fetch=async(path,init)=>{if(init?.body)req=JSON.parse(init.body);return {ok:true,json:async()=>req?.action==='preview' && init?.body?({result:{markdown:'preview sentinel',warnings:['checks']}}):({settings:{enabled:true,repeats:3,minChars:0},cards})}}
  runInNewContext(readFileSync(new URL('../client.js',import.meta.url),'utf8'),{window:{__ModuleLoader__:{load:b=>bundle=b}},document:{documentElement:{lang}},localStorage:{getItem:()=>null},setInterval:()=>0,clearInterval(){},fetch})
  bundle.factory(()=>react).apply({get:()=>({inject:(k,f)=>f(),register:(s,f)=>render=f})})
  const view=render({sessionId:'demo'})
  function nodes(){i=0;const out=[];function walk(n){if(Array.isArray(n)){n.forEach(walk);return}if(!n || typeof n!=='object')return;out.push(n);n.children.forEach(walk)}walk(view.tag(view.props));return out}
  const button=label=>nodes().find(x=>x.tag==='button' && String(x.props?.['aria-label']||x.children[0]||'').startsWith(label))
  nodes();effects[1]();await new Promise(resolve=>setImmediate(resolve))

  button(zh?'待审核':'Drafts').props.onClick();await new Promise(resolve=>setImmediate(resolve))
  button(zh?'审核':'Review').props.onClick()
  assert.ok(!button(zh?'确认安装':'Confirm install'))
  await button(zh?'预览 SKILL.md':'Preview SKILL.md').props.onClick()
  assert.equal(nodes().find(n=>n.tag==='pre').children[0],'preview sentinel')
  assert.ok(button(zh?'确认安装':'Confirm install'))
  nodes().find(n=>n.tag==='textarea'&&n.props.rows===5).props.onChange({target:{value:'new steps'}})
  assert.ok(!nodes().find(n=>n.tag==='pre'));assert.ok(!button(zh?'确认安装':'Confirm install'))
  await button(zh?'保存草稿':'Save draft').props.onClick()
  assert.equal(req.action,'saveDraft');assert.equal(req.body,'new steps')
 }
})
test('local trial identifies a missing row and trailing spaces without sending either answer',()=>{
 const code=readFileSync(new URL('../client.js',import.meta.url),'utf8'),src=code.slice(code.indexOf('  function compareLines('),code.indexOf('  function Trial('))
 const cmp=runInNewContext('('+src.trim()+')',{})
 assert.equal(cmp('a\r\nb\n','a\nb'),null)
 assert.equal(cmp('a\nb','a').line,2);assert.equal(cmp('a\nb','a').y,undefined)
 assert.equal(cmp('done ','done').line,1);assert.equal(cmp('【待确认】','待确认').line,1)
})
