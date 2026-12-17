import test from 'node:test'
import assert from 'node:assert/strict'
import {act,adultAt,adultInfo,age,choose,event,fresh,freshAdult,blocked,restPreview,scheduleLabel,setProject,valid,wrap,ref} from '../life.js'
import {dayPlans} from '../day-plans.js'
import {postcards} from '../walks.js'
import {quests} from '../town.js'

test('休息预览与跨日恢复一致，提前一天不会被扣分',()=>{
 for (const s of [fresh(),freshAdult()]){
  if(s.pending)choose(s,0)
  s.joy=96;s.energy=40;s.cash=200
  assert(!act(s,ref('play',0,s.day)).err)
  const before={...s},p=restPreview(s),r=s.life?.rhythm
  assert.equal(p.free,2)
  assert.equal(p.joy,100-before.joy)
  assert(wrap(s))
  assert.equal(s.energy,p.energy)
  assert.equal(s.joy,before.joy+p.joy)
  assert.equal(s.cash,before.cash+p.pocket)
  if(s.life)assert.equal(s.life.rhythm,r+p.rhythm)
  assert(valid(s))
 }
})

test('计划板只提供实际可达的下一步，不修改存档，不催满日程',()=>{
 const s=fresh(),before=JSON.stringify(s)
 assert.equal(dayPlans(s,postcards.slice(0,2)).at(-1).kind,'photo')
 assert.equal(JSON.stringify(s),before)
 s.town=quests.map(q=>q.id===0?q.needs.length+1:0)
 s.today=[{kind:'play',id:0},{kind:'play',id:1},{kind:'course',id:0}]
 assert.match(dayPlans(s)[0].command,/plan-resident/)
 assert.equal(dayPlans(s).at(-1).command,'go park')
 s.pending='d1'
 assert.deepEqual(dayPlans(s,postcards),[])
})

test('25岁可以留白，之后自由改选且保留进度和当日手记',()=>{
 const s=freshAdult()
 assert.equal(setProject(s,2),false)
 s.day=56;s.pending='a56';s.cash=600
 assert.equal(age(s),25)
 assert.equal(setProject(s,2),false)
 assert(event(s).choices.some(c=>c.label.includes('留白')))
 choose(s,2)
 assert.equal(s.life.project,0)
 assert.equal(setProject(s,3),false)
 assert(setProject(s,1))
 assert(!act(s,ref('play',0,s.day)).err)
 const stage=adultInfo(s).project.chapter
 assert.equal(stage.stage,0)
 assert(!act(s,ref('adult',2,s.day)).err)
 assert.equal(scheduleLabel(s,1),stage.name)
 assert(!s.log[0].body.includes('整理项目样稿'))
 assert.equal(s.life.progress[1],3)
 assert.equal(adultAt(3,s.life),'park')
 assert.match(blocked(s,ref('adult',2,s.day)),/项目下一步/)
 assert(setProject(s,2))
 assert.notEqual(adultInfo(s).project.chapter.name,stage.name)
 assert.equal(scheduleLabel(s,1),stage.name)
 assert.equal(s.life.progress[1],3)
 assert(setProject(s,0))
 assert(setProject(s,1))
 assert.equal(adultInfo(s).project.chapter.stage,1)
 assert(valid(JSON.parse(JSON.stringify(s))))
 assert(wrap(s));assert.equal(s.projectsToday,undefined)
})

test('旧存档的项目进度直接映射到章，不自动补发故事或增加资源',()=>{
 for(const [progress,next] of [[0,2],[2,2],[3,3],[6,3],[7,14],[11,14],[12,undefined]]){
  const s=freshAdult()
  s.day=60;s.pending=null;s.life.project=2;s.life.progress[2]=progress
  const old=JSON.stringify(s)
  assert.equal(adultInfo(s).project.chapter.id,next)
  assert.equal(adultInfo(s).project.complete,progress===12)
  assert.equal(JSON.stringify(s),old)
 }
})

test('没经历试用的项目，不会收到假定开放日已发生的剧情',()=>{
 const s=freshAdult()
 s.day=63;s.pending='a63'
 assert.match(event(s).title,/明信片/)
 s.life.project=1;s.life.progress[1]=2
 assert.match(event(s).title,/邀请/)
 s.life.progress[1]=7
 assert.match(event(s).title,/第一批/)
 s.life.progress[1]=12
 assert(!event(s).choices[0].hint.includes('进度 +'))
})

test('已完成项目留下可重访场景，不会因改选或退休消失',async()=>{
 const {projectFootprint}=await import('../adulthood.js')
 const s=freshAdult()
 assert.equal(projectFootprint(s.life,'market'),null)
 s.life.progress=[0,12,11,12];s.life.project=2
 assert.match(projectFootprint(s.life,'market').detail,/借阅卡/)
 assert.equal(projectFootprint(s.life,'home'),null)
 assert.match(projectFootprint(s.life,'museum').voice,/学徒/)
 s.life.project=0;s.life.retired=true
 assert.match(projectFootprint(s.life,'market').title,/借阅木牌/)
})
