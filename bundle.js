// Fixed Agent Skills format rules (2026-12-06). No filesystem paths are accepted from a picker.
import {compile} from './recipe.js'
import {createHash} from 'node:crypto'
export const FORMAT='agent-skills/2026-12-06'
const cats={template:/模板|样板|\btemplate\b/i,glossary:/术语表|词表|\bglossary\b/i,script:/脚本|\bscript\b/i}
// Accept inline code, Markdown links and plain relative paths, including CJK neighbours.
const named=/(?:^|[^A-Za-z0-9_./-])((?:assets|references|scripts)\/(?:[\p{L}\p{N}_.-]+\/)*[\p{L}\p{N}_. -]+?\.[a-zA-Z0-9]{1,12})(?=$|[^a-zA-Z0-9_.-])/gu
const safeName=n=>typeof n==='string' && n.normalize('NFC')===n && /^[\p{L}\p{N}][\p{L}\p{N}\p{M}_. -]{0,110}$/u.test(n)&&!n.includes('..')&&!/[ .]$/.test(n)&&!/^([Cc][Oo][Nn]|[Pp][Rr][Nn]|[Aa][Uu][Xx]|[Nn][Uu][Ll]|(?:com|lpt)[0-9])(?:\.|$)/i.test(n)
export function discover(raw){
 const source=[raw.body,raw.inputs,raw.limits,raw.output,raw.checks,raw.example,raw.when].filter(Boolean).join('\n')
 const links=[...source.matchAll(/\[[^\]\n]*\]\(([^)\s]+)\)/gu)].map(m=>m[1].split('#')[0]).filter(x=>x&&!/^(?:https?:|mailto:)/i.test(x))
 const paths=[...new Set([...source.matchAll(named)].map(m=>m[1]).concat(links))]
 const list=paths.map(path=>({key:path,type:path.startsWith('scripts/')?'script':path.startsWith('references/')?'glossary':'template',path}))
 for(const [type,re] of Object.entries(cats)){
  if(list.some(r=>r.type===type))continue
  const lines=source.split(/[\n。；;]/).filter(s=>!/(?:不用|无需|不需要|no |without ).{0,8}(?:模板|术语表|词表|脚本|template|glossary|script)/i.test(s))
  if(lines.some(s=>re.test(s)))list.push({key:type,type,defaultMode:re.test(raw.inputs||'')?'runtime':'later'})
 }
 return list
}
const choices=new Set(['later','bundle','runtime','external'])
export function manifest(raw,previous=[]){
 const supplied=raw.resources||[]
 if(!Array.isArray(supplied)||supplied.length>12)throw Error('invalidField')
 const map=new Map(),prior=new Map(previous.map(x=>[x.key,x]))
 for(const x of supplied){
  if(!x||typeof x.key!=='string'||!x.key.trim()||x.key.length>140||map.has(x.key)||!choices.has(x.mode))throw Error('invalidField')
  map.set(x.key,x)
 }
 const detected=discover(raw)
 const rows=detected.concat([...map.keys()].filter(k=>!detected.some(x=>x.key===k)).map(key=>({key,type:map.get(key).type})))
 if(rows.length>12)throw Error('invalidField')
 let total=0
 return rows.map(row=>{
  const x=map.get(row.key)||{}, mode=x.mode||row.defaultMode||'later',type=row.type
  if(!['template','glossary','script','other'].includes(type))throw Error('invalidField')
  const r={key:row.key,type,mode,...(row.path?{declared:row.path}:{})}
  if(mode==='bundle' && x.file){
   const f=x.file
   if(!safeName(f.name))throw Error('badFile')
   const data=f.data??(prior.get(row.key)?.file?.sha===f.sha?prior.get(row.key)?.file?.data:undefined)
   if(typeof data!=='string'||data.length>1398104||!/^[a-zA-Z0-9+/]*={0,2}$/.test(data))throw Error('badFile')
   const b=Buffer.from(data,'base64'); if(!b.length||b.length>1048576||b.toString('base64')!==data||(total+=b.length)>2097152)throw Error('badFile')
   const dir=row.path?.includes('/')?row.path.split('/')[0]:({script:'scripts',template:'assets',glossary:'references',other:'assets'})[type]
   r.file={name:f.name,data,sha:createHash('sha256').update(b).digest('hex'),size:b.length,path:dir+'/'+f.name}
  }
  return r
 })
}
export function publicRows(rows){return rows.map(({file,...r})=>file?{...r,file:Object.fromEntries(Object.entries(file).filter(([k])=>k!=='data'))}:r)}
const names={zh:{template:'模板',glossary:'术语表',script:'脚本',other:'材料'},en:{template:'Template',glossary:'Glossary',script:'Script',other:'Resource'}}
export function prepare(id,raw,previous=[]){
 const b=compile(id,raw),rs=manifest(raw,previous),zh=/[\u3400-\u9fff]/.test(b.fields.title+b.fields.body), errors=[],paths=new Set(),lines=[]
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(b.slug)||b.slug.length>64)errors.push('name')
 const description=JSON.parse(b.markdown.split('\n')[2].slice(13))
 if(!description.trim()||[...description].length>1024)errors.push('description')
 for(const r of rs){
  const label=r.declared||names[zh?'zh':'en'][r.key]||r.key
  if(r.mode==='later'||(r.mode==='bundle'&&!r.file)){errors.push('missing: '+label);continue}
  if(r.file){
   if(!/^(?:scripts|assets|references)\/[^/]+$/.test(r.file.path)||paths.has(r.file.path.toLowerCase())||(r.declared&&r.declared!==r.file.path))errors.push('filename: '+label)
   paths.add(r.file.path.toLowerCase());lines.push('- '+label+' → '+r.file.path)
  }else{
   const hint=r.mode==='runtime'?(zh?'每次运行时由用户提供':'user supplies at run time'):(zh?'运行环境必须提供':'required in the run environment')
   if(r.declared)b.markdown=b.markdown.replaceAll(r.declared,r.declared.split('/').at(-1))
   lines.push('- '+(r.declared?r.declared.split('/').at(-1):label)+' — '+hint)
  }
 }
 if(lines.length)b.markdown+='\n## '+(zh?'所需资源':'Resources')+'\n\n'+lines.join('\n')+'\n'
 return {...b,errors,format:FORMAT,resources:rs}
}
// ZIP store, UTF-8 names; archives contain exactly the reviewed files.
export function archive(b){
 if(b.errors.length)throw Error('incomplete')
 const items=[[b.slug+'/SKILL.md',Buffer.from(b.markdown)],...b.resources.filter(r=>r.file).map(r=>[b.slug+'/'+r.file.path,Buffer.from(r.file.data,'base64')])]
 const chunks=[],central=[];let offset=0
 for(const [path,data] of items){
  const name=Buffer.from(path);let crc=0xffffffff
  for(const byte of data){crc^=byte;for(let n=0;n<8;n++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}crc=(~crc)>>>0
  const header=Buffer.alloc(30);header.writeUInt32LE(0x04034b50);header.writeUInt16LE(20,4);header.writeUInt16LE(2048,6);header.writeUInt16LE(33,12);header.writeUInt32LE(crc,14);header.writeUInt32LE(data.length,18);header.writeUInt32LE(data.length,22);header.writeUInt16LE(name.length,26)
  chunks.push(header,name,data)
  const c=Buffer.alloc(46);c.writeUInt32LE(0x02014b50);c.writeUInt16LE(20,4);header.copy(c,6,4,30);c.writeUInt32LE(offset,42);central.push(c,name);offset+=30+name.length+data.length
 }
 const directory=Buffer.concat(central),end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50);end.writeUInt16LE(items.length,8);end.writeUInt16LE(items.length,10);end.writeUInt32LE(directory.length,12);end.writeUInt32LE(offset,16)
 return Buffer.concat([...chunks,directory,end])
}
