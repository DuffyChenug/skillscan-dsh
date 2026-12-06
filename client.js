window.__ModuleLoader__.load({id:'@duffy/skillscan-dsh',factory:(require)=>{
  const React=require('react'),h=React.createElement
  const msg={
    zh:{save:'记住这次做法',drafts:'待审核',auto:'自动发现',manual:'手动保存',times:'相似记录',turn:'来源轮次',edit:'审核',install:'确认安装',dismiss:'忽略',cancel:'返回',title:'技能名称',body:'方法草稿，可编辑',installed:'已保存为 DSH 技能',ignored:'已忽略',none:'还没有草稿。完成一轮后可以手动保存，静默发现的条件可以在齿轮设置中调整。',language:'语言',system:'跟随 DSH',busy:'处理中…',noTurn:'这段对话还没有已完成的回复。',missing:'这份草稿已处理，请刷新。',conflict:'同名技能已存在，未覆盖。',empty:'请填写名称和方法。',failed:'没有完成，请重试。',session:'请先打开一段对话。',source:'原始要求',refresh:'刷新',settings:'发现设置',enabled:'此工作区开启静默发现',repeat:'相似做法出现几次后推荐',advanced:'高级设置',chars:'助手回复最少字符数',hint:'0 表示不限。只数助手可见回复中的非空白字符。',scope:'只影响此工作区的新轮次。关闭后仍可手动保存，已有草稿会保留。',apply:'保存设置',saved:'此工作区的设置已保存',badSettings:'请输入 0 到 100000 之间的整数。',why:'为什么推荐',because:'同一工作区中，有 {n} 轮请求用词相近，且检测到了操作步骤或工具使用。',trigger:'生成草稿时的门槛为 {n} 轮。',sources:'来源轮次',partial:'只显示仍有记录的来源，最多五轮。',current:'当前对话',conversation:'对话',steps:'回复含多个步骤',sequence:'回复描述了操作顺序',tools:'使用了多种工具',manualReason:'你手动保存了这一轮。',timesUnit:'次'},
    en:{save:'Save this method',drafts:'Drafts',auto:'Discovered',manual:'Saved manually',times:'similar turns',turn:'Source turn',edit:'Review',install:'Confirm install',dismiss:'Dismiss',cancel:'Back',title:'Skill name',body:'Editable method',installed:'Saved as a DSH skill',ignored:'Dismissed',none:'No drafts yet. Save a completed turn, or adjust quiet discovery in SkillScan settings.',language:'Language',system:'Follow DSH',busy:'Working…',noTurn:'Finish a conversation turn first.',missing:'This draft was already reviewed. Refresh the list.',conflict:'A skill already exists. Nothing was overwritten.',empty:'Enter both a name and a method.',failed:'Could not complete the request. Try again.',session:'Open a conversation first.',source:'Original request',refresh:'Refresh',settings:'Discovery settings',enabled:'Enable quiet discovery in this workspace',repeat:'Recommend after this many similar turns',advanced:'Advanced settings',chars:'Minimum assistant reply length',hint:'0 means no minimum. Counts non-whitespace characters in the visible assistant reply.',scope:'Applies to new turns in this workspace. Turning discovery off keeps existing drafts and manual capture available.',apply:'Save settings',saved:'Workspace settings saved',badSettings:'Enter a whole number from 0 to 100000.',why:'Why this was suggested',because:'In this workspace, {n} turns had similar requests and signs of a procedure or tool use.',trigger:'The threshold when suggested was {n} turns.',sources:'Source turns',partial:'Only available sources are shown, up to five turns.',current:'This conversation',conversation:'Conversation',steps:'Multiple steps in the reply',sequence:'Sequence described in the reply',tools:'Multiple tools used',manualReason:'You saved this turn manually.',timesUnit:'turns'}
  }
  Object.assign(msg.zh,{scan:'扫描本对话历史',history:'历史回顾',intro:'扫描到 {total} 轮，其中 {done} 轮已完成，找到 {n} 个候选做法。',guide:'先展开看内容，再勾选要保存的做法。这里只预览，不会自动安装。',other:'浏览其他可提取的轮次',add:'加入待审核',close:'关闭',moreRows:'显示更多',historyReason:'你在回顾这段对话时选中了这个做法。',selection:'候选已变化，请重新扫描。',addedResult:'已加入 {n} 份草稿，跳过 {old} 份已处理记录。',preview:'查看步骤和来源'})
  Object.assign(msg.en,{scan:'Scan chat history',history:'From history',intro:'Scanned {total} turns, including {done} completed turns. Found {n} suggested methods.',guide:'Preview each method and select the ones to keep. Nothing is installed automatically.',other:'Browse other readable turns',add:'Add to drafts',close:'Close',moreRows:'Show more',historyReason:'You selected this method while reviewing this conversation.',selection:'The selection changed. Scan again.',addedResult:'Added {n} drafts. Skipped {old} previously saved selections.',preview:'Preview steps and sources'})
  Object.assign(msg.zh,{gear:'SkillScan 设置',appearance:'界面',langHint:'在本客户端的所有工作区立即生效。',rules:'此工作区的静默发现',scanShort:'扫描历史'})
  Object.assign(msg.en,{gear:'SkillScan settings',appearance:'Appearance',langHint:'Applies immediately to all workspaces in this client.',rules:'Quiet discovery in this workspace',scanShort:'Scan history'})
  const paths={save:'M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4z',history:'M3 11a9 9 0 1 1 2.5 7M3 5v6h6m3-4v5l3 2',gear:'m9.4 3-.6 2.1-1.4.8-2.1-.5-2 3.4 1.5 1.6v1.7L3.3 14l2 3.5 2.1-.5 1.4.8.6 2.2h4l.6-2.2 1.5-.8 2.1.5 2-3.5-1.5-1.9v-1.7l1.5-1.6-2-3.4-2.1.5-1.5-.8-.6-2.1z M14.5 11.5a3 3 0 1 1-6 0 3 3 0 1 1 6 0'}
  const icon=k=>h('svg',{viewBox:'0 0 24 24',width:16,height:16,fill:'none',stroke:'currentColor',strokeWidth:1.6,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:paths[k]}))
  const css=`
.ss4-wrap{box-sizing:border-box;width:100%;min-width:0;padding-inline:var(--dsh-composer-side-clearance,16px)}
.ss4{width:100%;max-width:var(--dsh-composer-card-max-width,calc(var(--dsh-chat-content-width,680px) + 32px));margin-inline:auto;min-width:0;container-type:inline-size;font:inherit;font-size:13px;line-height:1.5;color:var(--dsw-alias-label-primary,inherit);--ss-border:var(--dsw-alias-border-l1,color-mix(in srgb,currentColor 18%,transparent));--ss-hover:var(--dsw-alias-interactive-bg-hover,color-mix(in srgb,currentColor 7%,transparent));--ss-muted:var(--dsw-alias-label-secondary,inherit)}
.ss4 *{box-sizing:border-box}.ss4-bar,.ss4-actions,.ss4-util{display:flex;align-items:center;gap:4px}.ss4-bar{justify-content:space-between;min-height:36px;flex-wrap:wrap;gap:2px 6px}.ss4-actions,.ss4-util{flex-wrap:wrap}.ss4-util{margin-inline-start:auto}
.ss4 button,.ss4 select,.ss4 input,.ss4 textarea{font:inherit;color:inherit}
.ss4 button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:30px;border:0;border-radius:8px;padding:3px 9px;background:transparent;color:var(--ss-muted);cursor:pointer}
.ss4 .ss4-save,.ss4 button[type=submit]{background:var(--ss-hover);font-weight:600;color:inherit}.ss4 .ss4-gear{width:32px;height:32px;padding:0}.ss4 svg{flex:none}.ss4 button:hover:not(:disabled),.ss4 button[aria-expanded=true]{background:var(--ss-hover);color:inherit}.ss4 button:disabled{opacity:.45;cursor:default}.ss4 :focus-visible{outline:2px solid var(--dsw-alias-label-primary,currentColor);outline-offset:1px}
.ss4-panel{background:var(--dsw-specific-menu,Canvas);border:1px solid var(--ss-border);border-radius:12px;padding:12px 14px;margin-block:3px 4px;max-height:min(38vh,370px);overflow:auto;overflow-wrap:anywhere}
.ss4-panel :is(p,ul){margin-block:6px}.ss4-panel summary{cursor:pointer;color:var(--ss-muted)}.ss4-panel small{color:var(--ss-muted)}.ss4-panel input:not([type=checkbox]),.ss4-panel select,.ss4-panel textarea{border:1px solid var(--ss-border);border-radius:6px;padding:4px 7px;max-width:100%;background:var(--dsw-specific-menu,Canvas)}.ss4-panel input[type=checkbox]{vertical-align:middle}.ss4-panel textarea{resize:vertical}
.ss4-section-head{font-weight:600}.ss4-divider{border:0;border-top:1px solid var(--ss-border);width:100%;margin:4px 0}.ss4-status{color:var(--ss-muted);font-size:12px;padding:2px 5px}.ss4-item+.ss4-item{border-top:1px solid var(--ss-border)}
@container (max-width:380px){.ss4-bar{gap:2px}.ss4 button{padding-inline:6px}.ss4-actions,.ss4-util{gap:1px}.ss4-actions svg{display:none}}
`
  const button=(label,fn,disabled=false)=>h('button',{type:'button',onClick:fn,disabled},label)
  Object.assign(msg.zh,{example:'输出示例（可选）',details:'适用条件与验收',when:'什么时候用',inputs:'需要什么输入',output:'最后交付什么',limits:'限制、例外与纠错规则',checks:'怎么检查结果',inspect:'预览 SKILL.md',saveDraft:'保存草稿',draftSaved:'草稿已保存，可以下次继续。',tryNext:'换一份新材料，用平时的说法提需求，再核对验收标准。',quality:'复用前检查',no_when:'建议补一句什么时候用，便于 AI 找到它。',no_output:'建议写清交付物。',no_checks:'还没有验收标准。',no_private:'发现疑似本机路径、邮箱或凭证痕迹，请检查后再分享。',unverified:'此预览检查文件结构，实际效果需用新任务验证。',invalidField:'内容超过字段长度，或格式不正确。'})
  Object.assign(msg.en,{example:'Example output (optional)',details:'Usage and acceptance criteria',when:'When to use',inputs:'Required inputs',output:'Deliverable',limits:'Exceptions and corrections',checks:'How to check the result',inspect:'Preview SKILL.md',saveDraft:'Save draft',draftSaved:'Draft saved for later.',tryNext:'Try a fresh input in a new chat, then compare the output with your acceptance criteria.',quality:'Before reusing',no_when:'Add a trigger so the agent can find this skill.',no_output:'Describe the deliverable.',no_checks:'Add a check for the result.',no_private:'Possible personal path, email or credential marker. Check before sharing.',unverified:'This checks structure. Verify results with a fresh task.',invalidField:'A field is too long or has an invalid format.'})
  Object.assign(msg.zh,{trial:'拿新任务试一次',trialHint:'在新对话中提供这份技能和另一份材料。把预期成品与实际结果贴在下面，适合核对固定格式；自由写作请按验收标准人工判断。试跑可能消耗宿主模型 token。此处只在本机比较，不保存测试文本。',expected:'预期结果',actual:'实际结果',match:'本例文本一致。',difference:'首处差异在第 {n} 行',absent:'（没有这一行）'})
  Object.assign(msg.en,{trial:'Test on a fresh input',trialHint:'Give the skill and a new input to a fresh chat. Paste expected and actual output here for exact-format tasks. Evaluate free-form work against your criteria. The host model may charge for the trial. This comparison stays local and does not save either text.',expected:'Expected result',actual:'Actual result',match:'Text matches for this example.',difference:'First difference on line {n}',absent:'(no such line)'})
  function compareLines(a,b){
    const lines=s=>s.replace(/\r\n?/g,'\n').replace(/\n$/,'').split('\n')
    const x=lines(a),y=lines(b)
    for(let i=0;i<Math.max(x.length,y.length);i++)if(x[i]!==y[i])return {line:i+1,x:x[i],y:y[i]}
    return null
  }
  function Trial({m}){
    const [a,A]=React.useState(''),[b,B]=React.useState('')
    const result=a.length && b.length ? compareLines(a,b):null
    const field=(k,v,set)=>h('label',{style:{display:'block'}},m[k],h('textarea',{style:{display:'block',width:'98%'},rows:2,maxLength:16000,value:v,onChange:e=>set(e.target.value)}))
    const show=s=>s===undefined?m.absent:s.replace(/ +$/g,x=>'␠'.repeat(x.length))
    return h('details',{},h('summary',{},m.trial),h('p',{},m.trialHint),field('expected',a,A),field('actual',b,B),a.length>0 && b.length>0 && h('div',{role:'status'},result?h('div',{},m.difference.replace('{n}',result.line),h('pre',{style:{whiteSpace:'pre-wrap'}},m.expected+'  '+show(result.x)+'\n'+m.actual+'  '+show(result.y))):m.match))
  }
  Object.assign(msg.zh,{ai:'帮我写草稿',scopeAI:'以下是将发送的全部资料，可删改。仅发送这段文字，不发送附件。使用当前会话模型，可能消耗 token。',sendAI:'发送并起草',proposals:'AI 建议 · 逐项采纳',accept:'采用',noModel:'没有可用的当前会话模型。先完成一轮模型回复，或继续手动编辑。',badAI:'模型未返回可用建议，原稿已保留。',badFile:'无法使用此文件。单个文件最大 1 MiB，合计最大 2 MiB；请选择普通文件名。',incomplete:'还有未解决的问题，草稿可保存。',resources:'所需文件与工具',checkRes:'检查缺项',later:'稍后补',bundle:'随包保存',runtime:'每次运行时提供',external:'由运行环境提供',template:'模板',glossary:'术语表',script:'脚本',otherFile:'其他资源',resourceQ:'这份做法会用到{n}，下次从哪里获取？',newResource:'另加文件或工具',addRes:'添加',emptyRes:'未识别到必须附带的文件。',removeFile:'移除文件',fileConfirm:'确认加入此文件',rulesReview:'这些来源有更正或尚未定论，请核对当前做法',resolved:'我已核对并处理这些规则',exportZip:'导出 ZIP',formatLabel:'格式检查',resourceLabel:'依赖检查',passed:'通过',failedCheck:'需处理',untested:'未试跑',installedList:'已安装与试跑记录',markPass:'我用新材料试过，符合要求',markFail:'我用新材料试过，未符合要求',manualCheck:'人工试跑',diagnose:'检查旧技能目录',cleanAudit:'未发现缺文件或目录名不匹配。',sendExcerpt:'原始要求／已选来源',filesNote:'只复制你选择的文件。脚本不会自动运行。',downloaded:'已生成下载文件',rules:'此工作区的静默发现'})
  Object.assign(msg.en,{ai:'Help draft this skill',scopeAI:'Review or edit the complete evidence below. No attachments are sent. Uses the current session model and may consume tokens.',sendAI:'Send and draft',proposals:'AI suggestions · apply individually',accept:'Apply',noModel:'No current session model. Finish a model turn or continue editing manually.',badAI:'No usable suggestion. Your edits are unchanged.',badFile:'Invalid file. Limit 1 MiB per file, 2 MiB total; use a simple filename.',incomplete:'Some requirements are unresolved. You can still save a draft.',resources:'Required files and tools',checkRes:'Check requirements',later:'Decide later',bundle:'Include in package',runtime:'Provide at run time',external:'Required in environment',template:'Template',glossary:'Glossary',script:'Script',otherFile:'Other resource',resourceQ:'Where will {n} come from next time?',newResource:'Add another file or tool',addRes:'Add',emptyRes:'No required files detected.',removeFile:'Remove file',fileConfirm:'Include selected file',rulesReview:'Review corrected or undecided source rules',resolved:'I have reviewed and resolved these rules',exportZip:'Export ZIP',formatLabel:'Format check',resourceLabel:'Dependency check',passed:'Passed',failedCheck:'Needs attention',untested:'Not tested',installedList:'Installed skills and trial results',markPass:'Fresh input passed my checks',markFail:'Fresh input failed my checks',manualCheck:'Manual trial',diagnose:'Inspect legacy skills',cleanAudit:'No missing file or folder-name mismatch found.',sendExcerpt:'Request / selected sources',filesNote:'Only selected files are copied. Scripts are never executed.',downloaded:'Download created'})
  Object.assign(msg.zh,{identifier:'调用名称（可选，如 release-check）',resourceMissing:'还缺少文件或使用方式',fileName:'附件名称与引用不一致或重复',badName:'调用名称仅限小写英文、数字与单个连字符，最多 64 字符。',sourceCheck:'规则核对'})
  Object.assign(msg.en,{identifier:'Invocation name (optional, e.g. release-check)',resourceMissing:'File or supply method missing',fileName:'Filename mismatch or duplicate',badName:'Use up to 64 lowercase ASCII letters, digits and single hyphens.',sourceCheck:'Rule review'})
  function Extras({draft,update,api,m,busy,proof}){
    const [requirements,reqs]=React.useState(null),[error,err]=React.useState(''),[model,setModel]=React.useState(null),[evidence,setEvidence]=React.useState(''),[suggestions,props]=React.useState(null),[pending,wait]=React.useState(false),[extra,extraName]=React.useState(''),[pick,setPick]=React.useState(null)
    const [answer,setAnswer]=React.useState(''),[skipped,skip]=React.useState([])
    const locked=busy||pending
    async function run(fn){wait(true);err('');try{await fn()}catch(e){err(m[e.message]||m.failed)}finally{wait(false)}}
    const saved=draft.resources||[],rows=[...new Map([...(requirements||[]),...(proof?.resources||[]),...saved].map(r=>[r.key,r])).values()]
    function change(key,delta){const list=rows.map(r=>r.key===key?{...r,...delta}:r);reqs(list);update('resources',list)}
    function evidenceText(){return [draft.goal,...(draft.sources||[]).map(s=>s.excerpt).filter(Boolean),...['title','body','when','inputs','output','checks','limits','example'].filter(k=>draft[k]).map(k=>m[k]+' — '+draft[k])].filter(Boolean).join('\n').slice(0,12000)}
    async function select(row,f){
      if(!f)return
      if(f.size===0||f.size>1048576)throw Error('badFile')
      const bytes=new Uint8Array(await f.arrayBuffer());let str=''
      for(let i=0;i<bytes.length;i+=8192)str+=String.fromCharCode(...bytes.subarray(i,i+8192))
      const script=row.type==='script'||/\.(?:py|sh|js|mjs|cmd|bat|ps1)$/i.test(f.name)
      setPick({row,file:{name:f.name.normalize('NFC'),data:btoa(str),size:f.size},preview:script?new TextDecoder().decode(bytes):null})
    }
    const next=rows.find(r=>r.mode==='later'||(r.mode==='bundle'&&!r.file))
    const label=r=>Object.hasOwn(m,r.key)?m[r.key]:r.key
    const gap=!next && !draft.questions?.some(()=>!draft.resolved) && proof?.warnings?.find(k=>['when','output','checks'].includes(k)&&!skipped.includes(k))
    return h('div',{},
      h('details',{},h('summary',{},m.ai),button(m.ai,()=>run(async()=>{const j=await api({action:'modelInfo'});setModel(j.route);setEvidence(evidenceText());props(null)}),locked),
        model&&h('div',{},h('p',{},m.scopeAI+' '+model.provider+' / '+model.model),h('textarea',{'aria-label':m.sendExcerpt,rows:5,style:{width:'98%'},maxLength:12000,value:evidence,onChange:e=>setEvidence(e.target.value)}),button(m.sendAI,()=>run(async()=>{const j=await api({action:'suggest',route:model,consent:true,evidence});props(j.suggestions)}),locked||!evidence.trim())),
        suggestions&&h('div',{},h('strong',{},m.proposals),Object.entries(suggestions).map(([k,v])=>h('div',{key:k},h('b',{},m[k]),h('p',{style:{whiteSpace:'pre-wrap'}},v),button(m.accept,()=>{update(k,v);const rest={...suggestions};delete rest[k];props(rest)},locked))),button(m.close,()=>props(null),locked))),
      draft.questions?.length>0&&h('div',{},h('strong',{},m.rulesReview),draft.questions.map((q,i)=>h('p',{key:i},q)),h('label',{},h('input',{type:'checkbox',checked:!!draft.resolved,onChange:e=>update('resolved',e.target.checked)}),m.resolved)),
      gap&&h('div',{},h('label',{},m[gap]+(/^[a-z]/i.test(m[gap])?'?':'？'),h('input',{value:answer,maxLength:600,onChange:e=>setAnswer(e.target.value)})),button(m.accept,()=>{update(gap,answer.trim());setAnswer('')},locked||!answer.trim()),button(m.later,()=>{skip([...skipped,gap]);setAnswer('')},locked)),
      h('details',{open:next?true:undefined},h('summary',{},m.resources),h('small',{},m.filesNote),
        button(m.checkRes,()=>run(async()=>{const j=await api({...draft,action:'preview'});reqs(j.result.resources)}),locked),
        (requirements||proof)&&!rows.length&&h('p',{},m.emptyRes),
        next&&h('p',{},m.resourceQ.replace('{n}',label(next))),
        rows.map(r=>h('div',{key:r.key},h('label',{},label(r)+' ',h('select',{value:r.mode,disabled:locked,onChange:e=>{setPick(null);change(r.key,{mode:e.target.value,file:undefined})}},...['later','bundle','runtime','external'].map(v=>h('option',{key:v,value:v},m[v])))),
          r.mode==='bundle'&&h('div',{},r.file?h('span',{},r.file.name+' ('+r.file.size+' B) ',button(m.removeFile,()=>change(r.key,{file:undefined}),locked)):h('input',{'aria-label':label(r),type:'file',disabled:locked,onChange:e=>{const f=e.target.files[0];e.target.value='';run(()=>select(r,f))}})))),
        pick&&h('div',{},h('p',{},pick.file.name+' · '+pick.file.size+' B'),pick.preview!==null&&h('pre',{style:{maxHeight:'12em',overflow:'auto'}},pick.preview),button(m.fileConfirm,()=>{change(pick.row.key,{file:pick.file,mode:'bundle'});setPick(null)},locked),button(m.cancel,()=>setPick(null),locked)),
        h('input',{'aria-label':m.newResource,placeholder:m.newResource,value:extra,maxLength:80,onChange:e=>extraName(e.target.value)}),button(m.addRes,()=>{const key=extra.trim();if(key&&!rows.some(r=>r.key===key)){const list=[...rows,{key,type:'other',mode:'later'}];reqs(list);update('resources',list)}extraName('')},locked||!extra.trim())),
      error&&h('p',{role:'alert'},error))
  }

  function Dock(props){
    // DSH's locale service reflects its active language on the document.
    const readLocale=()=>document.documentElement.lang||navigator.language||'en'
    const [host,setHost]=React.useState(readLocale)
    React.useEffect(()=>{
      const sync=()=>setHost(readLocale()),observer=new MutationObserver(sync)
      observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});window.addEventListener('languagechange',sync);sync()
      return ()=>{observer.disconnect();window.removeEventListener('languagechange',sync)}
    },[])
    const [pref,setPref]=React.useState(()=>{try{return localStorage.getItem('skillscan.language')||'auto'}catch{return 'auto'}})
    const lang=pref==='auto'?host:pref
    const m=msg[/^zh\b/i.test(String(lang))?'zh':'en']
    const [cards,setCards]=React.useState([]),[show,open]=React.useState(false),[draft,edit]=React.useState(null),[busy,waiting]=React.useState(false),[note,tell]=React.useState('')
    const [form,setForm]=React.useState(null)
    const [hist,setHist]=React.useState(null),[chosen,choose]=React.useState([]),[limit,more]=React.useState(10),[otherLimit,moreOther]=React.useState(10),[result,report]=React.useState(null)
    const [installed,installList]=React.useState([]),[audits,auditList]=React.useState(null)
    const [proof,setProof]=React.useState(null)
    const update=(k,value)=>{setProof(null);edit({...draft,[k]:value})}
    const payload=(action)=>Object.fromEntries([['action',action],['id',draft.id],['resources',draft.resources||[]],['resolved',Boolean(draft.resolved)],['identifier',draft.identifier||''],...['title','body','when','inputs','output','limits','example','checks'].map(k=>[k,draft[k]||''])])
    async function preview(){waiting(true);tell('');try{setProof((await api(payload('preview'))).result)}catch(e){tell(m[e.message]?e.message:'failed')}finally{waiting(false)}}
    const route='api/skillscan.drafts?session='+encodeURIComponent(props.sessionId)
    async function api(data){
      const res=await fetch(route,data?{method:'POST',headers:{'content-type':'application/json','x-skillscan':'review'},body:JSON.stringify(data)}:{cache:'no-store'})
      const j=await res.json();if(!res.ok)throw Error(j.error||'failed');return j
    }
    React.useEffect(()=>{
      let active=true
      const load=()=>api().then(j=>{if(active){setCards(j.cards);installList(j.installed||[])}}).catch(()=>{})
      load();const timer=setInterval(()=>{if(!document.hidden)load()},10000)
      return ()=>{active=false;clearInterval(timer)}
    },[route])
    async function act(data){
      waiting(true);tell('')
      try{
        setForm(null);setHist(null);report(null)
        if(data){const j=await api(data);if(j.card){setProof(null);edit(j.card);open(true)}else{edit(null);tell(data.action==='install'?'installed':data.action==='saveDraft'?'draftSaved':'ignored')}}
        {const fresh=await api();setCards(fresh.cards);installList(fresh.installed||[])}
      }catch(e){tell(m[e.message]?e.message:'failed')}finally{waiting(false)}
    }
    async function download(){
      waiting(true);try{const {result}=await api(payload('export'));const bytes=Uint8Array.from(atob(result.data),x=>x.charCodeAt(0));const url=URL.createObjectURL(new Blob([bytes],{type:'application/zip'}));const a=document.createElement('a');a.href=url;a.download=result.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);tell('downloaded')}catch(e){tell(m[e.message]?e.message:'failed')}finally{waiting(false)}
    }
    async function record(id,outcome){try{await api({action:'trial',id,outcome});installList((await api()).installed||[])}catch{tell('failed')}}
    async function configure(save){
      if(save && (!Number.isSafeInteger(Number(form.minChars)) || Number(form.minChars)<0 || Number(form.minChars)>100000)){tell('badSettings');return}
      waiting(true);tell('')
      try{
        if(save){await api({action:'settings',settings:{...form,minChars:Number(form.minChars)}});setForm(null);tell('saved')}
        else{const j=await api();if(!j.settings)throw Error('failed');setForm({...j.settings});setHist(null);report(null);open(false);edit(null)}
      }catch(e){tell(e.message==='badSettings'?'badSettings':'failed')}finally{waiting(false)}
    }
    async function historical(save){
      waiting(true);tell('');report(null)
      try{
        if(save){
          const j=await api({action:'historyImport',keys:chosen});report(j);setHist(null);choose([]);open(true);edit(null)
          {const fresh=await api();setCards(fresh.cards);installList(fresh.installed||[])}
        }else{
          const j=await api({action:'historyPreview'});if(!Array.isArray(j.candidates))throw Error('failed')
          setHist(j);setForm(null);open(false);edit(null);choose([]);more(10);moreOther(10)
        }
      }catch(e){tell(e.message==='selection'?'selection':'failed')}finally{waiting(false)}
    }
    const pick=c=>h('div',{key:c.key,className:'ss4-item',style:{padding:'6px 0'}},h('label',{},h('input',{type:'checkbox',checked:chosen.includes(c.key),disabled:busy,onChange:e=>choose(e.target.checked?[...chosen,c.key]:chosen.filter(k=>k!==c.key))}),' '+c.title),
      h('details',{},h('summary',{},m.preview+' · '+c.sources.map(r=>r.turn).join(', ')),h('p',{style:{whiteSpace:'pre-wrap'}},c.body)))
    const historyPanel=hist && h('div',{},h('strong',{},m.intro.replace('{total}',hist.total).replace('{done}',hist.completed).replace('{n}',hist.candidates.length)),h('p',{},m.guide),
      hist.candidates.slice(0,limit).map(pick),hist.candidates.length>limit && button(m.moreRows,()=>more(limit+10)),
      hist.other.length>0 && h('details',{},h('summary',{},m.other+' · '+hist.other.length),hist.other.slice(0,otherLimit).map(pick),hist.other.length>otherLimit && button(m.moreRows,()=>moreOther(otherLimit+10))),
      button(m.add+' · '+chosen.length,()=>historical(true),busy||!chosen.length),button(m.close,()=>setHist(null),busy))
    const changeLang=e=>{const v=e.target.value;setPref(v);try{localStorage.setItem('skillscan.language',v)}catch{}}
    const settingsPanel=form && h('form',{onSubmit:e=>{e.preventDefault();configure(true)},style:{display:'grid',gap:8,padding:'8px 0'}},
      h('strong',{className:'ss4-section-head'},m.gear),
      h('label',{},m.language+' ',h('select',{'aria-label':m.language,value:pref,onChange:changeLang},...[['auto',m.system],['zh','简体中文'],['en','English']].map(([v,l])=>h('option',{key:v,value:v},l)))),
      h('small',{},m.langHint),h('hr',{className:'ss4-divider'}),h('strong',{className:'ss4-section-head'},m.rules),
      h('label',{},h('input',{type:'checkbox',checked:form.enabled,onChange:e=>setForm({...form,enabled:e.target.checked})}),' '+m.enabled),
      h('label',{},m.repeat+' ',h('select',{value:form.repeats,disabled:!form.enabled,onChange:e=>setForm({...form,repeats:Number(e.target.value)})},
        ...[2,3,5].map(n=>h('option',{key:n,value:n},n+' '+m.timesUnit)))),
      h('details',{},h('summary',{},m.advanced),h('label',{},m.chars+' ',h('input',{type:'number',min:0,max:100000,step:1,value:form.minChars,disabled:!form.enabled,onChange:e=>setForm({...form,minChars:e.target.value})})),h('p',{},m.hint)),
      h('details',{},h('summary',{},m.installedList+' · '+installed.length),installed.map(c=>h('div',{key:c.id},c.title+' · '+(c.trial?m.manualCheck+' / '+(c.trial.outcome==='passed'?m.passed:m.failedCheck):m.untested),button(m.markPass,()=>record(c.id,'passed'),busy),button(m.markFail,()=>record(c.id,'failed'),busy))),button(m.diagnose,async()=>{try{auditList((await api({action:'diagnose'})).issues)}catch{tell('failed')}},busy),audits&&h('p',{},audits.length?audits.map(x=>x.folder+' · '+x.issue).join(' / '):m.cleanAudit)),h('small',{},m.scope),h('div',{},h('button',{type:'submit',disabled:busy},m.apply),' ',button(m.cancel,()=>setForm(null),busy)))
    function evidence(c){
      const auto=c.mode==='auto'
      const rows=(auto||c.mode==='history')?(c.sources?.length?c.sources:[c.ref]):[c.ref]
      return h('div',{},h('strong',{},auto?m.why:m.sources),
        h('p',{},auto?m.because.replace('{n}',String(c.count)):c.mode==='history'?m.historyReason:m.manualReason),
        auto && c.triggerRepeats && h('small',{},m.trigger.replace('{n}',String(c.triggerRepeats))),
        h('details',{},h('summary',{},m.sources+' · '+rows.length),
          h('ul',{},...rows.map(r=>h('li',{key:r.session+'/'+r.turn},
            (r.session===props.sessionId?m.current:m.conversation+' '+r.session.slice(-8))+' · '+m.turn+' '+r.turn,
            r.excerpt && h('div',{},r.excerpt),r.signal && h('small',{},m[r.signal])))),
          auto && c.count>rows.length && h('small',{},m.partial)))
    }
    const item=(key,label,action,extra={})=>h('button',{type:'button',disabled:busy,onClick:action,...extra},icon(key),label && h('span',{},label))
    return h('div',{className:'ss4-wrap'},h('style',{},css),h('section',{className:'ss4','aria-label':'SkillScan'},
      h('div',{className:'ss4-bar'},
        h('div',{className:'ss4-actions'},
          item('save',busy?m.busy:m.save,()=>act({action:'capture'}),{className:'ss4-save','aria-label':m.save}),
          item('history',m.scanShort,()=>hist?setHist(null):historical(false),{'aria-label':m.scan,title:m.scan,'aria-expanded':Boolean(hist)})),
        h('div',{className:'ss4-util'},
          (cards.length>0 || show) && button(m.drafts+' · '+cards.length,()=>{open(!show);edit(null);if(!show)act()},busy),
          item('gear',null,()=>form?setForm(null):configure(false),{className:'ss4-gear',title:m.gear,'aria-label':m.gear,'aria-expanded':Boolean(form)}))),
      result && h('div',{className:'ss4-status',role:'status'},m.addedResult.replace('{n}',result.added).replace('{old}',result.existing)),
      note && h('div',{className:'ss4-status',role:'status'},m[note],note==='installed' && h('p',{},m.tryNext)),
      (form||hist||show) && h('div',{className:'ss4-panel'},settingsPanel,historyPanel,
      show && (draft?h('div',{},h('p',{},m.source+' · '+draft.goal),evidence(draft),
        h('label',{style:{display:'block'}},m.title,h('input',{disabled:busy,value:draft.title,maxLength:100,onChange:e=>update('title',e.target.value)})),
        h('label',{style:{display:'block'}},m.body,h('textarea',{style:{display:'block',width:'98%'},rows:5,disabled:busy,value:draft.body,maxLength:6000,onChange:e=>update('body',e.target.value)})),
        h('details',{},h('summary',{},m.details),h('label',{style:{display:'block'}},m.identifier,h('input',{value:draft.identifier||'',maxLength:64,disabled:busy,onChange:e=>update('identifier',e.target.value)})),...['when','inputs','output','limits','example','checks'].map(k=>h('label',{key:k,style:{display:'block'}},m[k],h('textarea',{rows:2,maxLength:600,disabled:busy,style:{display:'block',width:'98%'},value:draft[k]||'',onChange:e=>update(k,e.target.value)})))),
        h(Extras,{key:draft.id,draft,update,api,m,busy,proof}),
        button(m.inspect,preview,busy||!draft.title.trim()||!draft.body.trim()),
        proof && h('div',{'aria-live':'polite'},h('strong',{},m.quality),h('p',{},m.formatLabel+' · '+((proof.errors||[]).some(x=>['name','description'].includes(x))?m.failedCheck:m.passed)+' / '+m.resourceLabel+' · '+((proof.errors||[]).some(x=>x.includes(':'))?m.failedCheck:m.passed)+' / '+m.untested),...(proof.errors||[]).map(x=>h('p',{key:x},x==='rules'?m.rulesReview:x==='name'?m.badName:x.replace(/^missing:/,m.resourceMissing+' ·').replace(/^filename:/,m.fileName+' ·'))),...proof.warnings.map(k=>h('p',{key:k},m['no_'+k])),h('small',{},m.unverified),h('pre',{style:{whiteSpace:'pre-wrap',overflowWrap:'anywhere',maxHeight:'15em',overflow:'auto'}},proof.markdown),h(Trial,{key:draft.id,m})),
        button(m.saveDraft,()=>act(payload('saveDraft')),busy||!draft.title.trim()||!draft.body.trim()),
        proof && button(m.exportZip,download,busy||!!proof.errors?.length),proof && button(m.install,()=>act(payload('install')),busy||!!proof.errors?.length||!draft.title.trim()||!draft.body.trim()),button(m.cancel,()=>edit(null),busy))
        : h('div',{},cards.length===0?m.none:cards.map(c=>h('div',{key:c.id,style:{padding:'6px 0'}},c.title+' · '+m[c.mode]+' · '+c.count+' '+m.times+' ',button(m.edit,()=>{setProof(null);edit(c);tell('')},busy),button(m.dismiss,()=>act({action:'dismiss',id:c.id}),busy))),button(m.refresh,()=>act(),busy))))))
  }
  return {inject:['slots'],apply(ctx){const slots=ctx.get('slots');slots.inject('conversation.input.dock',()=>slots.register({name:'conversation.input.dock',id:'skillscan-mine'},p=>h(Dock,{key:p.sessionId,sessionId:p.sessionId}))) }}
}})
