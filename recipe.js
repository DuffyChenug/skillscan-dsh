// Only literal source evidence and reviewed edits go into the skill.
export const redact = s => s.replace(/\b(?:sk-|ghp_|github_pat_)[\w-]{12,}/g,'[redacted]').replace(/\b(Bearer\s+)[A-Za-z0-9._~+/-]{12,}/gi,'$1[redacted]')
const keys={when:'适用场景|触发条件|适用条件|when to use|trigger',inputs:'输入|所需材料|inputs?',output:'输出|交付物|outputs?|deliverable',checks:'验收标准|验收|通过条件|acceptance criteria|acceptance|success criteria',limits:'边界|限制|例外|注意事项|constraints?|exceptions?|limits?',example:'输出示例|样例输出|example output|output example'}
export function facts(lines){
  const out={}
  for(const line of lines){
    const s=line.trim().replace(/^[-*•]\s+/,'').replace(/\*\*/g,'')
    if(/^(?:不要|禁止|不得|不能|必须保留|注意不要|never\b|do not\b|must not\b)/i.test(s))
      out.limits=[...new Set([...(out.limits||'').split('\n').filter(Boolean),redact(s)])].join('\n').slice(0,600)
    for(const [key,aliases] of Object.entries(keys)){
      const m=s.match(new RegExp('^(?:'+aliases+')\\s*[：:]\\s*(.+)$','i'))
      if(m)out[key]=[...new Set([...(out[key]||'').split('\n').filter(Boolean),redact(m[1].trim())])].join('\n').slice(0,600)
    }
  }
  return out
}
export function compile(id,raw){
  const field=(k,n,single=false)=>{
    if(raw[k]!=null && typeof raw[k]!=='string')throw Error('invalidField')
    let v=redact((raw[k]||'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,'').trim())
    if(single)v=v.replace(/\s+/g,' ')
    if(v.length>n)throw Error('invalidField')
    return v
  }
  const title=field('title',100,true),body=field('body',6000)
  if(!title||!body)throw Error('empty')
  const info=Object.fromEntries(Object.keys(keys).map(k=>[k,field(k,600,k==='when')]))
  const zh=/[\u3400-\u9fff]/u.test(title+body)
  const labels=zh?{inputs:'输入',output:'交付物',steps:'做法',checks:'验收标准',limits:'边界与例外',example:'输出示例'}:{inputs:'Inputs',output:'Deliverable',steps:'Procedure',checks:'Acceptance criteria',limits:'Limits and exceptions',example:'Example output'}
  const identifier=field('identifier',100,true)
  const slug=identifier||'skillscan-'+id
  const compact=body.split('\n').map(x=>x.trim()).find(Boolean) || ''
  const description=info.when ? title+(zh?'。适用于':' — Use when ')+info.when : title+(compact && compact!==title ? (zh?'。':' — ')+compact.slice(0,150) : '')
  const sections=[['inputs',info.inputs],['steps',body],['output',info.output],['limits',info.limits],['example',info.example],['checks',info.checks]]
  const markdown='---\nname: '+slug+'\ndescription: '+JSON.stringify(description)+'\n---\n\n# '+title+'\n'+sections.filter(([,v])=>v).map(([k,v])=>'\n## '+labels[k]+'\n\n'+v+'\n').join('')+(info.checks?(zh?'\n交付前对照以上标准检查成品，修正不符合项；只交付约定内容。\n':'\nBefore delivering, check the result against these criteria and fix discrepancies. Return only the requested deliverable.\n'):'')
  const warnings=['when','output','checks'].filter(k=>!info[k])
  if(/(?:\/Users\/[^\s/]+\/|\/home\/[^\s/]+\/|[A-Z]:\\Users\\|\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b|\[redacted\])/i.test(markdown))warnings.push('private')
  return {slug,markdown,warnings,fields:{title,body,identifier,...info}}
}
