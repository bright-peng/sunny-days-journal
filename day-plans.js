import {adultInfo,age,blocked,companionInfo,lesson,questState,questStep,ref,bounceExhibit} from './life.js?v=bounce-exhibit'
import {places,quests} from './town.js?v=town2'
import {careers,courses,friends} from './catalog.js?v=makeupbook'

const offer=(title,body,command,kind='')=>({title,body,command,kind})
export function dayPlans(s,photos=[]){
 if(!s||s.pending||s.ending)return []
 const hasTime=s.today.length<3
 const readyAction=a=>a&&!blocked(s,a)&&!s.today.some(t=>t.id===a.id&&t.kind===a.kind)
 const action=(a,body,kind)=>offer(lesson(s,a),body,'plan-action '+a.kind+' '+a.id,kind)
 const canUse=(kind,id)=>{const a=ref(kind,id,s.day);return readyAction(a)?a:null}
 const project=adultInfo(s)?.project.chapter
 const local=friends.map((_,i)=>companionInfo(s,i)).filter(Boolean)
 const ready=quests.find(q=>questState(s,q)==='ready')
 const delivery=local.find(c=>c.status==='delivery')
 const working=quests.find(q=>{if(questState(s,q)!=='working')return false;const [k,i]=q.needs[questStep(s,q)-1];return canUse(k,i)})
 const waiting=local.find(c=>c.status==='activity'&&readyAction(c.action))??local.find(c=>c.status==='new')
 const fresh=quests.filter(q=>questState(s,q)==='new')
 const freshQuest=fresh.find(q=>q.age===age(s))??fresh[0]
 const activeProject=project&&!project.complete&&canUse('adult',project.id)
 let lead=null
 if(ready)lead=offer('把「'+ready.item+'」交回去','去'+places[ready.to].name+'，交付不占时段。','plan-resident '+ready.to,'quest')
 else if(delivery)lead=offer(delivery.name+'在等你回来','可以把这次同行的成果带给她，不占时段。','plan-buddy '+delivery.id,'friend')
 else if(working){
   const [kind,id]=working.needs[questStep(s,working)-1]
   lead=action(ref(kind,id,s.day),'接着做「'+working.title+'」的下一步。','quest')
 }else if(bounceExhibit(s)?.suggest)lead=offer('科技馆给你留了个位置','周馆长把你交来的记录摆上了展台。路过的话，可以去看看。','bounce-visit','exhibit')
 else if(activeProject)lead=action(activeProject,'给「'+adultInfo(s).project.name+'」往前挪一步。','project')
 else if(waiting)lead=offer(waiting.name+'有件事想和你做',waiting.status==='activity'?'你们已经商量过做法，可以接着去。':'先见一面，不急着安排今天。','plan-buddy '+waiting.id,'friend')
 else if(!project&&s.life&&age(s)>=25&&s.day%2===0)lead=offer('看看个人项目','可以先选一个方向，也可以暂时不选。','project-menu','project')
 else if(freshQuest&&hasTime)lead=offer(freshQuest.title,'去'+places[freshQuest.from].name+'听听镇民在找什么。','task '+freshQuest.id,'quest')
 else if(age(s)>=18&&!s.life?.retired&&s.job===null&&hasTime)lead=offer('看看现在的志愿','先看岗位条件，不等于现在就入职。','detail career '+careers[s.dream].id,'work')
 else if(hasTime&&!s.life){
   const a=courses.find(a=>a.id===(s.day+s.today.length)%courses.length&&readyAction(a))
   if(a)lead=action(a,'想学一点新东西的话，可以去上一门课。','study')
 }
 const calendar=photos.length?photos[(s.day+s.today.length)%photos.length]:null
 const rest=s.energy<38&&canUse('play',0),pause=s.joy<38&&canUse('play',1)
 let quiet=null
 if(rest)quiet=action(rest,'留一个时段恢复体力，再决定要不要出门。','rest')
 else if(pause)quiet=action(pause,'今天可以先做一件让自己开心的小事。','rest')
 else if(calendar)quiet=offer('顺手留一张相片','去'+places[calendar.place].name+'走走，不花体力，也不占时段。','plan-photo '+calendar.id,'photo')
 else if(hasTime&&!s.life?.retired&&readyAction(ref('play',4,s.day)))quiet=action(ref('play',4,s.day),'和学习、工作没关系，只是出去透口气。','rest')
 else quiet=offer('给今天留点空白',hasTime?'剩下的时段可以休息，不扣进度。':'今天已经排满，想逛逛也不用花时段。',hasTime?'end':'go park','rest')
 return [lead,quiet].filter(Boolean)
}
