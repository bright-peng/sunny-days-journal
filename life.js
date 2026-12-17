import {courses,shifts,careers,outings,outfits,stats,friends,slots,seasons,levels,ranks} from './catalog.js?v=town2'
import {story,dayKey} from './story.js?v=town2'
import {quests,places,townActions} from './town.js?v=town2'

export const total=52
const zeros=n=>Array(n).fill(0)
const clamp=(x,max=100)=>Math.max(0,Math.min(x,max))
export const age=s=>10+Math.floor(s.day/4)
export const date=s=>age(s)+' 岁 · '+seasons[s.day%4]+'天'
export const phase=s=>age(s)<13?'小学时光':age(s)<16?'初中时光':age(s)<18?'高中时光':'独立生活'
export const lesson=(s,x)=>x.kind!=='course'?x.name:age(s)<13?x.name:age(s)<18?x.mid:x.late
export const grade=n=>levels.filter(x=>n>=x).length-1
export const outfit=s=>outfits[s.wear]
export const ref=(kind,id,day)=>({course:courses,career:careers,shift:shifts,play:outings(day),town:townActions})[kind]?.[id]
export const goalText=(s,a)=>[[a.p,a.a],[a.q,a.b]].map(([i,n])=>({i,n,now:s.ability[i],label:stats[i]+' '+s.ability[i]+'/'+n}))
export const ready=(s,a)=>a.age<=age(s)&&goalText(s,a).every(x=>x.now>=x.n)
export function fresh(name='小晴',dream=2){
 return {v:1,name:name.trim().slice(0,12)||'小晴',dream,day:0,energy:100,joy:78,cash:100,ability:Array(6).fill(8),wear:0,owned:[0],lessons:zeros(8),part:zeros(8),work:zeros(10),friends:zeros(3),bonds:['','',''],today:[],log:[],pending:null,ending:null,free:false,job:null,skill:0}
}
export function benefits(s,a){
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
 if(a.age&&!ready(s,a))return '能力还差一点'
 const b=benefits(s,a)
 if(s.cash+b.money<0)return '零钱不足'
 if(b.cost>s.energy)return '体力不足，去小睡或结束今天吧'
 if(a.kind!=='play'&&a.kind!=='town'&&s.joy<20)return '快乐低于 20，先去放松一下吧'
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
 const previous=[...shifts,...careers].filter(x=>!ready(s,x))
 const result=effects(s,benefits(s,a))
 let highlight=''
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
 const name=lesson(s,a),desc=result.join(' · ')
 note(s,slots[s.today.length]+' · '+name,a.desc+' '+desc)
 s.today.push({kind:a.kind,id:a.id})
 const progress=progressQuests(s,a)
 return {name,desc,highlight:highlight.trim(),progress}
}
export function choose(s,i){
 const entry=story(s),pick=entry?.choices[i];if(!pick)return false
 const {label,skill,reply,friend,bond,cash,joy,...flags}=pick
 const results=effects(s,{gains:[[skill,5]],money:cash||0,joy:joy||0,cost:0})
 Object.assign(s,flags)
 if(bond)s.bonds[+s.pending[1]]=bond
 if(friend!=null){results.push(friends[friend].name+' 留下一张便签');if(!s.bonds[friend])s.bonds[friend]='手写便签'}
 note(s,entry.title,label+'。'+reply+' '+results.join(' · '));s.pending=null
 return {reply,desc:results.join(' · ')}
}
export function purchase(s,id){
 const o=outfits[id];if(!o||s.ending||s.pending||s.owned.includes(id)||s.cash<o.price)return false
 s.cash-=o.price;s.owned.push(id);s.wear=id;note(s,'新衣 · '+o.name,'零钱 −'+o.price+' · '+o.desc);return true
}
export function equip(s,id){if(!s.ending&&!s.pending&&s.owned.includes(id)){s.wear=id;return true}return false}
export const allowance=s=>age(s)<13?18:age(s)<16?24:age(s)<18?30:0
export const isFinal=s=>s.day===total-1&&!s.free
export function wrap(s){
 if(s.ending||s.pending)return false
 if(isFinal(s)){s.ending=epilogue(s);return true}
 const rest=(3-s.today.length)*6,pocket=allowance(s)
 s.day++;s.energy=100;s.cash+=pocket;s.joy=clamp(s.joy+rest);s.today=[];s.pending=dayKey(s.day)
 return true
}
export function onward(s){if(s.ending){s.free=true;s.ending=null;wrap(s)}}
export function epilogue(s){
 const job=s.job==null?null:careers[s.job], best=s.friends.indexOf(Math.max(...s.friends)),close=s.friends[best]>=6
 const skill=s.ability.indexOf(Math.max(...s.ability))
 let id=job?.id??(close?10:s.owned.length>=8?11:s.joy>=85?12:13)
 const [title,body]=job?[job.title,job.end]:[
 ['我们的小镇','你和一位老朋友租下桥头的小店，门口总有旅行的人停下来问路。你画了一张地图，每一条路都通向另一个故事。'],
 ['会走路的衣橱','你带着一箱衣服去旅行，替陌生人搭配想象中的自己。寄回来的照片贴满了一整面墙。'],
 ['慢慢生活的人','你在河边支了一张小桌，收集路人的快乐。有人送来会吹口哨的草叶，有人说，今天第一次睡了一个好觉。'],
 ['还没写完的答案','你把名字留在新学期的进修名单上。在职业那一栏，你认真地填下了“还想多试几次”。']
 ][id-10]
 const extra=[job?ranks[grade(s.work[id])]+job.name:'自由生活','最擅长 · '+stats[skill],job?.id===s.dream?'最初的志愿成真了':'','衣橱 '+s.owned.length+'/12'].filter(Boolean)
 const after=[close?friends[best].name+' 的回信里夹着你们的「'+s.bonds[best]+'」。':'',s.promise===true?'十岁时的约定，已经好好地兑现。':s.promise===false?'下一封信正在去往未来的路上。':'',s.last?'手记的最后一行写着：“'+s.last+'”。':''].filter(Boolean).join('')
 return {id,title,body,extra,after}
}
// Only accept snapshots created by this game. Unknown data is never interpreted as HTML.
export function valid(s){
 const num=(n,max=1e7)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 const list=(a,n,max)=>Array.isArray(a)&&a.length===n&&a.every(x=>num(x,max))
 const str=(x,n)=>typeof x==='string'&&x.length<=n
 try{
   return !!s&&s.v===1&&str(s.name,12)&&s.name.length>0&&num(s.dream,9)&&num(s.day,1e5)&&typeof s.free==='boolean'&&(s.free?s.day>=52:s.day<52)
   &&num(s.energy,100)&&num(s.joy,100)&&num(s.cash,1e9)&&list(s.ability,6,9999)&&list(s.work,10)&&list(s.lessons,8)&&list(s.part,8)&&list(s.friends,3)
   &&Array.isArray(s.bonds)&&s.bonds.length===3&&s.bonds.every(x=>str(x,20))
   &&(s.job===null||num(s.job,9))&&Array.isArray(s.owned)&&s.owned.length>0&&s.owned.length<=12&&s.owned.every(x=>num(x,11))&&s.owned.includes(s.wear)
   &&Array.isArray(s.today)&&s.today.length<=3&&s.today.every(t=>['course','career','shift','play','town'].includes(t.kind)&&num(t.id,9)&&!!ref(t.kind,t.id,s.day))
   &&Array.isArray(s.log)&&s.log.length<=500&&s.log.every(l=>num(l.day)&&str(l.title,80)&&str(l.body,400))
   &&(s.pending===null||typeof s.pending==='string'&&/^(f[012][012]|d\d{1,2})$/.test(s.pending)&&!!story(s))
   &&(s.ending===null||isFinal(s)&&s.pending===null&&s.ending.id===epilogue(s).id&&Array.isArray(s.ending.extra)&&s.ending.extra.every(x=>str(x,80))&&str(s.ending.body,400)&&str(s.ending.title,60)&&str(s.ending.after,400))
   &&(s.last===undefined||str(s.last,40))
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
 note(s,'已交付 · '+q.title,q.done+' '+d)
 return d
}
