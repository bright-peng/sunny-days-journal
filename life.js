import {courses,shifts,careers,outings,outfits,faces,accessories,hairstyles,hairColors,makeups,stats,friends,slots,seasons,levels,ranks} from './catalog.js?v=makeupbook'
import {story,dayKey} from './story.js?v=town2'
import {quests,places,townActions} from './town.js?v=town2'
import {adultAge,adultSeason,adultKey,adultEvent,lastDay,adultDays,initialAdult,laterActions,adultAt,homes,paths,goals,bonds,finales,projectChapter,isProjectStep,adultAction} from './adulthood.js?v=lifejournal'
import {companions,bondActs,bondInfo,companionAt,companionState,bondEvent,makeConnections,validConnections} from './companions.js?v=story-rich'
export {adultAt,companionAt}

export const total=52
const zeros=n=>Array(n).fill(0)
const clamp=(x,max=100)=>Math.max(0,Math.min(x,max))
export const age=s=>s.day<total?10+Math.floor(s.day/4):adultAge(s.day)
export const date=s=>s.legacyDay!==undefined?(10+Math.floor(s.legacyDay/4))+' 岁 · '+seasons[s.legacyDay%4]+'天（原自由篇）':age(s)+' 岁 · '+seasons[s.day<total?s.day%4:adultSeason(s.day)]+'天'
export const isAdult=s=>!!s&&s.day>=total
export const adultPhase=s=>age(s)<30?'独立起步':age(s)<42?'安居与尝试':age(s)<54?'中年转向':age(s)<60?'准备交班':'下一段人生'
export const phase=s=>isAdult(s)?adultPhase(s):age(s)<13?'小学时光':age(s)<16?'初中时光':age(s)<18?'高中时光':'青年时光'
export const advanceAge=s=>age({day:s.day+1})
export const dayLabel=s=>s.free?'退休后 · 自由篇':isAdult(s)?'成年篇 '+(s.day-total+1)+' / '+adultDays+' 幕':'第 '+(s.day+1)+' / '+total+' 天'
export const event=s=>s.pending?.startsWith('c')?bondEvent(s):s.pending?.startsWith('a')?adultEvent(s):story(s)
const seasonDay=day=>day<total?day:adultSeason(day)

export const lesson=(s,x)=>x.kind==='adult'?adultAction(s.life,x).name:x.kind!=='course'?x.name:age(s)<13?x.name:age(s)<18?x.mid:x.late
export const scheduleLabel=(s,i)=>s.projectsToday?.[i]||lesson(s,ref(s.today[i].kind,s.today[i].id,s.day))
export const grade=n=>levels.filter(x=>n>=x).length-1
export const outfit=s=>outfits[s.wear]
export const ref=(kind,id,day)=>({course:courses,career:careers,shift:shifts,play:outings(seasonDay(day)),town:townActions,adult:laterActions,bond:bondActs})[kind]?.[id]
export const goalText=(s,a)=>{
 const assist=s.life&&a.kind==='career'?Math.min(s.life.redirect,5)*4:0
 return [[a.p,a.a],[a.q,a.b]].map(([i,base])=>{const n=base-assist;return {i,n,now:s.ability[i],label:stats[i]+' '+s.ability[i]+'/'+n}})
}
export const ready=(s,a)=>a.age<=age(s)&&goalText(s,a).every(x=>x.now>=x.n)
export function fresh(name='小晴',dream=2){
 return {v:1,name:name.trim().slice(0,12)||'小晴',dream,day:0,energy:100,joy:78,cash:100,ability:Array(6).fill(8),wear:0,owned:[0],lessons:zeros(8),part:zeros(8),work:zeros(10),friends:zeros(3),bonds:['','',''],today:[],log:[],pending:null,ending:null,free:false,job:null,skill:0}
}
export function freshAdult(name,dream){
 const s=fresh(name,dream),job=careers[s.dream]
 s.day=total
 s.cash=240
 s.energy=96
 s.ability=Array(6).fill(24)
 s.ability[job.p]=job.a
 s.ability[job.q]=job.b
 s.life=initialAdult()
 s.pending=adultKey(s.day)
 note(s,'成年篇 · 从二十三岁开始','你住在河边租屋，有一笔起步钱。志愿岗位的基本条件已达成，但你还没有选择工作，也没有替将来的关系预先作答。')
 return s
}
export const careerRecord=s=>s.life?.youth||null
export function adultInfo(s){
 if(!isAdult(s)||!s.life)return null
 const l=s.life,total=goals[l.project],progress=l.progress[l.project]
 return {phase:adultPhase(s),home:{name:homes[l.home],level:l.level},project:{name:paths[l.project],progress,total,complete:total>0&&progress>=total,chapter:projectChapter(l)},relationship:{name:bonds[l.relation],care:l.care},rhythm:l.rhythm,retired:l.retired,youth:careerRecord(s),redirect:l.redirect}
}
export function setProject(s,id){
 if(![0,1,2,3].includes(id)||!s?.life||age(s)<(id===3?35:25)||s.pending||s.ending)return false
 if(s.life.project===id)return false
 s.life.project=id
 note(s,id?'继续写 · '+paths[id]:'把个人项目放一放','已经做过的事都还在手记里，随时可以回来。')
 return true
}
export function adultActs(s){
 const next=projectChapter(s.life)
 return s.life&&isAdult(s)?laterActions.filter(a=>age(s)>=a.age&&(!isProjectStep(a)||a.id===next?.id)).map(a=>adultAction(s.life,a)):[]
}
const projectPoints=(l,a)=>{
 if(!l.project)return 0
 if(isProjectStep(a)){const next=projectChapter(l);return next?.id===a.id?next.points:0}
 if(a.mentor)return l.project===3?4:0
 if(a.archive)return l.project===1||l.project===3?4:2
 return a.progress||0
}
const bounded=(n,min,max)=>Math.max(min,Math.min(n,max))
function impacts(s,props){
 const l=s.life,oldLevel=l.level,oldCare=l.care,oldRhythm=l.rhythm,oldProject=l.project,oldRelation=l.relation,oldHome=l.home,oldRedirect=l.redirect
 if(props.home!=null)l.home=props.home
 if(props.project!=null)l.project=props.project
 if(props.relation!=null)l.relation=props.relation
 if(props.retired!=null)l.retired=props.retired
 l.level=bounded(l.level+(props.level??0),0,3)
 l.care=clamp(l.care+(props.care??0))
 l.rhythm=clamp(l.rhythm+(props.rhythm??0))
 l.redirect=clamp(l.redirect+(props.redirect??0),5)
 const oldProgress=l.progress[l.project]
 if(l.project)l.progress[l.project]=clamp(oldProgress+(props.progress??0),goals[l.project])
 return [
   oldHome!==l.home?'居所 · '+homes[l.home]:'',
   oldProject!==l.project?'项目 · '+paths[l.project]:'',
   oldRelation!==l.relation?'关系 · '+bonds[l.relation]:'',
   diff(l.level-oldLevel,'居所改善'),diff(l.care-oldCare,'陪伴'),diff(l.rhythm-oldRhythm,'生活节奏'),
   diff(l.redirect-oldRedirect,'转行积累'),diff(l.progress[l.project]-oldProgress,'项目进度')
 ].filter(Boolean)
}
const extras=(s,a)=>{
 const l=s.life
 if(!l)return []
 return [a.improve&&l.level<3?'居所改善 +1':null,a.care&&l.care<100?'陪伴 +'+Math.min(a.care,100-l.care):null,
 a.rhythm&&l.rhythm<100?'生活节奏 +'+Math.min(a.rhythm,100-l.rhythm):null,
 a.redirect&&l.redirect<5?'转行积累 +1':null,
 projectPoints(l,a)>0&&l.progress[l.project]<goals[l.project]?'项目进度 +'+Math.min(projectPoints(l,a),goals[l.project]-l.progress[l.project]):null
 ].filter(Boolean)
}
export const adultPreview=(s,a)=>a?.kind==='adult'?extras(s,adultAction(s.life,a)).join(' · '):''
export function benefits(s,a){
 if(a.kind==='bond')return {cost:a.c,joy:a.joy,money:0,gains:[[a.p,3]],extras:['完成同行，可回去交付']}
 if(a.kind==='adult'){a=adultAction(s.life,a);return {cost:a.c,joy:a.joy,money:a.money,gains:[[a.p,a.n]],extras:extras(s,a)}}
 const perk=outfit(s).perk, school=a.kind==='course',play=a.kind==='play'||a.kind==='town',work=a.kind==='career'
 const cost=a.c-(perk==='ease'&&!play?5:0)
 const joy=play?a.joy+(['joy','dream'].includes(perk)?8:0):school?-6:work?-12:-9
 const money=play?-(a.price??0):school?0:Math.round((a.pay+(work?grade(s.work[a.id])*32:Math.min(5,s.part[a.id])*4))*(perk==='pay'?1.2:1))
 const gains=[]
 if(school){
   const bonus=Number(s.joy>=80)+(perk===a.p||['all','dream'].includes(perk)?2:0)+Number(s.lessons[a.id]>=6)
   gains.push([a.p,5+bonus],[a.q,2])
 }else if(!play)gains.push([a.p,3],[a.q,1])
 else if(a.p!=null)gains.push([a.p,a.kind==='town'?4:2])
 return {cost,joy,money,gains}
}
export function blocked(s,a){
 if(!s||!a)return '找不到这项安排'
 if(s.pending||s.ending)return '请先翻完这一页'
 if(s.today.length>=3)return '今天已排满，请结束今天'
 if(a.age>age(s))return a.age+' 岁开放'
 if(a.kind==='career'&&s.life?.retired)return '已从正式岗位退休，可去集市做社区工作'
 if(a.kind==='bond'){
   const state=companionInfo(s,a.companion)
   if(!state||state.status!=='activity'||state.action.id!==a.id)return '先到镇民所在地点聊聊，接下这一章'
 }else if(a.kind==='adult'){
   const l=s.life
   if(!l)return '成年篇开放'
   if(a.improve&&l.level>=3)return '居所已修整完成'
   if(a.redirect&&l.redirect>=5)return '转行积累已满'
   if(a.progress&&!a.archive&&!a.care&&!l.project)return '25 岁可选长期项目'
   if(isProjectStep(a)){
     const next=projectChapter(l)
     if(!next)return '25 岁可选长期项目'
     if(next.complete)return '当前项目已完成'
     if(next.id!==a.id)return '项目下一步：'+next.name
   }
   if(a.id===13&&(!l.project||l.progress[l.project]<4))return '先推进长期项目至 4 点'
 }else if(a.age&&!ready(s,a))return '能力还差一点'
 const b=benefits(s,a)
 if(s.cash+b.money<0)return '零钱不足'
 if(b.cost>s.energy)return '体力不足，去小睡或结束今天吧'
 if(a.kind!=='play'&&a.kind!=='town'&&a.kind!=='bond'&&(a.kind!=='adult'||a.joy<0)&&s.joy<20)return '快乐低于 20，先去放松一下吧'
 return ''
}
function note(s,title,body){s.log.unshift({day:s.day,title,body});s.log.length=Math.min(s.log.length,500)}
const diff=(n,k)=>n?k+(n>0?' +':' ')+n:''
function gain(s,i,n){const old=s.ability[i];s.ability[i]=clamp(old+n,9999);return diff(s.ability[i]-old,stats[i])}
function effects(s,b){
 const {cash,joy,energy}=s
 s.cash+=b.money;s.joy=clamp(s.joy+b.joy);s.energy=clamp(s.energy-b.cost)
 return [...b.gains.map(([i,n])=>gain(s,i,n)),diff(s.cash-cash,'零钱'),diff(s.joy-joy,'快乐'),diff(s.energy-energy,'体力')].filter(Boolean)
}
export function act(s,a){
 const err=blocked(s,a)
 if(err)return {err}
 const stage=isProjectStep(a)?projectChapter(s.life):null
 if(stage)a=adultAction(s.life,a)
 const previous=[...shifts,...careers].filter(x=>!ready(s,x))
 const result=effects(s,benefits(s,a))
 let highlight=''
 if(a.kind==='adult'){
   const l=s.life,old=l.progress[l.project]
   result.push(...impacts(s,{care:a.care,rhythm:a.rhythm,redirect:a.redirect,level:a.improve?1:0,progress:projectPoints(l,a)}))
   if(l.project&&old<goals[l.project]&&l.progress[l.project]>=goals[l.project])highlight='长期项目完成 · '+paths[l.project]
 }else if(s.life){
   const l=s.life,tired=a.kind==='career'||a.kind==='shift'
   if(tired)result.push(...impacts(s,{rhythm:a.kind==='career'?-4:-2}))
   else if(a.kind==='play'&&a.friend!=null)result.push(...impacts(s,{care:2}))
   else if(a.kind==='play'&&a.id===0)result.push(...impacts(s,{rhythm:4}))
 }

 if(a.kind==='course'){
   s.lessons[a.id]++
   if(s.lessons[a.id]===6)highlight='熟能生巧 · 这门课今后主属性多得 1 点'
 }
 if(a.kind==='shift')s.part[a.id]++
 if(a.kind==='career'){
   const old=grade(s.work[a.id]);s.job=a.id;s.work[a.id]++
   if(s.work[a.id]===1)highlight='拿到第一张「'+a.name+'」工牌'
   if(old<grade(s.work[a.id]))highlight='晋升到「'+ranks[old+1]+a.name+'」 · 基础收入 +32'
 }
 if(a.kind==='play'&&a.friend!=null){
   const n=++s.friends[a.friend];result.push(friends[a.friend].name+' 友情 +1')
   const j=[1,3,6].indexOf(n)
   if(j!==-1)s.pending='f'+a.friend+j
 }
 const unlocked=previous.filter(x=>ready(s,x))
 if(unlocked.length)highlight+=' 已解锁：'+unlocked.map(x=>x.name).join('、')
 const name=stage?.name??lesson(s,a),desc=result.join(' · ')
 if(stage){s.projectsToday??=[];while(s.projectsToday.length<s.today.length)s.projectsToday.push(null);s.projectsToday.push(name)}
 note(s,slots[s.today.length]+' · '+name,[a.desc,stage?.memory,desc].filter(Boolean).join(' '))
 s.today.push({kind:a.kind,id:a.id})
 const progress=progressQuests(s,a)
 if(stage){progress.unshift(stage.memory);if(!highlight)highlight=stage.name+' · 完成'}
 if(a.kind==='bond'){
   s.connections[a.companion].phase=2
   const p=companions[a.companion],msg='已完成同行。回'+places[p.place].name+'交给'+p.name+'。'
   progress.push(msg);note(s,'同行进度 · '+p.name,msg)
 }
 return {name,desc,highlight:highlight.trim(),progress,story:a.desc}

}
export function choose(s,i){
 const entry=event(s),pick=entry?.choices[i];if(!pick)return false
 if(entry.companion!==undefined){
   const state=s.connections[entry.companion],p=companions[entry.companion]
   const delivery=entry.delivery
   const gains=[[pick.skill,delivery?4:2]]
   const changes=effects(s,{gains,money:delivery?18+state.chapter*4:0,joy:delivery?7:2,cost:0})
   if(delivery){
     state.keeps.push(i);state.chapter++;state.phase=0;state.earliest=s.day+1
     changes.push('收藏 · '+pick.keepsake)
     if(s.life)changes.push(...impacts(s,{care:i===0?2:3}))
   }else{
     state.plans.push(i);state.phase=1
     changes.push('下一站 · '+places[bondActs[entry.companion*6+state.chapter].place].name)
   }
   s.pending=null
   note(s,entry.title,pick.label+'。'+pick.reply+' '+changes.join(' · '))
   return {reply:pick.reply,desc:changes.join(' · '),companion:p.id,delivery}
 }
 if(pick.impact){
   const {label,skill,reply,impact}=pick
   const changes=effects(s,{gains:[[skill,5]],money:impact.money??0,joy:0,cost:0})
   changes.push(...impacts(s,impact))
   note(s,entry.title,label+'。'+reply+' '+changes.join(' · '))
   s.pending=null
   return {reply,desc:changes.join(' · ')}
 }
 const {label,skill,reply,friend,bond,cash,joy,...flags}=pick
 const results=effects(s,{gains:[[skill,5]],money:cash||0,joy:joy||0,cost:0})
 Object.assign(s,flags)
 if(bond)s.bonds[+s.pending[1]]=bond
 if(friend!=null){results.push(friends[friend].name+' 留下一张便签');if(!s.bonds[friend])s.bonds[friend]='手写便签'}
 note(s,entry.title,label+'。'+reply+' '+results.join(' · '));s.pending=null
 return {reply,desc:results.join(' · ')}
}
export const matchesAge=(s,o)=>!!o&&!o.classic&&age(s)>=o.minAge&&age(s)<=o.maxAge
export const canBuyOutfit=(s,o)=>!!o&&age(s)>=o.minAge
export function outfitProblem(s,id){
 const o=outfits[id]
 if(!s||!o) return '找不到这套衣装'
 if(s.ending||s.pending)return '请先翻完这一页'
 if(s.owned.includes(id))return ''
 if(!canBuyOutfit(s,o))return o.minAge+' 岁起可购买'
 if(s.cash<o.price)return '还差 '+(o.price-s.cash)+' 零钱'
 return ''
}
export function purchase(s,id){
 const o=outfits[id]
 if(!o||outfitProblem(s,id)||s.owned.includes(id))return false
 s.cash-=o.price;s.owned.push(id);s.wear=id;note(s,'新衣 · '+o.name,'零钱 −'+o.price+' · '+o.desc);return true
}
export function equip(s,id){if(!s.ending&&!s.pending&&s.owned.includes(id)){s.wear=id;return true}return false}
const lookOptions={face:faces,accessory:accessories,hair:hairstyles,hairColor:hairColors,makeup:makeups}
const validLookOption=(kind,id)=>Object.hasOwn(lookOptions,kind)&&Number.isInteger(id)&&id>=0&&id<lookOptions[kind].length
export const appearance=s=>Object.fromEntries(Object.keys(lookOptions).map(kind=>[kind,validLookOption(kind,s?.look?.[kind])?s.look[kind]:0]))
const validLook=l=>l&&typeof l==='object'&&!Array.isArray(l)&&Object.entries(l).every(([k,v])=>validLookOption(k,v))
export function styleLook(s,kind,id){
 if(!s||s.ending||s.pending||!validLookOption(kind,id))return false
 const old=appearance(s)
 if(old[kind]===id)return true
 s.look={...old,[kind]:id}
 return true
}
export const allowance=s=>s.life?.retired?65:age(s)<13?18:age(s)<16?24:age(s)<18?30:0
export const isYouthFinal=s=>s.day===total-1&&!s.free
export const isFinal=s=>isYouthFinal(s)||s.day===lastDay&&!s.free
export const endingType=s=>s.day>=total?'life':'youth'
export function endLabel(s){
 if(isFinal(s))return '写下小结'
 const next=advanceAge(s)
 if(next!==age(s))return '翻到 '+next+' 岁'
 return s.today.length<3?'结束今天':'翻到下一天'
}
export function restPreview(s){
 const free=3-s.today.length,l=s.life
 return {free,energy:l?Math.min(100,74+Math.floor(l.rhythm/5)+l.level*3):100,
   joy:clamp(s.joy+free*6)-s.joy,pocket:allowance(s),rhythm:l?Math.min(100-l.rhythm,free):0}
}
export function wrap(s){
 if(s.ending||s.pending)return false
 if(isFinal(s)){
   if(isAdult(s))s.life.retired=true
   s.ending=epilogue(s);return true
 }
 const {energy,joy,pocket,rhythm}=restPreview(s),l=s.life
 s.day++
 // Long stretches between the represented days leave time to recover.
 // The rhythm and housing meters determine how rested she is on the next playable day.
 s.energy=energy
 s.cash+=pocket;s.joy+=joy;s.today=[];delete s.projectsToday
 if(l)l.rhythm+=rhythm
 s.pending=s.day<total?dayKey(s.day):s.free?null:adultKey(s.day)
 return true
}
export function onward(s){
 if(!s.ending)return false
 if(isYouthFinal(s)){
   const youth=s.ending
   s.ending=null;s.life={...initialAdult(),youth}
   // Finish the final youth day and start the adult calendar without introducing a second save.
   s.day=total;s.energy=94;s.today=[];delete s.projectsToday;s.pending=adultKey(s.day)
   note(s,'成年篇 · 从二十三岁开始','你把青年篇的那页收好，开始给以后没有安排过的日子腾地方。')
   return true
 }
 if(s.day===lastDay){
   s.free=true;s.ending=null;return wrap(s)
 }
 return false
}
export function migrate(s){
 if(!s||s.life||!s.free||s.day<total)return s
 // The previous release treated 23+ as an unbounded sandbox. Keep every record
 // and preserve its historic date label, but place the player at the adult entry.
 const originalDay=s.day
 s.log=s.log.map(l=>l.day<total?l:{...l,legacyDay:l.day})
 s.day=total;s.free=false;s.life=initialAdult()
 if(!s.pending)s.pending=adultKey(s.day)
 note(s,'手记已接入成年篇','原自由篇进度全部保留（原日程第 '+(originalDay+1)+' 天）。下一页从 23 岁开始，可以走到正式退休。')
 return s
}
export function epilogue(s){
 if(isAdult(s)&&s.life){
   const l=s.life,complete=l.project>0&&l.progress[l.project]>=goals[l.project]
   const f=finales[complete?l.project-1:l.care>=62||l.level===3?3:4]
   const projectMemories=[
     '河边共读站的借阅木牌还挂着，仍有人把没读完的书留到明天。',
     '你办过的工作室里，第一件样品还摆在窗边。',
     '你带过的学徒已经能独自上课，也给后来的人留了一个可以答错的位置。'
   ].filter((_,i)=>l.progress[i+1]>=goals[i+1]&&!(complete&&l.project===i+1))
   return {...f,extra:[
     l.project?paths[l.project]+(complete?' · 已完成':' · 继续写'):'未绑定单一项目',
     homes[l.home],bonds[l.relation],s.job!=null?'曾任 · '+careers[s.job].name:'自由探索'
   ],after:[...projectMemories,l.youth?'青年篇那一页叫《'+l.youth.title+'》。你把它和今天的手记放在同一个木匣。':''].filter(Boolean).join('')}
 }
 const job=s.job==null?null:careers[s.job], best=s.friends.indexOf(Math.max(...s.friends)),close=s.friends[best]>=6
 const skill=s.ability.indexOf(Math.max(...s.ability))
 let id=job?.id??(close?10:s.owned.length>=8?11:s.joy>=85?12:13)
 const [title,body]=job?[job.title,job.end]:[
 ['我们的小镇','你和一位老朋友租下桥头的小店，门口总有旅行的人停下来问路。你画了一张地图，每一条路都通向另一个故事。'],
 ['会走路的衣橱','你带着一箱衣服去旅行，替陌生人搭配想象中的自己。寄回来的照片贴满了一整面墙。'],
 ['慢慢生活的人','你在河边支了一张小桌，收集路人的快乐。有人送来会吹口哨的草叶，有人说，今天第一次睡了一个好觉。'],
 ['还没写完的答案','你把名字留在新学期的进修名单上。在职业那一栏，你认真地填下了“还想多试几次”。']
 ][id-10]
 const extra=[job?ranks[grade(s.work[id])]+job.name:'自由生活','最擅长 · '+stats[skill],job?.id===s.dream?'最初的志愿成真了':'','衣橱 '+s.owned.length+' 套'].filter(Boolean)
 const after=[close?friends[best].name+' 的回信里夹着你们的「'+s.bonds[best]+'」。':'',s.promise===true?'十岁时的约定，已经好好地兑现。':s.promise===false?'下一封信正在去往未来的路上。':'',s.last?'手记的最后一行写着：“'+s.last+'”。':''].filter(Boolean).join('')
 return {id,title,body,extra,after}
}
// Only accept snapshots created by this game. Unknown data is never interpreted as HTML.
export function valid(s){
 const num=(n,max=1e7)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 const list=(a,n,max)=>Array.isArray(a)&&a.length===n&&a.every(x=>num(x,max))
 const str=(x,n)=>typeof x==='string'&&x.length<=n
 const record=(r,max)=>r&&num(r.id,max)&&Array.isArray(r.extra)&&r.extra.every(x=>str(x,80))&&str(r.body,400)&&str(r.title,60)&&str(r.after,400)
 const validLife=l=>l&&num(l.home,homes.length-1)&&num(l.level,3)&&num(l.project,paths.length-1)
  &&list(l.progress,4,12)&&num(l.relation,bonds.length-1)&&num(l.care,100)&&num(l.rhythm,100)
  &&num(l.redirect,5)&&typeof l.retired==='boolean'&&(l.youth===null||record(l.youth,13))
 try{
   return !!s&&s.v===1&&str(s.name,12)&&s.name.length>0&&num(s.dream,9)&&num(s.day,1e5)&&typeof s.free==='boolean'&&(s.life?validLife(s.life)&&(s.free?s.day>lastDay:s.day>=total&&s.day<=lastDay):s.free?s.day>=total:s.day<total)
   &&num(s.energy,100)&&num(s.joy,100)&&num(s.cash,1e9)&&list(s.ability,6,9999)&&list(s.work,10)&&list(s.lessons,8)&&list(s.part,8)&&list(s.friends,3)
   &&Array.isArray(s.bonds)&&s.bonds.length===3&&s.bonds.every(x=>str(x,20))
   &&(s.job===null||num(s.job,9))&&Array.isArray(s.owned)&&s.owned.length>0&&s.owned.length<=outfits.length&&s.owned.every(x=>num(x,outfits.length-1))&&new Set(s.owned).size===s.owned.length&&s.owned.includes(s.wear)
   &&Array.isArray(s.today)&&s.today.length<=3&&s.today.every(t=>['course','career','shift','play','town','adult','bond'].includes(t.kind)&&(t.kind!=='adult'||s.life)&&(t.kind!=='bond'||s.connections)&&num(t.id,17)&&!!ref(t.kind,t.id,s.day))
   &&(s.projectsToday===undefined||Array.isArray(s.projectsToday)&&s.projectsToday.length<=s.today.length&&s.projectsToday.every((t,i)=>t==null||str(t,60)&&isProjectStep(ref(s.today[i].kind,s.today[i].id,s.day))))
   &&Array.isArray(s.log)&&s.log.length<=500&&s.log.every(l=>num(l.day)&&str(l.title,80)&&str(l.body,400)&&(l.legacyDay===undefined||num(l.legacyDay,1e5)))
   &&(s.pending===null||typeof s.pending==='string'&&/^(f[012][012]|d\d{1,2}|a\d{2}|c[012][md])$/.test(s.pending)&&!!event(s)&&(!s.pending.startsWith('a')||s.life&&s.pending===adultKey(s.day))&&(!s.pending.startsWith('c')||s.connections&&((s.pending.endsWith('d')?'delivery':'new')===companionInfo(s,+s.pending[1]).status)))
   &&(s.ending===null||isFinal(s)&&s.pending===null&&s.ending.id===epilogue(s).id&&record(s.ending,18))
   &&(s.bounceExhibit===undefined||s.bounceExhibit&&num(s.bounceExhibit.delivered,s.day)&&(s.bounceExhibit.seen===undefined||typeof s.bounceExhibit.seen==='boolean')&&questState(s,quests[0])==='done')
   &&(s.guideHidden===undefined||typeof s.guideHidden==='boolean')
   &&(s.last===undefined||str(s.last,40))
   &&(s.look===undefined||validLook(s.look))
   &&(s.connections===undefined||validConnections(s))
   &&(s.town===undefined||Array.isArray(s.town)&&s.town.length===quests.length&&s.town.every((step,i)=>num(step,quests[i].needs.length+2)&&(step===0||age(s)>=quests[i].age)))
 }catch{return false}
}

// Town task state: 0 unread, 1 accepted, N+1 ready to hand over, N+2 rewarded.
export const questStep=(s,q)=>s.town?.[q.id]||0
export const questState=(s,q)=>{
 const step=questStep(s,q)
 if(age(s)<q.age)return 'locked'
 return step===0?'new':step<=q.needs.length?'working':step===q.needs.length+1?'ready':'done'
}
export function acceptQuest(s,q,place){
 if(!q||s.pending||s.ending||q.from!==place||questState(s,q)!=='new')return false
 s.town??=zeros(quests.length)
 s.town[q.id]=1
 note(s,'委托 · '+q.title,q.intro)
 return true
}
function progressQuests(s,a){
 if(!s.town)return []
 const out=[]
 for(const q of quests){
   if(questState(s,q)!=='working')continue
   const [kind,id]=q.needs[questStep(s,q)-1]
   if(kind!==a.kind||id!==a.id)continue
   ++s.town[q.id]
   const v=questState(s,q)==='ready'?'已收好「'+q.item+'」，去'+places[q.to].name+'交付':q.title+' · 已完成一步'
   out.push(v);note(s,'委托进度',v)
 }
 return out
}
export function deliverQuest(s,q,place){
 if(!q||s.pending||s.ending||q.to!==place||questState(s,q)!=='ready')return false
 const [money,skill,joy]=q.reward
 s.town[q.id]++
 const d=effects(s,{money,gains:[[skill,5]],joy,cost:0}).join(' · ')
 if(q.id===quests[0].id)s.bounceExhibit={delivered:s.day}
 note(s,'已交付 · '+q.title,q.done+' '+d)
 return d
}

// The exhibit belongs to the diary that actually delivered the first experiment.
export function bounceExhibit(s){
 if(!s||questState(s,quests[0])!=='done')return null
 const saved=s.bounceExhibit
 const delivered=saved?.delivered??s.log.find(l=>l.title==='已交付 · '+quests[0].title)?.day
 const elapsed=s.day-(delivered??0)
 return {delivered,open:elapsed>=1,seen:saved?.seen===true,suggest:delivered!==undefined&&elapsed>=1&&elapsed<=2&&!saved?.seen}
}
export function visitBounceExhibit(s,place){
 const exhibit=bounceExhibit(s)
 if(place!=='museum'||s.pending||s.ending||!exhibit?.open||exhibit.seen)return false
 s.bounceExhibit={delivered:exhibit.delivered??Math.max(0,s.day-1),seen:true}
 note(s,'窗边多了一个展台','星光科技馆把我的弹跳记录摆在两颗球中间，还在木牌上写下了我的名字。有人照着我的方法，认认真真地试了一遍。')
 return true
}

export const companionInfo=(s,id)=>s?bondInfo(s,id,age(s),seasonDay(s.day)%4):null
export const companionActs=(s,place)=>companions.map(p=>companionInfo(s,p.id))
 .filter(info=>info?.status==='activity'&&(!place||info.target===place)).map(info=>info.action)
export function talkCompanion(s,id,place){
 if(!s||s.pending||s.ending)return false
 const info=companionInfo(s,id)
 if(!info||info.place!==place||(info.status!=='new'&&info.status!=='delivery'))return false
 s.connections??=makeConnections()
 s.pending='c'+id+(info.status==='delivery'?'d':'m')
 return true
}
