import test from 'node:test'
import assert from 'node:assert/strict'
import {
 fresh,freshAdult,age,endLabel,advanceAge,date,dayLabel,act,allowance,blocked,choose,wrap,onward,valid,
 event,migrate,epilogue,careerRecord,adultInfo,adultActs,adultAt,adultPreview,ref,isFinal
} from '../life.js'
import {ages,adultDays,lastDay,adultStoryCount,laterActions,finales} from '../adulthood.js'
import {careers} from '../catalog.js'

test('成年翻页预告与实际年龄一致，满日也可预见跨龄',()=>{
 for(const n of [26,38,62]){
  const s=freshAdult('晴',2)
  s.day=52+ages.indexOf(n)*2+1
  s.pending=null
  const label=endLabel(s)
  s.today=Array(3).fill({kind:'play',id:0})
  assert.equal(endLabel(s),label)
  assert(wrap(s))
  assert.equal(label,'翻到 '+age(s)+' 岁')
 }
})
const assertSave=s=>assert(valid(JSON.parse(JSON.stringify(s))))
const flip=(s,i=0)=>{if(s.pending){assert(event(s));const c=choose(s,i);assert(c?.reply)}}
const until=(s,d,route={})=>{
 while(s.day<d){
   flip(s,route[s.day]??0)
   assert(wrap(s))
   assertSave(s)
 }
}
const stage=(id=2)=>{
 const s=freshAdult('小晴',id)
 assertSave(s);return s
}
test('正常成长保留 52 天青年篇和 22 岁结算，可携档进入成年',()=>{
 const s=fresh()
 until(s,51);flip(s)
 assert.equal(age(s),22)
 assert(isFinal(s))
 assert(wrap(s));assertSave(s)
 const id=s.ending.id
 assert(onward(s));assertSave(s)
 assert.equal(age(s),23)
 assert.equal(careerRecord(s).id,id)
 assert.equal(s.pending,'a52')
 assert(!s.free)
})
test('旧的自由篇手记迁移保留钱、衣服、能力、时段、友情、行动记录和原来的日期',()=>{
 const s=fresh()
 Object.assign(s,{day:71,free:true,cash:419,wear:1,owned:[0,1],pending:'f00',today:[{kind:'play',id:1}],town:[3,0,0,0,0,0,0,0]})
 s.log=[{day:54,title:'晚灯',body:'散步'}]
 s.friends[0]=1
 assertSave(s)
 assert.equal(migrate(s),s)
 assertSave(s)
 assert.equal(age(s),23)
 assert(!s.free)
 assert.equal(s.cash,419)
 assert.deepEqual(s.owned,[0,1])
 assert.deepEqual(s.today,[{kind:'play',id:1}])
 assert.deepEqual(s.town,[3,0,0,0,0,0,0,0])
 assert.equal(s.pending,'f00')
 assert.equal(date(s.log[1]),'23 岁 · 秋天（原自由篇）')
 flip(s)
 assert.equal(migrate(s),s)
 assertSave(s)
})
test('23 岁独立开档只满足志愿，不会强制职业、关系或住所购置',()=>{
 for(const job of careers){
   const s=stage(job.id);flip(s)
   assert.equal(age(s),23)
   assert.equal(s.job,null)
   assert.equal(s.life.relation,0)
   assert.equal(s.life.home,0)
   assert.equal(blocked(s,job),'')
   const s1=act(s,job)
   assert(!s1.err)
   assert.equal(s.job,job.id)
   assertSave(s)
 }
})
test('34 幕覆盖 17 个代表年龄，成年 22 条剧情均能在存档中正常推进',()=>{
 const s=stage()
 const seen=new Set(),visited=new Set()
 for(let i=0;i<adultDays;i++){
   assert.equal(s.day,52+i)
   visited.add(age(s))
   if(s.pending)seen.add(s.pending)
   flip(s)
   assert.equal(dayLabel(s),'成年篇 '+(i+1)+' / '+adultDays+' 幕')
   assert(wrap(s));assertSave(s)
 }
 assert.deepEqual([...visited],ages)
 assert.equal(seen.size,adultStoryCount)
 assert.equal(age(s),65)
 assert.equal(advanceAge(s),66)
 assert.equal(s.day,lastDay)
 assert(s.ending.id>=14)
 assert(onward(s))
 assert(s.free)
 assert.equal(age(s),66)
 assert.equal(s.pending,null)
 assertSave(s)
})
test('成年住所改善、陪伴与节奏影响下一段体力，消耗时段及零钱',()=>{
 const s=stage()
 flip(s)
 const c=s.cash
 const a=ref('adult',1,s.day)
 assert.equal(adultAt(a.id),'home')
 assert.match(adultPreview(s,a),/改善/)
 assert(!act(s,a).err)
 assert.equal(s.cash,c-90)
 assert.equal(adultInfo(s).home.level,1)
 assert(!act(s,ref('adult',6,s.day)).err)
 assert(!act(s,ref('adult',7,s.day)).err)
 assert.equal(s.today.length,3)
 assert.match(blocked(s,a),/排满/)
 assert(wrap(s));assertSave(s)
 assert(s.energy>=90)
})
test('转行积累降低不同岗位门槛，正式退休不影响社区工作或继续探索',()=>{
 const s=stage(2),a=careers[8]
 until(s,64)
 flip(s)
 s.ability[a.p]=a.a-8
 s.ability[a.q]=a.b-8
 assert(blocked(s,a))
 assert(!act(s,ref('adult',8,s.day)).err)
 assert.equal(blocked(s,a),'')
 assert(!act(s,a).err)
 until(s,80);flip(s)
 assert(s.life.retired)
 assert.equal(allowance(s),65)
 assert.match(blocked(s,a),/退出|退休/)
 assert(!act(s,ref('adult',12,s.day)).err)
 const cash=s.cash
 wrap(s);assert.equal(s.cash,cash+65)
 assertSave(s)
})
for(const [project,id] of [[1,14],[2,15],[3,16]]){
 test('长期项目可以从选择、制作、开放日和带教走到结局 '+id,()=>{
   const s=stage()
   until(s,project===3?66:56)
   flip(s,project===2?1:0)
   assert.equal(s.life.project,project)
   for(const [i,next] of [2,3,14].entries()){
     const chapter=adultInfo(s).project.chapter
     assert.equal(chapter.id,next)
     const v=act(s,ref('adult',next,s.day))
     assert.equal(v.err,undefined)
     assert.equal(v.name,chapter.name)
     assert(v.progress.includes(chapter.memory))
     assert.match(blocked(s,ref('adult',next,s.day)),/项目下一步|项目已完成|排满/)
     assertSave(s)
     if(i===1){wrap(s);flip(s)}
   }
   assert(adultInfo(s).project.complete)
   until(s,lastDay,project===3?{}:{66:1})
   flip(s)
   assert(wrap(s))
   assert.equal(s.ending.id,id)
   assertSave(s)
 })
}
test('无完整项目的两条退休结局互相独立，不强制职业或伴侣',()=>{
 const s=stage();until(s,lastDay)
 flip(s)
 s.life.progress=[0,0,0,0]
 assert.equal(epilogue(s).id,17)
 s.life.care=0;s.life.level=0
 assert.equal(epilogue(s).id,18)
 assert.equal(finales.length,5)
 assert(adultActs(s).some(a=>a.id===12))
})

test('暂停或切换已完成的项目后，退休回顾保留它，旧结局编号仍有效',()=>{
 const s=stage();until(s,lastDay);flip(s)
 s.life.progress=[0,12,12,0];s.life.project=0
 assert(wrap(s))
 assert.equal(s.ending.id,17)
 assert.match(s.ending.after,/河边共读站的借阅木牌/)
 assert.match(s.ending.after,/工作室/)
 const saved=JSON.parse(JSON.stringify(s))
 saved.ending.after=''
 assertSave(saved)
 assert.match(epilogue(saved).after,/河边共读站的借阅木牌/)
 const opened={...s,ending:null}
 opened.life={...s.life,project:2}
 assert.equal(epilogue(opened).id,15)
 assert.match(epilogue(opened).after,/河边共读站/)
 assert.doesNotMatch(epilogue(opened).after,/你办过的工作室/)
})
