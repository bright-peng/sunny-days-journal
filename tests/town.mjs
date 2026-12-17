import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,valid,acceptQuest,deliverQuest,questState,questStep,act,wrap,ref,choose} from '../life.js'
import {places,quests,townActions,actionAt} from '../town.js'

test('原始同版存档无需修改即可加载，尚未接任务',()=>{
 const s=fresh()
 assert(!('town' in s))
 assert(valid(s))
 assert.equal(questState(s,quests[0]),'new')
 assert(!acceptQuest(s,quests[4],'museum'))
 assert(!acceptQuest(s,quests[0],'park'))
 assert(!deliverQuest(s,quests[0],'museum'))
 assert(!('town' in s))
})
for (const q of quests) test(`可以在镇上完成并交付「${q.title}」`,()=>{
 let s=fresh()
 s.day=(q.age-10)*4
 assert(acceptQuest(s,q,q.from))
 assert(!acceptQuest(s,q,q.from))
 assert.equal(s.today.length,0)
 assert.equal(questState(s,q),'working')
 for (let i=0;i<q.needs.length;i++){
   const [kind,id]=q.needs[i]
   assert(places[actionAt(kind,id)])
   const a=ref(kind,id,s.day)
   assert.equal(questStep(s,q),i+1)
   assert(act(s,a).progress.length)
   if(s.pending) choose(s,0)
   assert(valid(s))
 }
 assert.equal(s.today.length,q.needs.length)
 s=JSON.parse(JSON.stringify(s))
 assert(valid(s))
 assert(!deliverQuest(s,q,Object.keys(places).find(k=>k!==q.to)))
 assert.equal(questState(s,q),'ready')
 const cash=s.cash
 const receipt=deliverQuest(s,q,q.to)
 assert(receipt)
 assert(!deliverQuest(s,q,q.to))
 assert.equal(s.cash-cash,q.reward[0])
 assert.equal(questState(s,q),'done')
 assert(valid(s))
})
test('委托不会随翻页丢失，接单前的活动不追溯',()=>{
 const s=fresh(),q=quests[0],a=townActions[0]
 act(s,a)
 assert(acceptQuest(s,q,'school'))
 assert.equal(questStep(s,q),1)
 wrap(s);if(s.pending)choose(s,0)
 assert.equal(questStep(s,q),1)
 assert(valid(s))
})
