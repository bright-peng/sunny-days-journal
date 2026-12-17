import {stats,colors,symbols,courses,shifts,careers,outfits,outings,friends,slots,levels,ranks} from './catalog.js'
import {age,phase,date,lesson,grade,ref,goalText,ready,fresh,benefits,blocked,act,choose,purchase,equip,allowance,isFinal,wrap,onward,valid,epilogue} from './life.js'
import {story,eventCount} from './story.js'
import {doll,icon as I} from './art.js'

const $=id=>document.getElementById(id)
const app=$('app'),dlg=$('dialog'),audio=$('theme')
const html=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const B=(cmd,body,cls='',extra='')=>'<button type="button" data-do="'+cmd+'" class="'+cls+'" '+extra+'>'+body+'</button>'
const label=t=>'aria-label="'+t+'" title="'+t+'"'
const key=i=>'sunny-life.v1.'+i
const read=(k,d=null)=>{try{return JSON.parse(localStorage.getItem(k)??'null')??d}catch{return d}}
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
const slotsData=[0,1,2].map(i=>read(key(i))).map(s=>valid(s)?s:null)
let active=read(key('active'),0)
if(!Number.isInteger(active)||!slotsData[active])active=Math.max(0,slotsData.findIndex(Boolean))
let s=null,tab='course',mode='shift',journal='notes',limit=12,preview=0,notice='',music=false,saveError=false,imported,toastTimer,mustChoose=false
let seen=read(key('gallery'),[])
if(!Array.isArray(seen))seen=[]
const navs=[['course','book','学习'],['career','work','工作'],['play','sun','出游'],['dress','dress','衣橱'],['diary','pen','手记']]
function save(){
 slotsData[active]=s
 saveError=!put(key(active),s)
 put(key('active'),active)
 if(s.ending&&!seen.includes(s.ending.id)){seen.push(s.ending.id);put(key('gallery'),seen)}
}
function toast(message,long=false){
 clearTimeout(toastTimer)
 $('toast').textContent=message
 $('toast').className='on'
 toastTimer=setTimeout(()=>$('toast').className='',long?4100:2300)
}
function modal(title,text,required=false){
 mustChoose=required
 dlg.innerHTML='<div class="dialog-in"><div class="modalrow"><h2 id="dialogTitle">'+title+'</h2>'+(required?'':B('close',I('close'),'round',label('关闭')))+'</div>'+text+'</div>'
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function close(){mustChoose=false;dlg.close()}
dlg.addEventListener('cancel',e=>{if(mustChoose)e.preventDefault()})
dlg.addEventListener('click',e=>{if(e.target===dlg&&!mustChoose){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}})
const section=(top,title)=>'<div class="eyebrow">'+top+'</div><h2>'+title+'</h2>'
const bgm=()=>B('music',I(music?'music':'muted',18)+'<span>'+(music?'关闭音乐':'开启音乐')+'</span>','music'+(music?' playing':''),'aria-pressed="'+music+'"')
function top(home=false){
 return '<header>'+(home?'<div class="seal">'+I('flower',23)+' 晴川镇</div>':B('home',I('flower',24)+'晴日手记','brand',label('返回封面')))+'<div class="tools">'+bgm()+B('help',I('info'),'round',label('玩法说明'))+B('saves',I('save'),'round',label('存档与设定'))+'</div></header>'
}
function cover(){
 s=null;notice='';tab='course';window.scrollTo(0,0)
 const last=slotsData[active],petals=Array.from({length:9},(_,i)=>'<i style="--i:'+i+'"></i>').join('')
 app.innerHTML='<div class="cover">'+top(true)+'<main class="postcard"><div class="petals" aria-hidden="true">'+petals+'</div><div class="caption"><div class="overline"><i></i> SUNNY DAYS JOURNAL <i></i></div><h1>晴日手记<span>✿</span></h1><p>十岁的我，想写信给长大后的自己。</p><div class="cover-buttons">'+(last?B('load '+active,'继续手记 '+I('next'),'primary wide')+'<small>'+html(last.name)+' · '+date(last)+(last.ending?' · 已结局':'')+'</small>'+B('new','新的人生','outline wide'):B('new','开始新的人生 '+I('next'),'primary wide'))+B('saves','翻阅存档','link')+'</div></div><div class="postmark">晴川镇 • 春<small>01 / 52</small></div></main><footer><span>晴日手记　/　成长纪念册</span><span>10 岁　· · ·　22 岁</span></footer></div>'
}
function newGame(){
 const i=slotsData.findIndex(x=>!x)
 modal('在扉页写下名字','<p>从十岁春天开始。每年选取四个有代表性的日子，写到二十二岁冬天。</p><label>她叫什么名字？<input id="name" maxlength="12" value="小晴" autocomplete="off" /></label><label>长大后，最想试试……<select id="dream">'+careers.map(x=>'<option value="'+x.id+'" '+(x.id===2?'selected':'')+'>'+x.name+'　·　'+stats[x.p]+' / '+stats[x.q]+'</option>').join('')+'</select></label><p class="subtle">志愿只用来推荐课程，在工作页随时可以改，结局由实际经历决定。</p><label>选择手记本<select id="pickslot">'+slotOptions(i===-1?active:i)+'</select></label>'+B('start','翻开第一页 '+I('next'),'primary wide'))
}
const slotOptions=i=>slotsData.map((v,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>第 '+(j+1)+' 本 · '+(v?html(v.name)+' / '+date(v):'空白')+'</option>').join('')
function openSave(i,source){
 active=i;s=source||slotsData[i];if(!s)return
 tab='course';mode=age(s)<18?'shift':'career';preview=s.wear;journal='notes';notice='';limit=12
 save();close();render(true)
}
function acceptSave(v,i){
 if(slotsData[i]){
   imported=v
   modal('替换第 '+(i+1)+' 本手记？','<p>原有的「'+html(slotsData[i].name)+' · '+date(slotsData[i])+'」会被覆盖，其他手记不受影响。可先在存档里导出备份。</p>'+B('overwrite '+i,'确定替换','primary wide')+B('close','取消','link wide'))
 }else openSave(i,v)
}
function saveMenu(){
 modal('存档与设定','<p>每次操作都会自动保存到本浏览器。清除网站数据会丢失进度，换设备前请导出。</p>'+slotsData.map((v,j)=>'<div class="save-row"><div class="circle">'+(j+1)+'</div><div class="grow"><strong>'+(v?html(v.name):'空白手记')+'</strong><small>'+(v?date(v)+(v.ending?' · 已结局':''):'还没开始')+'</small></div>'+(v?B('export '+j,'导出','link')+B('load '+j,'读档','pale'):'')+'</div>').join('')+'<div class="pair">'+B('import','导入手记','outline')+B('new','新的人生','primary')+'</div>'+(s?B('home','返回封面','link wide'):'')+'<p class="subtle">原创配乐《晴日慢信》 · 在顶部手动开启</p>')
}
function help(){
 modal('怎么度过这一天？','<div class="guide"><h3>一季一天，慢慢长大</h3><p>每年春夏秋冬各选一天。上午、下午、傍晚各能安排一件事，点一下就会执行。结束今天会恢复全部体力，空余时段各补 6 点快乐。22 岁冬天得到结局，之后还能自由生活。</p><h3>选课和放松</h3><p>主属性基础 +5，副属性 +2。快乐达到 80 时主属性再 +1，同一门课上满 6 次后也会额外 +1。快乐低于 20 时先去出游。小睡补体力，见朋友 1、3、6 次会读到她们的新故事。</p><h3>找到想做的事</h3><p>16 岁开放兼职，18 岁开放正式工作。属性不够时，点岗位可以查看推荐课。初次上班就是入职，换职业保留熟练度。正式工作做满 3、7、12 次会晋升，兼职做得越多收入也会提高。</p><h3>零钱与结局</h3><p>18 岁前每天有零花钱。买衣服、试穿和换装不占时段，穿上才有加成。结局看最后一份正式工作，没有正式工作也有自己的故事。职业志愿不限制选择。</p></div>'+B('close','记住啦','primary wide'))
}
function meter(title,n,icon,tone){
 return '<div class="meter '+tone+'"><div>'+I(icon,16)+title+' <b>'+n+'</b></div><div class="bar"><i style="width:'+n+'%"></i></div></div>'
}
function goal(){
 const j=careers[s.dream],req=goalText(s,j),unlock=ready(s,j)
 const goals=req.map(x=>'<span class="'+(x.now>=x.n?'done':'')+'">'+(x.now>=x.n?'✓ ':'')+x.label+'</span>').join('')
 return B('detail career '+j.id,'<b>'+I('star',16)+' '+j.name+'</b><span class="needs">'+(unlock?'可以入职了':goals)+'</span>'+I('right',15),'goal wide')
}
function profile(){
 const coat=outfits[s.wear],scene=age(s)<13?'school':age(s)<18?'town':'work'
 const dateText=date(s)
 return '<aside><div class="landscape '+scene+'"><div class="scene-copy"><div class="year">'+phase(s)+' · '+(s.free?'自由篇':'第 '+(s.day+1)+' / 52 天')+'</div><h2>'+dateText+'</h2><div class="money">'+I('coin',17)+' '+s.cash+' <span>零钱</span></div></div></div><div class="portrait">'+B('tab dress',doll(coat,age(s)),'avatar',label('去衣橱换装'))+'<div class="body"><div class="name"><strong>'+html(s.name)+'</strong>'+B('tab dress',I('dress',15)+coat.name,'wear')+'</div><div class="meters">'+meter('体力',s.energy,'bolt','energy')+meter('快乐',s.joy,'heart','joy')+'</div></div></div>'+
 '<div class="skills">'+stats.map((x,i)=>'<div style="--tint:'+colors[i]+'">'+I(symbols[i],17)+'<span>'+x+'</span><b>'+s.ability[i]+'</b></div>').join('')+'</div>'+goal()+'</aside>'
}
function schedule(){
 const stop=s.today.length===3
 return '<div class="timebar">'+slots.map((x,i)=>'<div class="slot '+(s.today[i]?'used':s.today.length===i?'active':'')+'"><small>'+x+'</small><strong>'+(s.today[i]?lesson(s,ref(s.today[i].kind,s.today[i].id,s.day)):s.today.length===i?'待安排':'空闲')+'</strong></div>').join('')+B('end',I('moon',16)+(isFinal(s)?'看结局':'结束今天'),stop?'finish go':'finish')+'</div>'
}
const delta=n=>n>0?'+'+n:''+n
function actionCard(a){
 const b=benefits(s,a),work=!!a.age,course=a.kind==='course',leisure=a.kind==='play',locked=work&&!ready(s,a)
 const target=careers[s.dream],recommended=course&&(a.p===target.p&&s.ability[target.p]<target.a||a.p===target.q&&s.ability[target.q]<target.b)
 const fee=b.money!==0?'<span class="cash">'+I('coin',14)+delta(b.money)+'</span>':''
 const energy='<span class="sp">'+I('bolt',14)+delta(-b.cost)+'</span>',joy='<span class="hp">'+I('heart',14)+delta(b.joy)+'</span>'
 const main=work?goalText(s,a).map(o=>'<span class="'+(o.now>=o.n?'done':'')+'">'+stats[o.i]+' '+o.n+'</span>').join(''):course?b.gains.map(([i,n])=>'<span>'+stats[i]+' +'+n+'</span>').join(''):a.friend!=null?'<span>'+friends[a.friend].name+' · 友情 '+s.friends[a.friend]+'</span>':'<span>'+(a.p!=null?stats[a.p]+' +2':'恢复体力')+'</span>'
 const extra=locked?I('lock',14):recommended?I('star',15):work?I('right',15):''
 const title=lesson(s,a),text=a.kind==='career'&&s.work[a.id]?ranks[grade(s.work[a.id])]+' · '+s.work[a.id]+' 次':a.kind==='shift'&&s.part[a.id]?'已做 '+s.part[a.id]+' 次':null
 return B((work?'detail ':'act ')+a.kind+' '+a.id,'<div class="action-name"><span class="badge">'+I(a.icon,21)+'</span><strong>'+title+'</strong><span class="marker">'+extra+'</span></div><div class="gains">'+main+'</div><div class="effect">'+fee+energy+joy+'</div>'+(text?'<small>'+text+'</small>':''),'action'+(locked?' locked':'')+(recommended?' rec':'')+(blocked(s,a)&&!work?' low':''),'style="--color:'+(colors[a.p]||'#9d83ba')+'" title="'+a.desc+'"')
}
function board(){
 const full=s.today.length>=3
 if(tab==='dress')return wardrobe()
 if(tab==='diary')return diary()
 const work=tab==='career'
 const list=work?(mode==='career'?careers:shifts):tab==='play'?outings(s.day):courses
 const head=work?'<div class="switch">'+B('mode shift','兼职 · 16 岁',mode==='shift'?'selected':'')+B('mode career','职业 · 18 岁',mode==='career'?'selected':'')+'</div>':tab==='course'?'<h3>'+(age(s)<13?'今天想学什么？':age(s)<18?'我的选修课':'进修课堂')+'</h3><small>'+I('star',14)+' 志愿推荐</small>':'<h3>去镇上走走</h3><small>换换心情，认识朋友</small>'
 const hint=full?'今天已排满，结束今天就能恢复全部体力。':work?'点岗位查看条件、推荐课与报酬。'+(s.job!==null?' 在职：'+careers[s.job].name:''):s.joy<20?'快乐有点低，先去出游吧。':tab==='course'?(s.joy>=80?'快乐 ≥ 80 · 这节课主属性额外 +1':'选一门课就会上课，消耗一个时段。'):'相约 1、3、6 次，解锁专属故事。'
 return '<div class="board-title">'+head+'</div><div class="hint">'+hint+'</div><div class="actions">'+list.map(actionCard).join('')+'</div>'
}
function wardrobe(){
 const o=outfits[preview],got=s.owned.includes(preview)
 return '<div class="board-title"><h3>我的衣橱</h3><small>'+s.owned.length+' / 12 套 · 换装不占时间</small></div><div class="tryon"><div class="mirror">'+doll(o,age(s))+'</div><div class="fitting"><small>'+(got?'已拥有':'试穿中')+'</small><h3>'+o.name+'</h3><p>'+o.desc+'</p>'+B('buy '+o.id,s.wear===o.id?I('check',16)+' 正在穿':got?'换上这套':I('coin',16)+o.price+' 买下并穿上',s.wear===o.id?'pale':'primary',s.wear===o.id?'disabled':'')+'</div></div><div class="closet">'+outfits.map(v=>B('preview '+v.id,doll(v,age(s))+'<b>'+v.name+'</b><small>'+(s.wear===v.id?'穿着中':s.owned.includes(v.id)?'已拥有':'◇ '+v.price)+'</small>',preview===v.id?'chosen':'')).join('')+'</div>'
}
function diary(){
 const list=journal==='notes'?(s.log.length?s.log.slice(0,limit).map(l=>'<article><small>'+date(l)+'</small><h4>'+html(l.title)+'</h4><p>'+html(l.body)+'</p></article>').join('')+(s.log.length>limit?B('more','再往前翻','outline wide'):''):'<p>手记还是空白的，去安排今天的第一件事吧。</p>'):journal==='friends'?friends.map((f,i)=>'<article><h4>'+f.name+' · 见面 '+s.friends[i]+' 次</h4><p>'+f.tag+'</p><div class="hearts">'+[1,2,3,4,5,6].map(n=>'<span class="'+(s.friends[i]>=n?'lit':'')+'">'+I('heart',20)+'</span>').join('')+'</div><p>'+(s.bonds[i]?'纪念品：'+html(s.bonds[i])+' · ':'')+([1,3,6].find(n=>s.friends[i]<n)?'下段故事：第 '+[1,3,6].find(n=>s.friends[i]<n)+' 次见面':'三段故事已收齐')+'</p>'+B('tab play','去出游','pale')+'</article>').join(''):'<p>共 '+eventCount+' 段可选故事，14 个结局。三本手记共享结局收藏。</p>'+[...careers.map(c=>c.title),'我们的小镇','会走路的衣橱','慢慢生活的人','还没写完的答案'].map((x,i)=>'<div class="save-row">'+I(seen.includes(i)?'star':'lock',18)+'<b>'+(seen.includes(i)?x:'未开启')+'</b><small>'+(careers[i]?.name||['亲密伙伴','衣橱收藏','享受生活','继续探索'][i-10])+'</small></div>').join('')
 return '<div class="board-title"><div class="switch">'+[['notes','日记'],['friends','伙伴'],['gallery','结局 '+seen.length+'/14']].map(([id,n])=>B('journal '+id,n,journal===id?'selected':'')).join('')+'</div></div><div class="journal">'+list+'</div>'
}
function render(reset=false){
 if(!s)return cover()
 const pos=window.scrollY
 app.innerHTML='<div class="game">'+top()+(saveError?'<div class="warning">此浏览器无法自动存档，请在设定里导出手记。</div>':'')+'<main class="desk">'+profile()+'<section class="board">'+schedule()+'<nav aria-label="游戏菜单">'+navs.map(([id,icon,n])=>B('tab '+id,I(icon,19)+n,tab===id?'selected':'','aria-pressed="'+(tab===id)+'"')).join('')+'</nav><div class="pages">'+board()+'</div></section></main></div>'
 if(reset)window.scrollTo(0,0)
 else if(pos)window.scrollTo(0,pos)
 if(s.pending)showStory()
 if(s.ending)showEnding()
}
function showStory(){
 const entry=story(s)
 modal(entry.title,'<div class="illustration '+(s.pending.startsWith('f')?'town':age(s)<13?'school':age(s)<18?'town':'work')+'"></div><div class="eyebrow">'+date(s)+' · 小镇来信</div><p class="prose">'+entry.body+'</p>'+entry.choices.map((x,i)=>B('choice '+i,'<b>'+x.label+'</b><span>'+stats[x.skill]+' +5</span>','choice wide')).join(''),true)
}
function showEnding(){
 const e=epilogue(s)
 modal('后日谈 · '+e.title,'<div class="illustration work"></div><div class="eyebrow">'+html(s.name)+' 的手记 · 22 岁冬天</div><p class="prose">'+e.body+'</p><p>'+e.after.split('').map(html).join('')+'</p><div class="tags">'+e.extra.map(t=>'<span>'+t+'</span>').join('')+'</div><p class="subtle">结局已收藏。可以留在这里，或从 23 岁起继续生活，不再触发年龄结局。</p>'+B('onward','继续自由生活','primary wide')+B('home','回到封面','link wide'),true)
}
function showJob(a){
 const b=benefits(s,a),formal=a.kind==='career',current=formal&&s.job===a.id,n=formal?s.work[a.id]:s.part[a.id],rank=grade(n)
 const needs=goalText(s,a),can=ready(s,a),err=blocked(s,a)
 const progress=needs.map(o=>'<div class="requirement"><div>'+I(symbols[o.i],17)+' '+o.label+' '+(o.now>=o.n?'✓':'')+'</div><div class="bar"><i style="width:'+Math.min(100,o.now/o.n*100)+'%;background:'+colors[o.i]+'"></i></div><small>主修：'+courses.filter(c=>c.p===o.i).map(c=>lesson(s,c)).join(' / ')+'</small></div>').join('')
 modal(a.name,'<div class="eyebrow">'+(formal?'正式职业':'课余兼职')+' · '+a.age+' 岁开放</div><p>'+a.desc+'</p>'+progress+'<p class="subtle">'+(formal?(n?ranks[rank]+' · 已上班 '+n+' 次':'入职后保留各职业的工作次数')+(rank<3?' · 第 '+levels[rank+1]+' 次晋升':' · 已满级'):'已兼职 '+n+' 次 · 前五次后每次加薪 4')+'</p><div class="tags"><span>零钱 +'+b.money+'</span><span>体力 −'+b.cost+'</span><span>快乐 '+b.joy+'</span>'+b.gains.map(([i,v])=>'<span>'+stats[i]+' +'+v+'</span>').join('')+'</div>'+(err?'<p class="subtle">'+err+'</p>':'')+(can?B('act '+a.kind+' '+a.id,formal?current?'去上班':s.job==null?'入职并上班':'转职并上班':'去兼职','primary wide',err?'disabled':''):'')+(!formal||s.dream===a.id?'':B('pin '+a.id,'设为我的志愿','outline wide'))+B('lessons','去上课','link wide'))
}
function perform(a){
 const v=act(s,a)
 if(v.err){toast(v.err);return}
 close();save();render()
 if(!s.pending){
   if(v.highlight)modal(v.highlight,'<p>'+a.desc+'</p><p class="subtle">'+v.desc+'</p>'+B('close','记在手记里','primary wide'))
   else toast(v.name+' · '+v.desc)
 }
}
function finish(){
 const final=isFinal(s),rest=3-s.today.length
 if(!final&&!rest){next();return}
 const work=s.job==null?'还没有正式工作，将按伙伴、衣橱和快乐等经历结算。':'当前正式工作：'+careers[s.job].name+'，将结算该职业结局。'
 modal(final?'写下最后一页？':'结束今天？','<p>'+(final?work+' 结局之后可以继续自由生活。':'下一页是 '+date({day:s.day+1})+'。今天还有 '+rest+' 个时段，提前休息可补 '+rest*6+' 点快乐。')+'</p>'+B('next',final?'收好这本手记':'睡个好觉','primary wide')+B('close','再想想','link wide'))
}
function next(){
 const pocket=allowance(s),previous=age(s)
 close();wrap(s)
 if(age(s)!==previous){mode=age(s)>=18?'career':'shift'}
 save();render(true)
 if(!s.ending&&!s.pending)toast(date(s)+' · 体力已恢复'+(pocket?' · 零钱 +'+pocket:''))
}
async function setMusic(){
 try{if(audio.paused){await audio.play();toast('正在播放《晴日慢信》')}else{audio.pause();toast('音乐已暂停')}}catch{toast('没有播放成功，请检查声音后再点一次。')}
}
function updateMusic(){
 music=!audio.paused
 document.querySelectorAll('[data-do="music"]').forEach(b=>b.outerHTML=bgm())
}
audio.addEventListener('playing',updateMusic);audio.addEventListener('pause',updateMusic)
function download(i){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(slotsData[i])],{type:'application/json'}))
 a.href=url;a.download='晴日手记-'+(i+1)+'-'+slotsData[i].day+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
$('file').addEventListener('change',async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value=''
 try{
   if(file.size>1500000)throw Error()
   const data=JSON.parse(await file.text())
   if(!valid(data))throw Error()
   imported=data
   const free=slotsData.findIndex(x=>!x)
   modal('导入手记','<p>'+html(data.name)+' · '+date(data)+'</p><label>选择位置<select id="pickslot">'+slotOptions(free<0?active:free)+'</select></label>'+B('accept','导入','primary wide'))
 }catch{modal('无法导入','<p>请选择从《晴日手记》导出的完整 JSON 存档。你原来的手记没有变化。</p>'+B('saves','返回存档','primary wide'))}
})
document.addEventListener('click',e=>{
 const el=e.target.closest('button[data-do]')
 if(!el||el.disabled)return
 const [cmd,x,y]=el.dataset.do.split(' '),i=Number(x)
 switch(cmd){
 case 'music':setMusic();break
 case 'help':help();break
 case 'saves':saveMenu();break
 case 'new':newGame();break
 case 'close':close();break
 case 'home':close();cover();break
 case 'load':openSave(i);break
 case 'start':acceptSave(fresh($('name').value,+$('dream').value),+$('pickslot').value);break
 case 'export':download(i);break
 case 'import':$('file').click();break
 case 'accept':acceptSave(imported,+$('pickslot').value);break
 case 'overwrite':openSave(i,imported);imported=null;break
 case 'mode':mode=x;render();break
 case 'journal':journal=x;limit=12;render();break
 case 'more':limit+=15;render();break
 case 'tab':
   tab=x;preview=s.wear;render()
   if(innerWidth<800&&document.querySelector('.timebar').getBoundingClientRect().top<0)document.querySelector('.timebar').scrollIntoView({block:'start'})
   break
 case 'choice':{
   const v=choose(s,i);save();render()
   modal('写进手记','<p class="prose">'+v.reply+'</p><p class="subtle">'+v.desc+'</p>'+B('close','继续 '+I('next',16),'primary wide'));break
 }
 case 'detail':showJob(ref(x,+y,s.day));break
 case 'pin':s.dream=i;save();close();tab='course';render(true);toast('志愿已改为 '+careers[i].name);break
 case 'lessons':close();tab='course';render(true);break
 case 'act':perform(ref(x,+y,s.day));break
 case 'preview':preview=i;render();if(document.querySelector('.tryon').getBoundingClientRect().top<0)document.querySelector('.tryon').scrollIntoView({block:'center'});break
 case 'buy':
   if(s.owned.includes(i)){equip(s,i);save();render();toast('已换上「'+outfits[i].name+'」')}
   else if(s.cash<outfits[i].price)toast('还差 '+(outfits[i].price-s.cash)+' 零钱')
   else modal('买下「'+outfits[i].name+'」？','<p>花费 '+outfits[i].price+' 零钱，买好后会直接换上。还剩 '+(s.cash-outfits[i].price)+' 零钱。</p>'+B('confirm '+i,'确认购买','primary wide')+B('close','再看看','link wide'))
   break
 case 'confirm':if(purchase(s,i)){save();close();render();toast('换上了新衣服。'+outfits[i].desc)}break
 case 'end':finish();break
 case 'next':next();break
 case 'onward':close();onward(s);save();render(true);break
 }
})
cover()
