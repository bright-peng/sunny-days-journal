import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,freshAdult,age,valid,wrap,onward,event,choose,act,blocked,companionInfo,companionActs,companionAt,talkCompanion} from '../life.js'
import {companions,bondActs,companionChapters} from '../companions.js'
import {places} from '../town.js'
const save=s=>{const x=JSON.parse(JSON.stringify(s));assert(valid(x));return x}
function stepDay(s){
 if(s.pending)assert(choose(s,0))
 if(s.ending)onward(s)
 else wrap(s)
 if(s.ending)onward(s)
 if(s.pending)assert(choose(s,0))
}
const wrongPlace=k=>Object.keys(places).find(p=>p!==k)
test('旧存档没有同行连载字段也可以在任意年龄继续',()=>{
 for(const raw of [fresh(),freshAdult()]){
   let s=save(raw)
   delete s.connections
   if(s.pending)assert(choose(s,0))
   assert(valid(s))
   assert.deepEqual(companionActs(s),[])
   assert.equal(companionInfo(s,0).status,'new')
   assert.equal(companionInfo(s,0).step,0)
   assert.equal(s.connections,undefined)
   assert.match(blocked(s,bondActs[0]),/先到镇民/)
 }
})
for(const p of companions){
 for(const plan of [0,1])test(p.name+' 的六章连载可从童年走到成年，选择 '+(plan+1)+' 有独立纪念品',()=>{
   let s=fresh()
   const tokens=[]
   for(let chapter=0;chapter<6;chapter++){
     let wait=0
     while(companionInfo(s,p.id).status==='wait'&&wait++<100)stepDay(s)
     assert(wait<100)
     const v=companionInfo(s,p.id)
     assert.equal(v.status,'new')
     assert.equal(v.step,chapter)
     assert(!talkCompanion(s,p.id,wrongPlace(p.place)))
     assert(talkCompanion(s,p.id,p.place))
     s=save(s)
     const intro=event(s)
     assert.equal(intro.companion,p.id)
     assert.equal(intro.delivery,false)
     if(tokens.length)assert(intro.body.includes(tokens.at(-1)))
     assert(choose(s,plan).reply)
     const work=companionInfo(s,p.id)
     assert.equal(work.status,'activity')
     assert.equal(work.action.id,p.id*6+chapter)
     assert.equal(companionAt(work.action.id),work.target)
     assert.deepEqual(companionActs(s,work.target),[work.action])
     assert(!talkCompanion(s,p.id,p.place))
     const played=act(s,work.action)
     assert.equal(played.err,undefined)
     assert(played.progress.some(t=>t.includes(p.name)))
     assert(blocked(s,work.action))
     assert.equal(s.today.length,1)
     s=save(s)
     const ready=companionInfo(s,p.id)
     assert.equal(ready.status,'delivery')
     assert(!talkCompanion(s,p.id,wrongPlace(p.place)))
     assert(talkCompanion(s,p.id,p.place))
     s=save(s)
     const deliver=event(s)
     assert.equal(deliver.delivery,true)
     assert(deliver.body.includes(intro.choices[plan].label))
     const old=s.cash
     const token=deliver.choices[plan].keepsake
     tokens.push(token)
     assert(choose(s,plan).desc.includes(token))
     assert.equal(s.cash-old,18+chapter*4)
     assert.equal(s.today.length,1)
     assert(!talkCompanion(s,p.id,p.place))
     s=save(s)
     const next=companionInfo(s,p.id)
     assert.equal(next.memento,token)
     assert(next.summary.includes(token))
     assert.deepEqual(next.mementos,tokens)
     assert.equal(next.status,chapter===5?'done':'wait')
   }
   assert.equal(age(s),32)
   assert.equal(new Set(tokens).size,6)
   assert.equal(companionInfo(s,p.id).total,6)
   assert.equal(companionInfo(s,p.id).affinity,18)
 })
}
test('三位镇民的未完成约定可同时保留，取回成果不额外消耗时段',()=>{
 const s=fresh()
 for(const p of companions){assert(talkCompanion(s,p.id,p.place));assert(choose(s,0))}
 assert.equal(companionActs(s).length,3)
 const [a,b,c]=companionActs(s)
 for(const x of [a,b,c])assert(!act(s,x).err)
 for(const p of companions){assert(talkCompanion(s,p.id,p.place));assert(choose(s,1))}
 assert.equal(s.today.length,3)
 assert.deepEqual(s.friends,[0,0,0],'新故事不会跳过原友情事件')
 assert(save(s))
 assert.equal(companionChapters,18)
})
test('聊到一半关页可以恢复，不完整或伪造的同行字段不被导入',()=>{
 const s=fresh()
 assert(talkCompanion(s,0,'stadium'))
 const restored=save(s)
 assert.equal(event(restored).title,event(s).title)
 restored.connections[0].plans=[2]
 assert(!valid(restored))
 s.pending='c0d'
 assert(!valid(s))
})
