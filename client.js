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
    const route='api/skillscan.drafts?session='+encodeURIComponent(props.sessionId)
    async function api(data){
      const res=await fetch(route,data?{method:'POST',headers:{'content-type':'application/json','x-skillscan':'review'},body:JSON.stringify(data)}:{cache:'no-store'})
      const j=await res.json();if(!res.ok)throw Error(j.error||'failed');return j
    }
    React.useEffect(()=>{
      let active=true
      const load=()=>api().then(j=>{if(active)setCards(j.cards)}).catch(()=>{})
      load();const timer=setInterval(()=>{if(!document.hidden)load()},10000)
      return ()=>{active=false;clearInterval(timer)}
    },[route])
    async function act(data){
      waiting(true);tell('')
      try{
        setForm(null);setHist(null);report(null)
        if(data){const j=await api(data);if(j.card){edit(j.card);open(true)}else{edit(null);tell(data.action==='install'?'installed':'ignored')}}
        setCards((await api()).cards)
      }catch(e){tell(m[e.message]?e.message:'failed')}finally{waiting(false)}
    }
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
          setCards((await api()).cards)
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
      h('small',{},m.scope),h('div',{},h('button',{type:'submit',disabled:busy},m.apply),' ',button(m.cancel,()=>setForm(null),busy)))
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
      note && h('div',{className:'ss4-status',role:'status'},m[note]),
      (form||hist||show) && h('div',{className:'ss4-panel'},settingsPanel,historyPanel,
      show && (draft?h('div',{},h('p',{},m.source+' · '+draft.goal),evidence(draft),
        h('label',{style:{display:'block'}},m.title,h('input',{value:draft.title,maxLength:100,onChange:e=>edit({...draft,title:e.target.value})})),
        h('label',{style:{display:'block'}},m.body,h('textarea',{style:{display:'block',width:'98%'},rows:5,value:draft.body,maxLength:6000,onChange:e=>edit({...draft,body:e.target.value})})),
        button(m.install,()=>act({action:'install',id:draft.id,title:draft.title,body:draft.body}),busy||!draft.title.trim()||!draft.body.trim()),button(m.cancel,()=>edit(null),busy))
        : h('div',{},cards.length===0?m.none:cards.map(c=>h('div',{key:c.id,style:{padding:'6px 0'}},c.title+' · '+m[c.mode]+' · '+c.count+' '+m.times+' ',button(m.edit,()=>{edit(c);tell('')},busy),button(m.dismiss,()=>act({action:'dismiss',id:c.id}),busy))),button(m.refresh,()=>act(),busy))))))
  }
  return {inject:['slots'],apply(ctx){const slots=ctx.get('slots');slots.inject('conversation.input.dock',()=>slots.register({name:'conversation.input.dock',id:'skillscan-mine'},p=>h(Dock,{key:p.sessionId,sessionId:p.sessionId}))) }}
}})
