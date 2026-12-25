// Run node scripts/evaluate.mjs from the project root with Node 24.
// Expectations use the supplied unquoted CSV, independent of the engine's parser and scoring.
import fs from 'node:fs'
import console from 'node:console'
import {resolve} from 'node:path'
import {createDirectory} from '../src/search/index.ts'
const csv = fs.readFileSync('companies.csv','utf8')
if(csv.includes('"')) throw Error('This oracle expects the original unquoted fixture')
const source = csv.trimEnd().split(/\r?\n/).slice(1).map(line=>{
  const [company_number,name,old_name,state,incorporated,status,capital] = line.split(',')
  return { company_number,name,old_name:old_name||null,state,incorporated,status,paid_up_capital_inr:Number(capital) }
})
const {search} = createDirectory(source)
const records=source.flatMap(row=>[row.name,row.old_name].filter(Boolean).map(name=>({name,row})))
const families = new Set(records.map(r=>r.name))
const stem=s=>s.split(' ').slice(0,2).join(' ')
const firstTwo = new Set([...families].map(stem))
const id=r=>r.company_number
let seed=52728
function rand(n) {
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  return Math.floor(seed/4294967296*n)
}
const report={},misses=[],extras=[],variants=new Set()
function check(type,q,owners,allowed=owners) {
  const result=search(q)
  const hits=result.matches.map(m=>id(m.company))
  const target=new Set(owners.map(id))
  const ranks=hits.flatMap((k,i)=>target.has(k)?[i+1]:[])
  const allowedIds=new Set(allowed.map(id))
  const outside=hits.filter(k=>!allowedIds.has(k))
  const s=report[type]??={n:0,any:0,first:0,top3:0,all:0,multiple:0,allMultiple:0,extraQueries:0,extraHits:0,unrelated:0}
  s.n++
  if(ranks.length)s.any++
  if(ranks[0]===1)s.first++
  if(ranks[0]<=3)s.top3++
  if(target.size>1)s.multiple++
  if(ranks.length===target.size){s.all++;if(target.size>1)s.allMultiple++}
  else misses.push({type,q,wanted:[...target],hits})
  if(outside.length){
    s.extraQueries++
    s.extraHits+=outside.length
    const unrelated=result.matches.filter(m=>outside.includes(id(m.company)) &&
      !owners.some(r=>[r.name,r.old_name].filter(Boolean).some(n=>stem(n)===stem(m.value))))
    s.unrelated+=unrelated.length
    if(extras.length<10||unrelated.length)extras.push({type,q,outside,unrelated:unrelated.map(m=>m.value)})
  }
}
for(const name of families){
  const owners=records.filter(r=>r.name===name).map(r=>r.row)
  const category=source.some(r=>r.name===name)?'current':'former-only'
  for (const idx of [0,1]){
    const tokens=name.split(' ')
    const w=tokens[idx]
    const variant=(op,word)=>{
      const q=tokens.map((t,i)=>i===idx?word:t).join(' ')
      variants.add(q)
      check(category+' '+op,q,owners)
      const former=owners.filter(row=>row.old_name===name)
      if(former.length)check('historical subset',q,former,owners)
    }
    const k=rand(w.length),letters='abcdefghijklmnopqrstuvwxyz'.replace(w[k].toLowerCase(),'')
    variant('substitute',w.slice(0,k)+letters[rand(letters.length)]+w.slice(k+1))
    const j=rand(w.length+1)
    variant('insert',w.slice(0,j)+String.fromCharCode(97+rand(26))+w.slice(j))
    const d=rand(w.length)
    variant('delete',w.slice(0,d)+w.slice(d+1))
    const swaps=[...w].map((_,i)=>i).filter(i=>i+1<w.length&&w[i].toLowerCase()!==w[i+1].toLowerCase())
    const t=swaps[rand(swaps.length)]
    variant('swap',w.slice(0,t)+w[t+1]+w[t]+w.slice(t+2))
  }
  check('format',name.replace(/Private Limited|Pvt Ltd/,'PvT. LtD.').replace('Limited','Ltd.').replace(/\(?India\)?/,'(INDIA)').replaceAll(' ','   '),owners)
}
for(const base of firstTwo){
  const [a,b]=base.split(' ')
  const owners=records.filter(r=>stem(r.name)===base).map(r=>r.row)
  check('reordered',b+' '+a,owners)
  const x=a.slice(0,4),y=b.slice(0,3)
  const candidates=records.filter(r=>{const [i,j]=r.name.split(' ');return i.startsWith(x)&&j.startsWith(y)}).map(r=>r.row)
  check('partial',x+' '+y,candidates)
}
for(const row of source){
  const k=rand(21),v=id(row),letter=/\d/.test(v[k])?String((Number(v[k])+1+rand(9))%10):String.fromCharCode(65+(v.charCodeAt(k)-65+1+rand(25))%26)
  check('incorrect CIN',v.slice(0,k)+letter+v.slice(k+1),[row])
}
for(const prefix of new Set(source.map(r=>id(r).slice(0,4)))){
  const group=source.filter(r=>id(r).startsWith(prefix))
  if(group.length>1)check('ambiguous prefix',prefix,group)
}
for(const [text,original] of [
 ['Vasundhara Chemicals','Vasundhra Chemicals'],['Evrline Foods','Everline Foods'],
 ['Manthan Logistiks','Manthan Logistics'],['Manthan Logistcs','Manthan Logistics'],
 ['Bluepaek Infra','Bluepeak Infra'],['Blue Peak Infra','Bluepeak Infra'],
 ['Manthan Logistic','Manthan Logistics'],['Manthan Logistix','Manthan Logistics'],
 ['Indrayani Health Care','Indrayani Healthcare'],['Indrayani Helthcare','Indrayani Healthcare'],
 ['Arohan Agro','Aarohan Agro'],['Quilon Agro','Quillon Agro'],
 ['Ever Line Foods','Everline Foods'],['Indrayani Health','Indrayani Healthcare']
]){
  const target=records.filter(r=>stem(r.name)===original)
  if(!target.length) throw Error(original)
  check('manual',text,target.map(r=>r.row))
}
const negatives=['zzzzzzzz','Manthan Packaging','100001','10013','801','U80','Bluepeak Shipping','Manthan Atlantis','Everline Quillon','Orchidale Manthan','Foods Logistics','U26441RJ1988PLC100189','999999','XYZ999','qzxv foods','Everline Foods 83']
const falsePositives=negatives.map(q=>[q,search(q).matches.map(m=>id(m.company))]).filter(([,h])=>h.length)
console.table(report)
console.log({uniqueEdits:variants.size, negatives:negatives.length,falsePositives,misses:misses.length})
console.log(misses.slice(0,10).map(m=>m.q),extras.slice(0,2))
fs.writeFileSync(resolve(import.meta.dirname,'evaluation.json'),JSON.stringify({report,uniqueEdits:variants.size,negatives,falsePositives,misses,extras},null,2))
