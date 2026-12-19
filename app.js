import {stats,colors,symbols,courses,shifts,careers,outfits,faces,accessories,hairstyles,hairColors,makeups,makeupsFor,makeupStages,makeupStageFor,outfitPeriod,outings,friends,seasons,slots,levels,ranks} from './catalog.js?v=makeupbook'
import {age,endLabel,phase,date,lesson,grade,ref,goalText,ready,fresh,benefits,blocked,act,choose,purchase,equip,allowance,isFinal,isYouthFinal,wrap,onward,valid,migrate,epilogue,questStep,questState,acceptQuest,deliverQuest,isAdult,dayLabel,adultInfo,adultActs,adultAt,adultPreview,event,endingType,careerRecord,freshAdult,companionInfo,companionActs,companionAt,talkCompanion,appearance,styleLook,canBuyOutfit,outfitProblem,scheduleLabel,restPreview,setProject,bounceExhibit,visitBounceExhibit} from './life.js?v=page-turn'
import {finales,adultSeason,adultAction,paths,goals,projectFootprint} from './adulthood.js?v=lifejournal'
import {doll,portrait,icon as I} from './art.js?v=makeupbook'
import {places,keys,quests,townActions,chats,actionAt,actionMeta} from './town.js?v=town2'
import {installGameSound} from './sound.js?v=ramble'
import {companions} from './companions.js?v=story-rich'
import {postcards,cardBy,readAlbum,slotOf,finds,keepCard} from './walks.js?v=ramble'
import {storyArt,storyArtFallback} from './story-art.js?v=storycards'
import {dayPlans} from './day-plans.js?v=bounce-exhibit'

const $=id=>document.getElementById(id)
const app=$('app'),dlg=$('dialog'),audio=$('theme')
const sound=installGameSound(audio)
const html=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const B=(cmd,body,cls='',extra='')=>'<button type="button" data-do="'+cmd+'" class="'+cls+'" '+extra+'>'+body+'</button>'
const label=t=>'aria-label="'+t+'" title="'+t+'"'
const key=i=>'sunny-life.v1.'+i
const read=(k,d=null)=>{try{return JSON.parse(localStorage.getItem(k)??'null')??d}catch{return d}}
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
const rawSlot=i=>{try{return localStorage.getItem(key(i))}catch{return null}}
const slotVersions=[0,1,2].map(rawSlot)
const decodeSlot=raw=>{try{const v=JSON.parse(raw);return valid(v)?migrate(v):null}catch{return null}}
const slotsData=slotVersions.map(decodeSlot)
const unsavedSlots=new Set()
function refreshSlot(i,raw=rawSlot(i)){
 if(raw!==slotVersions[i]){
   slotVersions[i]=raw
   unsavedSlots.delete(i)
   slotsData[i]=decodeSlot(raw)
 }
 return slotsData[i]
}
function refreshSlots(){slotsData.forEach((_,i)=>refreshSlot(i))}
const changedElsewhere=Symbol('changedElsewhere')
const saveCommands=new Set(['act','answer','acceptq','deliverq','choice','pin','style','buy','next','end','onward','bond-later','photo-keep','project-pick','guide-hide','guide-show','bond','bond-go','plan-buddy','start','accept','overwrite','bounce-visit','bounce-exhibit'])
let active=read(key('active'),0)
if(!Number.isInteger(active)||!slotsData[active])active=Math.max(0,slotsData.findIndex(Boolean))
let sessionVersion=null,replacementVersion=null
let s=null,tab='map',mode='shift',journal='notes',limit=12,preview=0,music=false,saveError=false,imported,toastTimer,mustChoose=false
let wardrobeView='clothes',wardrobeFilter='stage',appearanceTab='face',makeupStage=null,makeupTrial=0
let place='school',receipt=null,guidedFlow=false,modalAnchor=null,usingKeyboard=false
let seen=read(key('gallery'),[])
if(!Array.isArray(seen))seen=[]
const navs=[['map','flower','小镇'],['dress','dress','衣橱'],['diary','pen','手记']]
function save(){
 if(rawSlot(active)!==sessionVersion)throw changedElsewhere
 const raw=JSON.stringify(s)
 try{
   localStorage.setItem(key(active),raw)
   slotVersions[active]=sessionVersion=raw
   unsavedSlots.delete(active);saveError=false
 }catch{unsavedSlots.add(active);saveError=true}
 slotsData[active]=JSON.parse(raw)
 put(key('active'),active)
 if(s.ending){
   const latest=read(key('gallery'),[])
   if(Array.isArray(latest))seen=[...new Set([...latest,...seen])]
   if(!seen.includes(s.ending.id)){seen.push(s.ending.id);put(key('gallery'),seen)}
 }
}
function recoverLatest(){
 close()
 if(!openSave(active))cover()
 toast('另一个标签页更新了这本手记，已显示最新进度。这一步没有保存。',true)
}
function toast(message,long=false){
 clearTimeout(toastTimer)
 $('toast').textContent=message
 $('toast').className='on'
 toastTimer=setTimeout(()=>$('toast').className='',long?4800:3300)
}
function pageFocus(){
 const heading=app.querySelector('.world h1,.world h2,.caption h1,.world .board-title h3')
 if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
}
function modal(title,text,required=false){
 if(!dlg.open)modalAnchor=document.activeElement
 mustChoose=required
 dlg.innerHTML='<div class="dialog-in"><div class="modalrow"><h2 id="dialogTitle" tabindex="-1">'+title+'</h2>'+(required?'':B('close',I('close'),'round',label('关闭')))+'</div>'+text+'</div>'
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
 $('dialogTitle').focus({preventScroll:true})
}
function close(){
 if(!dlg.open)return
 mustChoose=false
 const anchor=modalAnchor
 modalAnchor=null
 dlg.close()
 if(usingKeyboard){
   if(anchor?.isConnected)anchor.focus({preventScroll:true})
   else pageFocus()
 }
}
dlg.addEventListener('cancel',e=>{e.preventDefault();if(!mustChoose)close()})
dlg.addEventListener('click',e=>{if(e.target===dlg&&!mustChoose){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}})
const musicIcon=()=>I(music?'music':'muted',18)
const musicLabel=()=>music?'关闭音乐':'开启音乐'
const bgm=()=>B('music',musicIcon(),'round music'+(music?' playing':''),label(musicLabel())+' aria-pressed="'+music+'"')
function top(home=false){
 return '<header class="quiet-header"><div class="brand">'+I('flower',21)+(home?'晴川镇':'晴日手记')+'</div><div class="tools">'+bgm()+B('more-game','更多 <span aria-hidden="true">⋯</span>','quiet-more','aria-haspopup="dialog"')+'</div></header>'
}
function cover(){
 s=null;receipt=null;guidedFlow=false;tab='map';sound.stage('town');window.scrollTo(0,0)
 refreshSlots()
 if(!slotsData[active])active=Math.max(0,slotsData.findIndex(Boolean))
 const last=slotsData[active]
 app.innerHTML='<div class="cover quiet-cover">'+top(true)+'<main class="postcard"><div class="caption"><h1>晴日手记</h1><p>在一座小镇，慢慢长大。</p><div class="cover-buttons">'+(last?B('load '+active,'继续手记 '+I('next'),'primary wide')+'<small>'+html(last.name)+' · '+date(last)+'</small>':B('new','开始游戏 '+I('next'),'primary wide'))+'</div></div></main></div>'
}
function newGame(start='child'){
 refreshSlots()
 const firstFree=slotsData.findIndex(x=>!x)
 modal(start==='adult'?'新建成年手记':'你的手记','<label>想叫什么名字？<input id="name" maxlength="12" value="小晴" autocomplete="off" /></label>'+B('start','翻开第一页 '+I('next'),'primary wide')+
  '<details class="quiet-details new-options"'+(start==='adult'?' open':'')+'><summary>其他开局选项</summary><label>从哪一页开始？<select id="begin"><option value="child">10 岁 · 童年</option><option value="adult" '+(start==='adult'?'selected':'')+'>23 岁 · 成年</option></select></label><label>想试的工作（可以改）<select id="dream">'+careers.map(x=>'<option value="'+x.id+'" '+(x.id===2?'selected':'')+'>'+x.name+'</option>').join('')+'</select></label><label>保存到哪一本？<select id="pickslot">'+slotOptions(firstFree===-1?active:firstFree)+'</select></label></details>')
}
function moreGame(){
 const today=s?'<div class="quiet-more-today"><b>今天的安排</b><p>'+slots.map((x,i)=>x+'：'+(s.today[i]?html(scheduleLabel(s,i)):'还没安排')).join('<br>')+'</p></div>':''
 const links=s?[['tab tasks','star','委托'],['tab profile','heart','角色与数值'],['saves','save','存档与设定'],['help','info','怎么玩'],['home','flower','返回封面']]:
  [['new','flower','新的人生'],['new adult','star','从成年开始'],['saves','save','存档与设定'],['help','info','怎么玩']]
 modal('更多',today+'<div class="quiet-menu">'+links.map(([cmd,ic,n])=>B(cmd,I(ic,18)+'<b>'+n+'</b>'+I('right',15),'quiet-menu-row wide')).join('')+'</div>')
}
const slotOptions=i=>slotsData.map((v,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>第 '+(j+1)+' 本 · '+(v?html(v.name)+' / '+date(v):'空白')+'</option>').join('')
function openSave(i,source){
 const stored=refreshSlot(i)
 if(!source&&!stored)return false
 active=i;sessionVersion=slotVersions[i];s=source||JSON.parse(JSON.stringify(stored));saveError=unsavedSlots.has(i)
 tab='map';mode=age(s)<18?'shift':'career';preview=s.wear;wardrobeView='clothes';wardrobeFilter='stage';appearanceTab='face';makeupStage=null;makeupTrial=0;place='home';journal='notes';receipt=null;guidedFlow=false;limit=12
 if(source)save()
 else put(key('active'),active)
 sound.play('step');close();render(true)
 return true
}
function acceptSave(v,i,confirmAgain=false){
 if(!v||!Number.isInteger(i)||i<0||i>=slotsData.length)return
 const stored=refreshSlot(i)
 if(confirmAgain||stored||slotVersions[i]!==null){
   imported=v;replacementVersion=slotVersions[i]
   const notice=stored?'原有的「'+html(stored.name)+' · '+date(stored)+'」会被覆盖。':slotVersions[i]===null?'这个位置刚变为空白。':'此位置原有的存档会被覆盖。'
   modal('替换第 '+(i+1)+' 本手记？','<p>'+notice+'其他手记不受影响。可先在存档里导出备份。</p>'+B('overwrite '+i,'确定替换','primary wide')+B('close','取消','link wide'))
 }else openSave(i,v)
}
function saveMenu(){
 refreshSlots()
 modal('存档与设定','<p>每次操作都会自动保存到本浏览器。清除网站数据会丢失进度，换设备前请导出。</p>'+slotsData.map((v,j)=>'<div class="save-row"><div class="circle">'+(j+1)+'</div><div class="grow"><strong>'+(v?html(v.name):'空白手记')+'</strong><small>'+(v?date(v)+(v.ending?' · 已结局':''):'还没开始')+'</small></div>'+(v?B('export '+j,'导出','link')+B('load '+j,'读档','pale'):'')+'</div>').join('')+'<div class="pair">'+B('import','导入手记','outline')+B('new','新的人生','primary')+'</div>'+(s?B('home','返回封面','link wide'):'')+sound.settingsHtml()+'<p class="subtle"><a href="./privacy.html" target="_blank" rel="noopener">隐私说明</a></p>')
}
function help(){
 modal('怎么玩','<ol class="quiet-help"><li>先点小镇上方的建议，或者点地图去喜欢的地方。</li><li>一天可以安排三件事。走路、聊天和拍照都不占次数。</li><li>想休息就点「结束今天」，不必把三次用完。</li></ol>'+B('close','回去玩','primary wide')+(s&&s.day<=3&&s.guideHidden?B('guide-show','重新开启起步提示','outline wide'):''))
}
function meter(title,n,icon,tone){
 return '<div class="meter '+tone+'"><div>'+I(icon,16)+title+' <b>'+n+'</b></div><div class="bar" role="meter" aria-label="'+title+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+n+'"><i style="width:'+n+'%"></i></div></div>'
}
function goal(){
 const j=careers[s.dream],req=goalText(s,j),unlock=ready(s,j)
 const goals=req.map(x=>'<span class="'+(x.now>=x.n?'done':'')+'">'+(x.now>=x.n?'✓ ':'')+x.label+'</span>').join('')
 return B('detail career '+j.id,'<b>'+I('star',16)+' '+j.name+'</b><span class="needs">'+(adultInfo(s)?.retired?'已退休':unlock?'可以入职了':goals)+'</span>'+I('right',15),'goal wide')
}
function lifeArt(now){
 return now>=65?'chapter-retired':now>=42?'chapter-midlife':now>=30?'chapter-established':now>=23?'chapter-first':now<13?'school':now<18?'town':'work'
}
function chapterRail(){
 const now=age(s)
 return '<div class="chapter-rail" aria-label="人生阶段">'+[[10,17,'童年求学'],[18,22,'初入社会'],[23,34,'独立生活'],[35,64,'成熟岁月'],[65,200,'退休生活']].map(([a,b,n])=>'<div class="'+(now>=a&&now<=b?'chapter-current':now>b?'chapter-past':'')+'"><small>'+a+(a===65?' 岁起':'–'+b+' 岁')+'</small><b>'+n+'</b></div>').join('')+'</div>'
}
function adultPanel(){
 const a=adultInfo(s)
 if(!a)return ''
 const metrics=[
  ['moon','我的住处',a.home.name+(a.home.level?' · 改善 '+a.home.level+' 级':''),'go home','回家看看'],
  ['star','个人项目',a.project.total?a.project.name+' · '+(a.project.complete?'已完成':a.project.chapter?.name):age(s)<25?'25 岁可选':'还没选方向','project-menu','展开项目'],
  ['heart','身边的人',a.relationship.name+' · 相伴 '+a.relationship.care,'go park','去公园'],
  ['leaf','生活节奏',String(a.rhythm)+' / 100','go stadium','去活动']
 ]
 return '<section class="adult-panel"><div class="adult-panel-head"><div><div class="eyebrow">LIFE IN QINGCHUAN</div><h3>'+html(a.phase)+'</h3></div><span>'+html(dayLabel(s))+'</span></div>'+metrics.map(([ic,label,value,cmd,btn])=>B(cmd,I(ic==='leaf'?'run':ic,18)+'<span><small>'+label+'</small><b>'+html(value)+'</b></span><i>'+btn+'</i>','adult-metric')).join('')+'</section>'
}
function projectMenu(){
 if(!s?.life)return
 if(age(s)<25){modal('个人项目','<p>25 岁时，旧候船室会借给街坊。到那时，可以试一个方向，也可以把这一页留白。</p>'+B('close','记住了','primary wide'));return}
 const p=adultInfo(s).project,chapter=p.chapter
 const active=chapter?.complete?'<p class="prose">'+html(chapter.memory)+'</p>':chapter?'<p class="prose">'+html(chapter.desc)+'</p>'+B('plan-action adult '+chapter.id,'去做 · '+html(chapter.name),'primary wide'):'<p>今天不用选。想开始时，可以做共读站、工作室或带教计划。</p>'
 const cards=paths.slice(1).map((name,i)=>{const id=i+1,progress=s.life.progress[id],locked=id===3&&age(s)<35&&s.life.project!==id;return B('project-pick '+id,'<b>'+html(name)+'</b><span>'+(s.life.project===id?'当前 · ':'')+(locked?'35 岁开放':progress>=goals[id]?'已完成':progress?'保留进度 '+progress+'/'+goals[id]:'还没开始')+'</span>','choice wide',locked||s.life.project===id?'disabled':'')}).join('')
 modal(p.total?p.name:'个人项目',active+'<div class="project-picks"><small>换方向不会清空已经做过的事，不占时段。</small>'+cards+'</div>'+(p.total?B('project-pick 0','把项目暂时放下','link wide'):'')+B('close','合上手记','link wide'))
}
function profile(){
 const coat=outfits[s.wear],scene=lifeArt(age(s))
 const dateText=date(s)
 return '<aside><div class="landscape '+scene+'"><div class="scene-copy"><div class="year">'+phase(s)+' · '+dayLabel(s)+'</div><h2>'+dateText+'</h2><div class="money">'+I('coin',17)+' '+s.cash+' <span>零钱</span></div></div></div><div class="portrait">'+B('tab dress',figure(coat),'avatar',label('去衣橱换装'))+'<div class="body"><div class="name"><strong>'+html(s.name)+'</strong>'+B('tab dress',I('dress',15)+coat.name,'wear')+'</div><div class="meters">'+meter('体力',s.energy,'bolt','energy')+meter('快乐',s.joy,'heart','joy')+'</div></div></div>'+
 '<div class="skills">'+stats.map((x,i)=>'<div style="--tint:'+colors[i]+'">'+I(symbols[i],17)+'<span>'+x+'</span><b>'+s.ability[i]+'</b></div>').join('')+'</div>'+goal()+chapterRail()+adultPanel()+'</aside>'
}
const delta=n=>n>0?'+'+n:''+n
function actionCard(a){
 const work=a.kind==='shift'||a.kind==='career',reason=blocked(s,a)
 return B((work?'detail ':'visitact ')+a.kind+' '+a.id,'<span class="badge">'+I(a.icon,20)+'</span><span class="quiet-action-name"><b>'+html(lesson(s,a))+'</b>'+(reason?'<small>'+html(reason)+'</small>':'')+'</span>'+I('right',14),'quiet-action'+(reason?' quiet-action-limited':''),'style="--color:'+(colors[a.p]||'#9d83ba')+'"')
}
function figure(o,look=appearance(s)){return doll(o,age(s),look)}
const appearanceSections=[
 {id:'face',name:'面容',group:'可选面容',choices:faces},
 {id:'hair',name:'发型',group:'可选发型',choices:hairstyles},
 {id:'hairColor',name:'发色',group:'可选发色',choices:hairColors},
 {id:'makeup',name:'妆容',group:'可选妆容',choices:makeups}
]
function faceStudio(o,look){
 const section=appearanceSections.find(x=>x.id===appearanceTab)||appearanceSections[0]
 const {id:field}=section,actualAge=age(s),actualStage=makeupStageFor(actualAge)
 const current=field==='makeup'?(makeupStages.find(x=>x.id===makeupStage)||actualStage):actualStage
 const sample=current.id!==actualStage.id
 const seenAge=sample?current.age:actualAge,ageName=current.name
 const shown=sample?{...look,makeup:makeupTrial}:look
 const outfit=sample?outfits[current.outfit]:o
 const choices=field==='makeup'?makeupsFor(seenAge):section.choices,choice=choices[shown[field]]
 const ageTabs=field==='makeup'?'<div class="makeup-ages" role="group" aria-label="妆容年龄预览">'+makeupStages.map(item=>
   B('makeup-stage '+item.id,item.name+(item.id===actualStage.id?' · 当前':''),current.id===item.id?'selected':'','aria-pressed="'+(current.id===item.id)+'"')).join('')+'</div>'+
   '<p class="makeup-age-note">'+(sample?'仅预览 '+current.age+' 岁造型，不会改变角色年龄或保存妆容。':'不同年龄有不同妆容，可点上方阶段查看。')+'</p>':''
 const tabs='<div class="appearance-tabs" role="group" aria-label="试妆台分类">'+appearanceSections.map(item=>
   B('appearance-tab '+item.id,item.name,item.id===field?'selected':'','aria-pressed="'+(item.id===field)+'"')).join('')+'</div>'
 return '<section class="face-studio" aria-labelledby="face-studio-label">'+
  '<div class="face-studio-head"><div><div class="eyebrow">PORTRAIT STUDIO</div><h3 id="face-studio-label">试妆台</h3></div><span class="face-tag">'+ageName+' · 近距离预览</span></div>'+tabs+ageTabs+
  '<div class="face-studio-body"><figure class="face-frame"><div class="face-glass" data-life="'+ageName+'">'+portrait(outfit,seenAge,shown)+'</div><figcaption><small>'+(sample?'预览':'当前')+section.name+'</small><b>'+choice.name+'</b></figcaption></figure>'+
  '<div class="face-options" role="group" aria-label="'+section.group+'">'+choices.map(item=>{
   const active=shown[field]===item.id,swatch=item.swatch?'<i class="face-swatch" style="--swatch:'+item.swatch+'"></i>':''
   return B((sample?'makeup-trial':'style '+field)+' '+item.id,'<span class="face-bust" aria-hidden="true">'+portrait(outfit,seenAge,{...shown,[field]:item.id},field==='face'||field==='makeup')+swatch+'</span><span class="face-copy"><b>'+item.name+'</b><small>'+item.detail+'</small></span><span class="face-check" aria-hidden="true">'+(active?I('check',15):'')+'</span>',active?'selected':'','aria-pressed="'+active+'" aria-label="'+item.name+'，'+item.detail+'"')
  }).join('')+'</div></div><p class="face-footer">'+I('info',15)+' 面容、发型、发色和妆容互不覆盖，随时免费调整。</p></section>'
}
const wardrobeSeries=[
 {id:'youth',short:'童年',title:'童年 · 10 岁起',match:o=>o.minAge===10&&!o.classic},
 {id:'adult',short:'成年',title:'成年 · 18 岁起',match:o=>o.minAge===18},
 {id:'mature',short:'熟龄',title:'熟龄 · 45 岁起',match:o=>o.minAge===45},
 {id:'retired',short:'晚年',title:'晚年 · 60 岁起',match:o=>o.minAge===60},
 {id:'classic',short:'经典',title:'经典 · 不限年龄',match:o=>o.classic}
]

function wardrobe(){
 const market=tab==='venue'&&place==='market'
 const look=appearance(s),stage=age(s)<18?'童年系列':age(s)<45?'成年系列':age(s)<60?'熟龄系列':'退休时光'
 const owned=o=>s.owned.includes(o.id)
 const base=outfits[s.wear]
 const current=wardrobeView==='clothes'&&(market||owned(outfits[preview]))?outfits[preview]:base
 const canOwn=owned(current),purchaseReason=outfitProblem(s,current.id),isLocked=!canOwn&&!canBuyOutfit(s,current)
 const ageTip=isLocked?'现在可以先试穿，'+current.minAge+' 岁起可购买。':outfitPeriod(current)+(current.classic?'':'推荐')+' · 换装不消耗时段'
 const styleNames=[faces[look.face].name,accessories[look.accessory].name]
 const switches='<div class="style-tabs" role="group" aria-label="造型分类">'+[['clothes','衣装','dress'],['face','造型','heart'],['accessory','配饰','star']].map(([id,name,icon])=>B('wardrobe-view '+id,I(icon,17)+name,wardrobeView===id?'selected':'','aria-pressed="'+(wardrobeView===id)+'"')).join('')+'</div>'
 const head='<div class="board-title wardrobe-head"><div><div class="eyebrow">晴川造型手记</div><h3>'+(market?'河畔试衣间':'我的衣橱')+'</h3></div><small>'+stage+' · '+s.owned.length+' 套已拥有</small></div>'+switches
 if(wardrobeView==='face')return head+faceStudio(base,look)
 if(wardrobeView==='accessory'){
   const worn=look.accessory
   const now=age(s),suggested=now<18?[1,3]:now<45?[2,4]:[2,4,5]
   const cards='<div class="styling-options accessory" role="group" aria-label="可选配饰">'+accessories.map(item=>
     B('style accessory '+item.id,'<div class="style-thumb">'+figure(base,{...look,accessory:item.id})+'</div><b>'+item.name+'</b><small>'+(worn===item.id?'正在使用':suggested.includes(item.id)?'阶段推荐 · '+item.detail:item.detail)+'</small>',worn===item.id?'chosen':'','aria-pressed="'+(worn===item.id)+'" aria-label="'+item.name+'，'+item.detail+'"')).join('')+'</div>'
   return head+'<div class="tryon dresser-preview"><div class="mirror">'+figure(base)+'</div><div class="fitting"><div class="eyebrow">ACCESSORIES · 配饰</div><h3>'+accessories[worn].name+'</h3><p>'+accessories[worn].detail+'</p><small>点选即换上，无需花钱、不耗时段。</small></div></div>'+cards
 }
 const action=s.wear===current.id?B('buy '+current.id,I('check',16)+' 正在穿','pale','disabled')
   :canOwn?B('buy '+current.id,'换上这套','primary')
   :isLocked?'<div class="locked-fit">'+I('lock',17)+' '+current.minAge+' 岁起可购买</div>'
   :B('buy '+current.id,I('coin',16)+current.price+' 买下并穿上','primary')
 const accessibleBuy=canOwn||isLocked||!purchaseReason?'':'<small class="style-note">还差 '+(current.price-s.cash)+' 零钱</small>'
 const filters=market?'<div class="style-filters" role="group" aria-label="筛选展示的衣装">'+
   [['stage','本年龄'],['all','全部 '+outfits.length+' 套'],['mine','已拥有']].map(([id,name])=>B('closet-filter '+id,name,wardrobeFilter===id?'selected':'','aria-pressed="'+(wardrobeFilter===id)+'"')).join('')+'</div>'
   :'<p class="style-note">过了推荐年龄也可以买、可以穿。'+B('shop','去集市挑新衣 '+I('right',15),'link')+'</p>'
 const itemCard=o=>{
   const has=owned(o),locked=!has&&!canBuyOutfit(s,o)
   const status=s.wear===o.id?'穿着中':has?'已拥有':locked?o.minAge+' 岁起可购':'◇ '+o.price
   const img=figure(o)
   return B('preview '+o.id,'<span class="closet-card-img">'+img+(locked?'<i>'+I('lock',13)+'</i>':'')+'</span><b>'+o.name+'</b><small>'+status+'</small>',(preview===o.id?'chosen ':'')+(locked?'unavailable':''),'aria-pressed="'+(preview===o.id)+'" aria-label="试穿'+o.name+'，'+status+'"')
 }
 const group=(title,list,id='owned')=>list.length?'<section class="outfit-group" id="series-'+id+'"><div class="series-title"><h4 tabindex="-1">'+title+'</h4><span>'+list.length+' 套</span></div><div class="closet">'+list.map(itemCard).join('')+'</div></section>':''
 let catalog
 if(!market||wardrobeFilter==='mine')catalog=group('已经收进行李的衣装',outfits.filter(owned))
 else if(wardrobeFilter==='all')catalog='<div class="series-nav" role="group" aria-label="快速跳到系列">'+wardrobeSeries.map(g=>B('series '+g.id,g.short,'series-link','aria-controls="series-'+g.id+'"')).join('')+'</div>'+wardrobeSeries.map(g=>group(g.title,outfits.filter(g.match),g.id)).join('')
 else{
   const now=age(s)
   const shown=wardrobeSeries.filter(g=>g.id==='classic'||g.id===(now<18?'youth':now<45?'adult':now<60?'mature':'retired'))
   catalog=shown.map(g=>group(g.id==='classic'?g.title:stage,outfits.filter(g.match),g.id)).join('')
   if(age(s)>=60)catalog=group(stage,outfits.filter(o=>o.minAge===60),'retired')+group('熟龄 · 45 岁起',outfits.filter(o=>o.minAge===45),'mature')+group('经典 · 不限年龄',outfits.filter(o=>o.classic),'classic')
 }
 return head+'<div class="tryon dresser-preview"><div class="mirror">'+figure(current)+'</div><div class="fitting"><div class="eyebrow">'+(s.wear===current.id?'今日穿搭':canOwn?'从衣橱试穿':'试衣镜预览')+'</div><h3>'+current.name+'</h3><p>'+current.desc+'</p><small class="style-note">'+ageTip+'</small><small class="style-current">'+styleNames.join(' · ')+'</small>'+action+accessibleBuy+'</div></div>'+filters+catalog
}
const youthTitles=[...careers.map(c=>c.title),'我们的小镇','会走路的衣橱','慢慢生活的人','还没写完的答案']
const endingCount=youthTitles.length+finales.length
function gallery(){
 const row=(id,title,note)=>'<div class="save-row">'+I(seen.includes(id)?'star':'lock',18)+'<b>'+(seen.includes(id)?html(title):'未开启')+'</b><small>'+note+'</small></div>'
 const c=careerRecord(s)
 return '<p>每本手记都能从青年篇继续往后写。已收藏的故事不会因继续游玩而消失。</p>'+
   (c?'<div class="adult-bookmark"><small>这本手记的青年小结</small><b>'+html(c.title)+'</b><p>'+html(c.body)+'</p></div>':'')+
   '<h4>退休后日谈</h4>'+finales.map(f=>row(f.id,f.title,'65 岁')).join('')+
   '<h4>青年篇小结</h4>'+youthTitles.map((title,id)=>row(id,title,careers[id]?.name||'22 岁')).join('')
}
function diary(){
 const notes=s.log.length?s.log.slice(0,limit).map(l=>'<article><small>'+html(l.legacyDate||date(l))+'</small><h4>'+html(l.title)+'</h4><p>'+html(l.body)+'</p></article>').join('')+(s.log.length>limit?B('more','再往前翻','outline wide'):''):'<p>手记还是空白的，去安排今天的第一件事吧。</p>'
 const people=friends.map((f,i)=>'<article><h4>'+f.name+' · 见面 '+s.friends[i]+' 次</h4><p>'+f.tag+'</p><div class="hearts">'+[1,2,3,4,5,6].map(n=>'<span class="'+(s.friends[i]>=n?'lit':'')+'">'+I('heart',20)+'</span>').join('')+'</div><p>'+(s.bonds[i]?'纪念品：'+html(s.bonds[i])+' · ':'')+([1,3,6].find(n=>s.friends[i]<n)?'下段故事：第 '+[1,3,6].find(n=>s.friends[i]<n)+' 次见面':'三段故事已收齐')+'</p>'+B('go '+['stadium','park','park'][i],'去见她','pale')+'</article>').join('')
 const list=journal==='notes'?notes:journal==='friends'?companionJournal()+people:journal==='album'?albumView():gallery()
 return '<div class="board-title"><div class="switch">'+[['notes','日记'],['friends','伙伴'],['album','相册'],['gallery','收藏']].map(([id,n])=>B('journal '+id,n,journal===id?'selected':'')).join('')+'</div></div><div class="journal">'+list+'</div>'
}
function move(next,m='local'){
 if(!places[next])return
 receipt=null;sound.play(next);close();tab='venue';place=next;mode=m;preview=s.wear;if(m==='shop'){wardrobeView='clothes';wardrobeFilter='stage'}render(true)
}
function sign(k,m){
 const v=places[k]
 return B('go '+k,'<span class="pin-icon">'+I(v.icon,19)+'</span><span>'+v.tag+'</span>',m,'style="--x:'+v.x+'%;--y:'+v.y+'%;--pcolor:'+v.color+'" aria-label="进入'+v.name+'"')
}
const townAvatar=(k,size='')=>{
 const v=places[k],[,,color]=v.npc
 return '<div class="npc-avatar '+size+'" style="--pcolor:'+color+';--npc-img:url(assets/npc-'+k+'.webp)" aria-hidden="true"><svg viewBox="0 0 56 56" width="56" height="56"><path d="M8 56q3-18 20-18t20 18z" fill="'+color+'"/><path d="M20 38h16l-1 9-7 7-7-7z" fill="#ffe6ce"/><path d="M12 26C4 19 15 8 28 8s25 10 17 18l-2 14q-6 5-15 0-9 5-15 0z" fill="'+(k==='home'?'#a38473':'#754a41')+'"/><path d="M15 24q10-1 14-8 5 7 12 9v7q-4 13-13 13t-13-13z" fill="#ffe2c9"/><ellipse cx="22" cy="30" rx="2" ry="3" fill="#503630"/><ellipse cx="34" cy="30" rx="2" ry="3" fill="#503630"/><path d="M25 36q3 3 6 0" stroke="#af695f" stroke-width="1.5" fill="none"/><circle cx="18" cy="34" r="2.5" fill="#ed9b91"/><circle cx="38" cy="34" r="2.5" fill="#ed9b91"/>'+(k==='museum'||k==='school'?'<path d="M15 28h12v6H16zM29 28h12l-1 6H29zm-2 1h2" stroke="#895f55" fill="none" stroke-width="1.1"/>':'<path d="M37 12q3-5 5 0-1 4-4 5-6-2-5-5 2-4 4 0z" fill="#ffd1b1"/>')+'</svg></div>'
}
// Opening suggestions and the actual quest share state, including on reload.
function firstStep(){
 if(!s||s.guideHidden||s.day>3||isAdult(s))return null
 const state=questState(s,quests[0])
 return {
  new:['先去见林老师','她有一件小事想请你帮忙。','去见林老师','guide-route'],
  working:['去科技馆做实验','林老师在等你测一测两颗球的弹跳。','开始实验','guide-route'],
  ready:['把记录交给周馆长','实验做完了，交记录不占时间。','去交记录','guide-route']
 }[state]||null
}
function guideRoute(){
 if(!s)return
 const q=quests[0],state=questState(s,q)
 guidedFlow=true
 if(state==='new'){
   move('school')
   modal('林老师有个请求', '<p class="prose">去科技馆测一测两颗球的弹跳，再把记录交给周馆长，好吗？</p>'+B('acceptq 0','好，去科技馆 '+I('right',15),'primary wide')+B('tab map','我先逛一逛','link wide'))
 }
 if(state==='working'){move('museum');actionDetail(ref('town',0,s.day))}
 if(state==='ready'){
   move('museum')
   modal('周馆长来收记录了','<p class="prose">把刚才的弹跳记录交给她，这件事就做完了。</p>'+B('deliverq 0','把记录交给她 '+I('right',15),'primary wide')+B('tab map','稍后再来','link wide'))
 }
}
function quickPath(err){
 if(err.includes('体力不足'))return B('go home','回小屋找地方休息 '+I('right',15),'pale wide')
 if(err.includes('快乐低于'))return B('go park','到公园放松一下 '+I('right',15),'pale wide')
 if(err.includes('今天已排满'))return B('end','安排好了，结束今天 '+I('right',15),'pale wide')
 return ''
}
function receiptLine(){
 if(!receipt||tab!=='venue')return ''
 const {title,summary}=receipt
 return '<div class="action-done"><span class="success-icon">'+I('check',17)+'</span><div><b>'+html(title)+'</b><details class="receipt-details"><summary>查看变化</summary><p>'+html(summary)+'</p></details></div>'+B('receipt-hide',I('close',15),'receipt-hide',label('收起活动记录'))+'</div>'
}
function dayBoard(){
 const step=firstStep()
 const cards=step?[]:dayPlans(s,keys.flatMap(k=>unfound(k)))
 if(s.pending||s.ending)return ''
 const a=cards[0]
 const [title,body,btn,cmd]=step||(!a?['今天想做点什么？','你也可以在镇上慢慢走走。','去公园','go park']:
  a.command==='end'?['今天可以歇一歇','不必把一天排满。','结束今天','end']:
  [a.title,a.body,({quest:'去看看',friend:'去见她',project:'看看下一步',photo:'去拍照',exhibit:'去看我的展台',rest:'去歇一歇',work:'看看岗位',study:'去上课'}[a.kind]||'去看看'),a.command])
 const secondary=step?B('guide-hide','我想自由逛逛','quiet-dismiss'):
  cards[1]&&cards[1].command!==cmd&&cards[1].command!=='end'?'<details class="quiet-alternative"><summary>想做点别的？</summary>'+B(cards[1].command,html(cards[1].title)+I('right',15),'quiet-menu-row wide')+'</details>':''
 return '<section class="quiet-lead" aria-label="建议的下一步"><div><small>'+(step?'刚到小镇':'今天的小提议')+'</small><h2>'+html(title)+'</h2><p>'+html(body)+'</p></div>'+B(cmd,btn+I('right',16),'primary quiet-next')+secondary+'</section>'
}
function townMap(){
 return '<div class="quiet-map-heading"><h1>晴川小镇</h1></div>'+dayBoard()+'<div class="quiet-map-label"><b>也可以随便逛逛</b><small>点地点就能进去</small></div><div class="town-map" role="group" aria-label="晴川小镇地图">'+keys.map(k=>sign(k,'pin')).join('')+'</div>'
}
function strip(){
 const ready=quests.find(q=>questState(s,q)==='ready')
 const remaining=3-s.today.length,when=remaining?slots[s.today.length]+' · 还能做 '+remaining+' 件事':'今天已排满'
 return '<div class="quiet-day"><div><b>'+html(date(s))+'</b><small>'+when+(ready?' · 可去'+html(places[ready.to].name)+'交付':'')+'</small></div>'+B('end',I('moon',16)+endLabel(s),'quiet-end'+(remaining?'':' day-full'))+'</div>'
}
function rambleSeason(){
 return seasons[s.day<52?s.day%4:adultSeason(s.day)]
}
function timeCaption(){
 return ['晨光','午后','傍晚'][slotOf(s)]
}
function unfound(k){
 const a=readAlbum(s)
 return finds(s,k,rambleSeason()).filter(c=>!Object.hasOwn(a,c.id))
}
function photoHotspot(){
 const c=unfound(place)[0]
 return c?B('photo '+c.id,I('camera',18)+' 留张相片','camera-hotspot',label('拍下'+c.title)):''
}
function albumView(){
 const a=readAlbum(s)
 return '<div class="album-head"><h3>四季相册</h3><p>有些日子值得留下一张照片。到了能拍照的地方，会看到「留张相片」。</p></div><div class="album-grid">'+postcards.map(c=>{
   const r=a[c.id]
   return '<article class="album-tile '+(r?'kept':'waiting')+'">'+(r?B('photo '+c.id,'<img src="./assets/walk-'+c.image+'.webp" alt="" loading="lazy">','album-open',label('翻看'+c.title)):'<div class="album-lock">'+I('camera',23)+'<b>'+c.season+'</b></div>')+'<div><small>'+c.season+'天 · '+c.clue+'</small><h4>'+c.title+'</h4><p>'+(r?c.captions[r.tone]:'去到这个地点，留意场景图上的「留张相片」。')+'</p></div></article>'
 }).join('')+'</div>'
}
function openPhoto(id){
 const c=cardBy(id)
 if(!c)return
 const r=readAlbum(s)[id]
 if(!r&&(tab!=='venue'||!unfound(place).some(x=>x.id===c.id)))return
 modal(c.title,'<figure class="photo-frame"><img src="./assets/walk-'+c.image+'.webp" alt=""><figcaption>'+c.season+'天 · '+places[c.place].name+'</figcaption></figure><p class="prose">'+(r?c.captions[r.tone]:c.detail)+'</p>'+(r?'<p class="subtle">收录于 '+date({day:r.day})+'</p>'+B('close','把相片放回去','primary wide'):'<p class="subtle">给今天挑一句话，不耗体力和时段。</p>'+c.captions.map((x,i)=>B('photo-keep '+c.id+' '+i,x+I('camera',16),'choice wide')).join('')))
}
function finishPhoto(id,tone){
 if(tab!=='venue'||!keepCard(s,id,place,rambleSeason(),tone))return
 sound.play('photo');save();render()
 const c=cardBy(id)
 modal('相片收进手记了','<figure class="photo-frame"><img src="./assets/walk-'+c.image+'.webp" alt=""><figcaption>'+places[c.place].name+'</figcaption></figure><p class="prose">'+c.captions[tone]+'</p>'+B('album','翻开相册','primary wide')+B('close','继续散步','link wide'))
}
const companionPicture=id=>({0:'stadium',1:'park',2:'zhixia'}[id]||'park')
const allBuddies=()=>companions.map(c=>companionInfo(s,c.id)).filter(Boolean)
function buddiesAt(k){
 return allBuddies().filter(c=>c.place===k||(c.status==='delivery'&&c.target===k))
}
const keepsakes=o=>(o.mementos||[]).map(m=>'<span class="memento-tag">'+I('star',15)+' '+html(m)+'</span>').join('')
const buddyStatus=o=>({new:'有新话想说',activity:'可以一起做',delivery:'等你回来',wait:'下次再见',done:'回忆已留存'}[o.status]||'聊一会儿')
function companionVenue(){
 const list=buddiesAt(place)
 if(!list.length)return ''
 return '<section class="venue-section companion-venue"><h3>熟悉的身影</h3>'+list.map(o=>B('bond '+o.id,'<img class="buddy-face" src="./assets/npc-'+companionPicture(o.id)+'.webp" alt=""><span class="who"><b>'+html(o.name)+'</b><small>'+html(o.heading||o.title)+'</small></span><span class="speaks">'+buddyStatus(o)+' '+I('right',15)+'</span>','npc-card buddy-card wide')).join('')+'</section>'
}
function companionJournal(){
 const list=allBuddies()
 return '<section class="buddy-journal"><h3>伙伴来信</h3><p>有人在等你，有些约定要留到下一次见面。都不必赶。</p>'+list.map(o=>{
   const next=o.status==='delivery'&&o.target?o.target:o.status==='activity'&&o.target?o.target:o.place
   return '<article class="buddy-note"><img class="buddy-face" src="./assets/npc-'+companionPicture(o.id)+'.webp" alt=""><div><small>'+buddyStatus(o)+' · '+html(o.name)+' · '+o.step+'/'+o.total+' 段</small><h4>'+html(o.title)+'</h4><p>'+html(o.summary)+'</p>'+(o.instruction?'<p class="subtle">'+html(o.instruction)+'</p>':'')+keepsakes(o)+B('go '+next,'去'+places[next].name,'pale')+'</div></article>'
 }).join('')+'</section>'
}
function bondRoute(id){
 const o=companionInfo(s,id)
 if(!o||!['activity','delivery'].includes(o.status)||!places[o.target])return
 move(o.target)
 if(o.status==='activity')actionDetail(o.action)
 else talkWith(id)
}
function talkWith(id){
 if(!s||tab!=='venue')return
 const o=companionInfo(s,id)
 if(!o||!buddiesAt(place).some(x=>x.id===id))return
 sound.play('friend')
 if((o.status==='new'||o.status==='delivery')&&talkCompanion(s,id,place)){
   save();render()
   return
 }
 const dest=o.target&&places[o.target]?o.target:o.place
 const next=o.status==='activity'&&o.action
   ?dest===place?B('visitact bond '+o.action.id,'一起做吧','primary wide'):B('go '+dest,'去'+places[dest].name,'primary wide')
   :o.status==='delivery'&&dest!==place?B('go '+dest,'去'+places[dest].name,'primary wide'):''
 modal(html(o.name)+' · '+html(o.title),'<div class="npc-speaking"><img class="buddy-face" src="./assets/npc-'+companionPicture(o.id)+'.webp" alt=""><div><div class="eyebrow">'+buddyStatus(o)+'</div><p>'+html(o.summary)+'</p></div></div>'+
 (o.instruction?'<p class="subtle">'+html(o.instruction)+'</p>':'')+keepsakes(o)+next+B('close','改天再聊','link wide'))
}
function footprintCard(){
 const f=projectFootprint(s.life,place)
 return f?B('project-footprint','<i>'+I('flower',19)+'</i><span><b>'+html(f.title)+'</b><small>你留下的东西还在这里。可以看看，不耗时段。</small></span>'+I('right',15),'day-plan footprint-card'):''
}
function showFootprint(){
 const f=tab==='venue'&&projectFootprint(s.life,place)
 if(!f)return
 const entry=place==='market' && s.log.find(l=>l.title.endsWith(' · 挂上借阅木牌'))
 const later=entry&&age(entry)<age(s)?'<p>木牌背面多了一行小字，记着谁把书借去了。下面还有一排越写越高的身高刻度。</p>':''
 const memory=entry&&s.free?'<details><summary>翻看 '+html(date(entry))+' 的手记</summary><p>'+html(entry.body)+'</p></details>':''
 modal(f.title,'<div class="eyebrow">'+places[place].name+' · 你留下的小事</div><p class="prose">'+html(f.detail)+'</p>'+later+memory+B('close','在这里再坐一会儿','primary wide'))
}
function bounceCard(){
 const exhibit=bounceExhibit(s)
 if(place!=='museum'||!exhibit?.open)return ''
 return '<section class="bounce-plaque" aria-label="窗边的弹跳展台"><span class="bounce-icon" aria-hidden="true">● <i>●</i></span><div><b>窗边的弹跳展台</b><small>实验记录：'+html(s.name)+'</small></div>'+B('bounce-exhibit',exhibit.seen?'再看看':'看展台','pale')+'</section>'
}
function seeBounce(){
 if(tab!=='venue'||place!=='museum'||s.pending||s.ending||!bounceExhibit(s)?.open)return
 if(visitBounceExhibit(s,place)){save();render()}
 modal('窗边的弹跳展台','<p class="prose">两颗球、一把旧尺子，旁边是你写的记录。馆长把一块新木牌摆在窗台上：<strong>实验记录：'+html(s.name)+'</strong>。</p>'+
 '<div class="bounce-demo" aria-hidden="true"><svg viewBox="0 0 300 144" width="300" height="144"><path d="M26 31H274" stroke="#987960" stroke-dasharray="4 5"/><path d="M34 118H266" stroke="#806452" stroke-width="3"/><path d="M147 24v94m0-76h10m-10 20h10m-10 20h10m-10 20h10" stroke="#ad8b62" stroke-width="2" fill="none"/><circle class="cork" cx="88" cy="31" r="11" fill="#aa6143"/><circle class="rubber" cx="213" cy="31" r="11" fill="#5a8b79"/></svg><small>软木球 <span>橡胶球</span></small></div>'+
 '<p id="bounce-result" class="prose" aria-live="polite">窗边两个孩子还在争论哪颗弹得高。他们把球举到同一条线，转过头等你喊开始。</p>'+B('bounce-release','一起放手','primary wide')+B('close','继续在馆里走走','link wide'))
}
function releaseBounce(){
 const demo=dlg.querySelector('.bounce-demo'),result=$('bounce-result')
 if(!demo||!result)return
 demo.classList.remove('bouncing');void demo.offsetWidth;demo.classList.add('bouncing')
 const first=result.dataset.played!=='yes'
 result.dataset.played='yes'
 result.textContent=first?'橡胶球弹得更高。靠窗的小孩把尺子扶正：“再试一回吧。这次我来记。”':'两颗球从同样的高度落下，橡胶球又弹得更高。小孩低头，在纸上添了第二道小小的刻痕。'
 dlg.querySelector('[data-do="bounce-release"]').textContent='再放一次'
}
function scene(){
 const v=places[place],loc=actionMeta(place).concat(v.groups),mature=isAdult(s),activities=mature?adultActs(s).filter(a=>a.place===place):[]
 const jobs=place==='market'&&mode==='jobs'
 const shop=place==='market'&&mode==='shop'
 const partnerActs=companionActs(s,place)
 const localTasks=quests.filter(q=>(q.from===place&&questState(s,q)==='new')||(q.to===place&&questState(s,q)==='ready'))
 const marketButtons=place==='market'?'<div class="venue-tour">'+[['local','集市街角'],['shop','服装店'],['jobs','招聘板']].map(([id,n])=>B('market '+id,n,mode===id?'selected':'')).join('')+'</div>':''
 const stars=place==='museum'?'<section class="observatory-call"><div><small>星光科技馆 · 图形挑战</small><b>把打乱的星空接起来</b></div>'+B('observatory',I('star',17)+' 星图修复 · 三关小游戏','pale')+'</section>':''
 const partnerCards=partnerActs.length?'<section class="venue-section friend-venue"><h3>和伙伴一起做</h3><div class="actions">'+partnerActs.map(actionCard).join('')+'</div></section>':''
 const adultCards=activities.length?'<section class="venue-section"><h3>成年生活</h3><div class="actions">'+activities.map(actionCard).join('')+'</div></section>':''
 const event=loc.map(([title,kind,list])=>'<section class="venue-section"><h3>'+title+'</h3><div class="actions">'+list.map(i=>actionCard(ref(kind,i,s.day))).join('')+'</div></section>').join('')
 const post=jobs?'<section class="venue-section"><h3>集市招聘板</h3><p class="hint">16 岁可兼职，18 岁可入职。点击岗位看要求，合适的话再去它所在的地方。</p><h4>兼职摊位</h4><div class="actions">'+shifts.map(actionCard).join('')+'</div><h4>正式工作</h4><div class="actions">'+careers.map(actionCard).join('')+'</div></section>':''
 const q=localTasks.find(q=>questState(s,q)==='ready')??localTasks[0]
 const working=quests.find(q=>questState(s,q)==='working'&&actionAt(...q.needs[questStep(s,q)-1])===place)
 const buddy=buddiesAt(place).find(o=>['new','delivery'].includes(o.status))
 const defaults={home:['play',0,'在沙发上歇一会儿'],park:['play',1,'沿河散散步'],school:['course',0,'上一堂课'],stadium:['course',2,'去跑跑步'],museum:['town',0,'试一个小实验']}
 const d=defaults[place],a=d&&ref(d[0],d[1],s.day)
 const next=working?.needs[questStep(s,working)-1]
 const featured=q?B('task '+q.id,questState(s,q)==='ready'?'交回「'+html(q.item)+'」':'听听'+html(v.npc[0])+'的请求','primary wide'):
   next?B('visitact '+next.join(' '),'接着做「'+html(working.title)+'」','primary wide'):
   buddy?B('bond '+buddy.id,'去找'+html(buddy.name)+'聊聊','primary wide'):
   a&&!blocked(s,a)?B('visitact '+d[0]+' '+d[1],d[2],'primary wide'):
   B('npc '+place,'和'+html(v.npc[0])+'聊聊','primary wide')
 const other='<details class="quiet-details venue-options"><summary>看看这里还能做什么</summary><div class="quiet-venue-extra">'+B('npc '+place,'和'+html(v.npc[0])+'聊聊','quiet-menu-row wide')+companionVenue()+partnerCards+stars+adultCards+event+'</div></details>'
 return '<div class="venue-head">'+B('tab map',I('left',16)+'回小镇','quiet-back')+'</div><div class="venue-art '+(mature&&place==='home'?lifeArt(age(s)):v.art)+'" style="--pcolor:'+v.color+'"><div><h1>'+v.name+'</h1></div>'+photoHotspot()+'</div><p class="venue-intro">'+((mature&&place==='home')?'这间小屋会一点点变成你想要的样子。':v.desc)+'</p>'+receiptLine()+marketButtons+(shop?wardrobe():jobs?post:footprintCard()+bounceCard()+'<div class="quiet-venue-lead">'+featured+'</div>'+other)
}
function questTile(q,full=false){
 const k=questState(s,q),step=questStep(s,q),ready=k==='ready',done=k==='done',future=k==='locked'
 const state=k==='new'?'未接取':k==='working'?(step-1)+'/'+q.needs.length+' 步':k==='ready'?'待交付':k==='done'?'已完成':q.age+' 岁开放'
 const where=k==='new'?q.from:k==='working'?actionAt(...q.needs[step-1]):q.to
 return B('task '+q.id,'<span class="task-mark '+k+'">'+I(done?'check':future?'lock':ready?'star':'pen',16)+'</span><span class="task-name"><b>'+q.title+'</b><small>'+(future?places[q.from].name:places[where].name)+'</small></span><span class="task-pill '+k+'">'+state+'</span>','quest-tile '+(full?'full':'wide'))
}
function allTasks(){
 const count=quests.filter(q=>questState(s,q)==='done').length
 const list=[...quests].sort((a,b)=>['ready','working','new','locked','done'].indexOf(questState(s,a))-['ready','working','new','locked','done'].indexOf(questState(s,b)))
 return '<div class="maphead"><div><div class="eyebrow">POCKET NOTEBOOK · 今日随身</div><h1>口袋任务本</h1><p>在镇上接委托，亲手完成，再把成果交回去。</p></div><b class="task-count">'+count+' / '+quests.length+'</b></div><div class="task-grid">'+list.filter(q=>['ready','working'].includes(questState(s,q))).map(q=>questTile(q,true)).join('')+'</div><details class="quiet-details"><summary>看看其他委托</summary><div class="task-grid">'+list.filter(q=>!['ready','working'].includes(questState(s,q))).map(q=>questTile(q,true)).join('')+'</div></details>'
}
function questDetail(q){
 const k=questState(s,q),step=questStep(s,q),ready=k==='ready'
 const where=ready?q.to:k==='working'?actionAt(...q.needs[step-1]):q.from
 const [money,skill,joy]=q.reward
 const list=q.needs.map(([type,id],i)=>{
   const a=ref(type,id,s.day)
   return '<li class="'+(step>i+1?'check':'')+'"><span>'+I(step>i+1?'check':'right',15)+lesson(s,a)+'</span><small>'+places[actionAt(type,id)].name+'</small></li>'
 }).join('')
 const onsite=tab==='venue'&&place===where
 const verbs=k==='new'?['acceptq','答应帮忙']:ready?['deliverq','交出「'+q.item+'」']:null
 modal(q.title,'<div class="eyebrow">镇民委托 · '+(k==='done'?'已收到回执':ready?'待交付':k==='locked'?q.age+' 岁开放':k==='working'?'进行中':'可接取')+'</div><p class="prose">'+(k==='done'?q.done:q.intro)+'</p><details class="quiet-details"><summary>查看步骤和奖励</summary><ul class="task-steps">'+list+'<li class="'+(k==='done'?'check':'')+'"><span>'+I(k==='done'?'check':'star',15)+'交付 '+q.item+'</span><small>'+places[q.to].npc[0]+'</small></li></ul><div class="tags"><span>零钱 +'+money+'</span><span>'+stats[skill]+' +5</span><span>快乐 +'+joy+'</span></div></details>'+(k==='locked'||k==='done'?'':onsite&&verbs?B(verbs[0]+' '+q.id,verbs[1],'primary wide'):B('go '+where,(ready?'去交付 · ':k==='new'?'去找 '+places[where].npc[0]+' · ':'前往下一站 · ')+places[where].name,'primary wide')))
}
function handleQuest(q,delivery){
 if(tab!=='venue')return
 const d=delivery?deliverQuest(s,q,place):acceptQuest(s,q,place)
 if(!d)return
 sound.play(delivery?'reward':'success');save();render()
 if(!delivery&&guidedFlow&&q.id===0){move('museum');actionDetail(ref('town',0,s.day));return}
 if(delivery)modal('收到手写回执','<div class="eyebrow">委托完成 · '+q.title+'</div><p class="prose">'+q.done+'</p>'+(q.id===0?'<p class="subtle">周馆长把你的记录夹在桌边：「明天再来，我想把它摆给大家看。」</p>':'')+'<p class="task-progress">'+d+'</p>'+(guidedFlow&&q.id===0?B('tab map','回小镇看看 '+I('next',16),'primary wide'):B('close','收进手记 '+I('check',17),'primary wide')))
 else {
   const next=actionAt(...q.needs[0])
   modal('接下委托','<p class="prose">'+q.intro+'</p>'+B('go '+next,'去做第一步 · '+places[next].name,'primary wide')+B('close','晚一点去','link wide'))
 }
}
function residentLine(k){
 const today=timeCaption(), season=rambleSeason(), done=quests.filter(q=>q.to===k&&questState(s,q)==='done').at(-1)
 const footprint=projectFootprint(s.life,k)
 if(footprint&&s.day%2===1)return footprint.voice
 if(done&&s.day%2===0)return '我还记得你送来的「'+done.item+'」。有些小事，后来帮了大忙。'
 if(s.energy<=24)return '先坐一会儿吧。'+(k==='home'?'沙发那边是暖的。':'今天没做完的事，过些时候也还在。')
 if(s.free&&k==='home')return '不用看钟。把窗打开一点，听听小镇今天说什么。'
 const greetings={
   school:{晨光:'早呀，黑板是空的。今天有没有什么想试一试？',午后:'粉笔放在窗边了。窗户开着，别让练习本飞走。',傍晚:'走廊的灯刚亮。明天再来答不出来的问题，也可以。'},
   stadium:{晨光:'跑道刚晒暖，要不要先走一圈？',午后:'坐坐再跑吧。看台上这半边刚好有阴凉。',傍晚:'那盏灯亮了就算最后一圈。你不用跟谁比。'},
   museum:{晨光:'我刚擦好透镜。今天先把一个问号带进来？',午后:'日光照到桌上了。现在看三棱镜正合适。',傍晚:'穹顶一会儿就要暗下来，星星要等眼睛习惯它。'},
   market:{晨光:'第一炉刚好出炉。来，我把最歪的一只留给你。',午后:'正忙到差一点把账本拿去和面。坐一会儿再走。',傍晚:'第一盏灯挂上去了。你看，河里也多了一盏。'},
   park:{晨光:'今天风很轻，连最靠河的风铃都还没响。',午后:'坐在这边吧。光一会儿会从你鞋尖上过去。',傍晚:'刚才看到一束灯影。我还没决定要不要把它画下来。'},
   home:{晨光:'壶里的水还是热的。出门之前，记得尝一口。',午后:'把包随便放。屋里今天没有一件急事。',傍晚:'不管今天去了哪里，锅里都给你留了一口热的。'}
 }
 if(season==='冬'&&k==='market'&&s.day%2)return '手指冷就先靠一下炉子。栗子要剥慢一点才不会散。'
 return greetings[k]?.[today]||'给你留了一个位置。想坐一会儿吗？'
}
function talk(k){
 if(!places[k]||tab!=='venue'||k!==place)return
 const v=places[k]
 const local=quests.filter(q=>q.from===k&&questState(s,q)==='new'||q.to===k&&questState(s,q)==='ready')
 modal(v.npc[0],'<div class="npc-speaking">'+townAvatar(k)+'<div><div class="eyebrow">'+v.npc[1]+'</div><p>'+html(residentLine(k))+'</p></div></div>'+local.map(q=>questTile(q)).join('')+chats[k].map(([text],i)=>B('reply '+k+' '+i,text+I('right',16),'choice wide')).join(''))
}
function reply(k,i){
 modal(places[k].npc[0],'<div class="npc-speaking">'+townAvatar(k)+'<p class="prose">'+chats[k][i][1]+'</p></div>'+B('npc '+k,'继续聊聊','primary wide')+B('close','在这里转转','link wide'))
}
function actionLocation(a){return a.kind==='bond'?companionAt(a.id):a.kind==='adult'?adultAt(a.id,s.life):actionAt(a.kind,a.id)}
function actionDetail(a){
 if(!a||tab!=='venue'||actionLocation(a)!==place)return
 a=adultAction(s.life,a)
 const err=blocked(s,a),b=benefits(s,a),v=places[place],quiz=a.kind==='town'
 const reward='<div class="tags">'+[...b.gains.map(([i,p])=>stats[i]+' +'+p),b.money?'零钱 '+delta(b.money):null,b.cost?'体力 '+delta(-b.cost):null,b.joy?'快乐 '+delta(b.joy):null,...(b.extras||[])].filter(Boolean).map(t=>'<span>'+t+'</span>').join('')+'</div>'
 modal(lesson(s,a),'<div class="eyebrow">'+v.name+' · '+(slots[s.today.length]||'今日已满')+'</div><p class="prose">'+(quiz?a.question:a.desc)+'</p>'+(err?'<p class="task-progress">'+err+'</p>'+quickPath(err):quiz?a.options.map((t,i)=>B('answer '+a.id+' '+i,(i+1)+'. '+t,'choice wide')).join(''):B('act '+a.kind+' '+a.id,a.kind==='course'?'开始上课':a.kind==='bond'?'帮她做这件事':a.friend!=null?'一起出发':'就做这件事','primary wide'))+(!(guidedFlow&&a.kind==='town'&&a.id===0)?'<details class="quiet-details activity-effects"><summary>查看这项活动的影响</summary>'+reward+'</details>':''))
}
function answer(a,i){
 if(!a||tab!=='venue'||actionAt(a.kind,a.id)!==place||blocked(s,a))return
 if(i!==a.answer){sound.play('blocked');modal('再想一想','<p class="prose">'+a.why+'</p><p class="subtle">答错不消耗时段，换个答案再试一次。</p>'+B('visitact town '+a.id,'再试一次','primary wide'));return}
 const v=act(s,a)
 sound.play('success');receipt={title:v.name+' · 已完成',summary:v.desc};save();render()
 modal(guidedFlow&&a.id===0?'实验做完了':'实验成功 · '+a.name,'<p class="prose">'+a.why+'</p>'+(guidedFlow&&a.id===0&&questState(s,quests[0])==='ready'?B('guide-route','把记录交给周馆长 '+I('next',16),'primary wide'):'<p>'+a.desc+'</p><p class="subtle">'+v.desc+'</p>'+v.progress.map(t=>'<p class="task-progress">'+t+'</p>').join('')+B('close','收进手记','primary wide')))
}
function currentView(){
 return tab==='map'?townMap():tab==='venue'?scene():tab==='profile'?profile():tab==='tasks'?allTasks():tab==='dress'?wardrobe():diary()
}

function render(reset=false){
 if(!s)return cover()
 sound.stage((s.free||adultInfo(s)?.retired)?'retired':slotOf(s)===2?'evening':isAdult(s)?'adult':'town')
 const pos=window.scrollY
 const focusCommand=usingKeyboard&&app.contains(document.activeElement)?document.activeElement?.dataset.do:null
 app.innerHTML='<div class="game town-game quiet-game" data-hour="'+slotOf(s)+'" data-season="'+rambleSeason()+'">'+top()+(saveError?'<div class="warning">此浏览器无法自动存档，请在设定里导出手记。</div>':'')+'<main class="towndesk">'+strip()+'<section class="world">'+currentView()+'</section><nav aria-label="游戏菜单">'+navs.map(([id,icon,n])=>B('tab '+id,I(icon,19)+n,tab===id||tab==='venue'&&id==='map'?'selected':'','aria-pressed="'+(tab===id||tab==='venue'&&id==='map')+'"')).join('')+'</nav></main></div>'

 if(reset)window.scrollTo(0,0)
 else if(pos)window.scrollTo(0,pos)
 if(s.pending)showStory()
 if(s.ending)showEnding()
 if(usingKeyboard&&!dlg.open){
   const previous=focusCommand&&!reset?Array.from(app.querySelectorAll('button[data-do]')).find(b=>b.dataset.do===focusCommand&&!b.disabled&&b.getClientRects().length):null
   if(previous)previous.focus({preventScroll:true})
   else if(reset||focusCommand)pageFocus()
 }
}
function showStory(){
 const entry=event(s)
 if(!entry)return
 const c=entry.companion===undefined?null:companions.find(x=>x.id===entry.companion)
 const art=storyArt(s.pending,entry.place,lifeArt(age(s)))
 const friend=c?'<div class="story-friend"><img class="buddy-face" src="./assets/npc-'+companionPicture(c.id)+'.webp" alt=""><div><div class="eyebrow">'+(entry.delivery?'把约定完成':'伙伴故事')+'</div><b>'+html(c.name)+'</b></div></div>':''
 modal(html(entry.title),friend+'<img class="story-image" alt="'+html(art.alt)+'" hidden><div class="eyebrow">'+date(s)+' · '+(c?'晴川来信':'小镇来信')+'</div><p class="prose">'+html(entry.body)+'</p>'+entry.choices.map((x,i)=>B('choice '+i,'<b>'+html(x.label)+'</b><span>'+html(x.hint||stats[x.skill]+' +5')+'</span>','choice wide')).join('')+(c?B('bond-later','晚一点再聊','link wide'):B('home','稍后读 · 回封面','link wide')),true)
 const img=dlg.querySelector('.story-image')
 img.addEventListener('load',()=>{img.hidden=false},{once:true})
 img.addEventListener('error',()=>{
   if(img.getAttribute('src')===storyArtFallback){img.remove();return}
   img.alt=''
   img.src=storyArtFallback
 })
 img.src=art.src
}
function showEnding(){
 const e=epilogue(s),youth=endingType(s)==='youth'
 modal((youth?'青年篇小结 · ':'退休后日谈 · ')+html(e.title),'<div class="illustration '+(youth?'work':'chapter-retired')+'"></div><div class="eyebrow">'+html(s.name)+' 的手记 · '+date(s)+'</div><p class="prose">'+html(e.body)+'</p><p>'+html(e.after||'')+'</p><div class="tags">'+e.extra.map(t=>'<span>'+html(t)+'</span>').join('')+'</div><p class="subtle">'+(youth?'这段青年经历已收藏。你可以从 23 岁继续，写接下来的几十年。':'人生手记已收藏。退休不是停止，你仍然可以回镇上度过自己的日子。')+'</p>'+B('onward',youth?'翻到 23 岁 · 继续成年篇':'继续退休生活','primary wide')+B('home','回到封面','link wide'),true)
}
function showJob(a){
 const b=benefits(s,a),formal=a.kind==='career',current=formal&&s.job===a.id,n=formal?s.work[a.id]:s.part[a.id],rank=grade(n)
 const needs=goalText(s,a),can=ready(s,a),err=blocked(s,a),destination=actionAt(a.kind,a.id),onsite=tab==='venue'&&place===destination
 const progress=needs.map(o=>'<div class="requirement"><div>'+I(symbols[o.i],17)+' '+o.label+' '+(o.now>=o.n?'✓':'')+'</div><div class="bar"><i style="width:'+Math.min(100,o.now/o.n*100)+'%;background:'+colors[o.i]+'"></i></div><small>主修：'+courses.filter(c=>c.p===o.i).map(c=>lesson(s,c)).join(' / ')+'</small></div>').join('')
 modal(a.name,'<div class="eyebrow">'+(formal?'正式职业':'课余兼职')+' · '+a.age+' 岁开放</div><p>'+a.desc+'</p>'+progress+'<p class="subtle">'+(formal?(n?ranks[rank]+' · 已上班 '+n+' 次':'入职后保留各职业的工作次数')+(rank<3?' · 第 '+levels[rank+1]+' 次晋升':' · 已满级'):'已兼职 '+n+' 次 · 前五次后每次加薪 4')+'</p><div class="tags"><span>零钱 +'+b.money+'</span><span>体力 −'+b.cost+'</span><span>快乐 '+b.joy+'</span>'+b.gains.map(([i,v])=>'<span>'+stats[i]+' +'+v+'</span>').join('')+'</div>'+(err?'<p class="subtle">'+err+'</p>'+quickPath(err):'')+(!onsite&&destination?B('go '+destination,'前往'+places[destination].name,'primary wide'):can?B('act '+a.kind+' '+a.id,formal?current?'去上班':s.job==null?'入职并上班':'转职并上班':'去兼职','primary wide',err?'disabled':''):'')+(!formal||s.dream===a.id?'':B('pin '+a.id,'设为我的志愿','outline wide'))+B('lessons','去上课','link wide'))
}
function perform(a){
 if(!a||tab!=='venue'||actionLocation(a)!==place)return
 const v=act(s,a)
 if(v.err){sound.play('blocked');toast(v.err);return}
 sound.play(benefits(s,a).money>0?'reward':'success');receipt={title:v.name+' · 已完成',summary:v.desc};close();save();render()
 if(s.pending&&v.progress.length)toast(v.progress.join(' · '),true)
 if(!s.pending){
   if(v.highlight||v.progress.length)modal(v.highlight||'委托进度','<p>'+html(v.story)+'</p><p class="subtle">'+v.desc+'</p>'+v.progress.map(t=>'<p class="task-progress">'+t+'</p>').join('')+(a.kind==='bond'?B('bond-go '+a.companion,'回去把成果交给她 '+I('next',16),'primary wide')+B('close','先在这儿看看','link wide'):B('close','记在手记里','primary wide')))
   else toast(v.name+' · '+v.desc)
 }
}
function finish(){
 const final=isFinal(s),youth=isYouthFinal(s),rest=restPreview(s)
 if(!final&&!rest.free){next();return}
 const preview=final&&!youth?epilogue(s):null
 const review=preview?'<div class="adult-bookmark"><small>这次主要写</small><h4>'+html(preview.title)+'</h4><p>'+html(preview.extra.join(' · '))+'</p>'+(preview.after?'<p>也会记下 · '+html(preview.after)+'</p>':'')+'<small>放下项目，完成过的经历仍在。</small>'+B('project-menu','回去整理项目','link wide')+'</div>':''
 const work=s.job==null?'不需要先找到正式工作，也可以翻到人生下一篇。':'你的青年职业经历会留在手记里。'
 const recap=s.today.length?'<ul class="day-recap" aria-label="今天做过的事">'+s.today.map((_,i)=>'<li><small>'+slots[i]+'</small><b>'+html(scheduleLabel(s,i))+'</b></li>').join('')+'</ul>':''
 const details=final?'':'<details class="quiet-details"><summary>查看休息后的变化</summary><div class="tags rest-tags"><span>体力恢复至 '+rest.energy+'</span>'+(rest.joy?'<span>快乐 +'+rest.joy+'</span>':'')+(rest.pocket?'<span>零钱 +'+rest.pocket+'</span>':'')+(rest.rhythm?'<span>生活节奏 +'+rest.rhythm+'</span>':'')+'</div></details>'
 modal(final?(youth?'写下青年篇小结？':'写下退休后记？'):'把今天收进手记？','<p>'+(final?(youth?work+' 下一章从 23 岁开始。':'今天的选择也会记入回顾，之后还可以继续退休生活。'):'接下来是 '+date({day:s.day+1})+'。剩下的 '+rest.free+' 个时段可以留给休息。')+'</p>'+review+B('next',final?(youth?'写下小结':'收好人生手记'):'睡个好觉','primary wide')+recap+details+B('close','再想想','link wide'))
}
function next(){
 const pocket=allowance(s),previous=age(s)
 sound.play('page');close();wrap(s);tab='map';receipt=null;guidedFlow=false
 if(age(s)!==previous){mode=age(s)>=18?'career':'shift'}
 save();render(true)
 if(!s.ending&&!s.pending)toast(date(s)+' · 体力恢复至 '+s.energy+(pocket?(s.free?' · 退休生活费 +':' · 零钱 +')+pocket:''))
}
async function setMusic(){
 try{const playing=await sound.toggleMusic();toast(playing?'音乐已开启':'音乐已暂停')}catch{toast('没有播放成功，请检查声音后再点一次。')}
}
function updateMusic(){
 music=!audio.paused
 // Keep the button itself: replacing it on playback events drops keyboard focus.
 document.querySelectorAll('[data-do="music"]').forEach(b=>{
   b.classList.toggle('playing',music)
   b.setAttribute('aria-pressed',String(music))
   b.setAttribute('aria-label',musicLabel())
   b.title=musicLabel()
   b.innerHTML=musicIcon()
 })
}
audio.addEventListener('playing',updateMusic);audio.addEventListener('pause',updateMusic)
function download(i){
 if(!refreshSlot(i)){saveMenu();toast('这本手记已不在此位置。');return}
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(slotsData[i])],{type:'application/json'}))
 a.href=url;a.download='晴日手记-'+(i+1)+'-'+slotsData[i].day+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
$('file').addEventListener('change',async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value=''
 try{
   if(file.size>1500000)throw Error()
   const data=JSON.parse(await file.text())
   if(!valid(data))throw Error()
   imported=migrate(data)
   refreshSlots()
   const free=slotsData.findIndex(x=>!x)
   modal('导入手记','<p>'+html(data.name)+' · '+date(imported)+'</p><label>选择位置<select id="pickslot">'+slotOptions(free<0?active:free)+'</select></label>'+B('accept','导入','primary wide'))
 }catch{modal('无法导入','<p>请选择从《晴日手记》导出的完整 JSON 存档。你原来的手记没有变化。</p>'+B('saves','返回存档','primary wide'))}
})
document.addEventListener('keydown',()=>{usingKeyboard=true},true)
document.addEventListener('pointerdown',()=>{usingKeyboard=false},true)
document.addEventListener('click',e=>{
 const el=e.target.closest('button[data-do]')
 if(!el||el.disabled)return
 const [cmd]=el.dataset.do.split(' ')
 if(!saveCommands.has(cmd)){dispatch(el);return}
 // Keep the version check and write in one origin-wide lock where supported.
 // Recheck the slot inside the lock: a visible button may belong to an older copy.
 const run=()=>{
   if(!el.isConnected||el.disabled)return
   try{
     if(s&&!['start','accept','overwrite'].includes(cmd)&&rawSlot(active)!==sessionVersion)throw changedElsewhere
     dispatch(el)
   }catch(error){
     if(error!==changedElsewhere)throw error
     recoverLatest()
   }
 }
 if(navigator.locks?.request)navigator.locks.request('sunny-life.v1.saves',run).catch(error=>console.error(error))
 else run()
})
function dispatch(el){
 const [cmd,x,y]=el.dataset.do.split(' '),i=Number(x)
 switch(cmd){
 case 'music':setMusic();break
 case 'more-game':moreGame();break
 case 'help':help();break
 case 'guide-hide':s.guideHidden=true;guidedFlow=false;save();render();if(usingKeyboard)pageFocus();break
 case 'guide-show':delete s.guideHidden;save();close();tab='map';render(true);break
 case 'guide-route':guideRoute();break
 case 'bounce-visit':if(bounceExhibit(s)?.open){move('museum');seeBounce()}break
 case 'bounce-exhibit':seeBounce();break
 case 'bounce-release':releaseBounce();break
 case 'project-menu':projectMenu();break
 case 'project-footprint':showFootprint();break
 case 'project-pick':if(setProject(s,i)){save();render();projectMenu()}break
 case 'plan-action':{
   const a=s&&ref(x,+y,s.day),where=a&&actionLocation(a)
   if(where){move(where);actionDetail(a)}
   break
 }
 case 'plan-resident':if(places[x]){move(x);talk(x)}break
 case 'plan-buddy':{
   const c=s&&companionInfo(s,i)
   if(c){move(c.status==='new'?c.place:c.target);if(c.status==='activity')actionDetail(c.action);else talkWith(i)}
   break
 }
 case 'plan-photo':{
   const c=cardBy(x)
   if(c&&unfound(c.place).some(p=>p.id===x)){move(c.place);openPhoto(x)}
   break
 }
 case 'receipt-hide':receipt=null;render();if(usingKeyboard)pageFocus();break
 case 'saves':saveMenu();break
 case 'new':newGame(x);break
 case 'close':close();break
 case 'home':close();cover();break
 case 'load':if(!openSave(i)){close();cover();toast('这本手记已不在此位置。')}break
 case 'start':acceptSave(($('begin').value==='adult'?freshAdult:fresh)($('name').value,+$('dream').value),+$('pickslot').value);break
 case 'export':download(i);break
 case 'import':$('file').click();break
 case 'accept':acceptSave(imported,+$('pickslot').value);break
 case 'overwrite':
   if(rawSlot(i)!==replacementVersion){acceptSave(imported,i,true);toast('这本手记刚更新，请核对后再替换。',true)}
   else {openSave(i,imported);imported=null}
   break
 case 'mode':mode=x;render();break
 case 'go':guidedFlow=false;move(x);break
 case 'jobboard':move('market','jobs');break
 case 'observatory':import('./observatory.js?v=ramble').then(m=>m.openObservatory({onCue:kind=>sound.play(kind)})).catch(()=>toast('星图暂时没能打开，请重试。'));break
 case 'shop':move('market','shop');break
 case 'market':mode=x;if(x==='shop'){wardrobeView='clothes';wardrobeFilter='stage';preview=s.wear}render();break
 case 'npc':talk(x);break
 case 'bond':talkWith(i);break
 case 'bond-go':bondRoute(i);break
 case 'bond-later':if(s?.pending?.startsWith('c')){s.pending=null;save();close();render()}break
 case 'album':close();tab='diary';journal='album';render(true);break
 case 'photo':openPhoto(x);break
 case 'photo-keep':finishPhoto(x,+y);break
 case 'reply':reply(x,+y);break
 case 'task':questDetail(quests[i]);break
 case 'acceptq':handleQuest(quests[i],false);break
 case 'deliverq':handleQuest(quests[i],true);break
 case 'visitact':actionDetail(ref(x,+y,s.day));break
 case 'answer':answer(townActions[i],+y);break
 case 'journal':journal=x;limit=12;render();break
 case 'more':limit+=15;render();break
 case 'tab':
   close();guidedFlow=false;tab=x;preview=s.wear
   if(x==='dress')wardrobeView='clothes'
   render(true)
   break
 case 'choice':{
   const v=choose(s,i);if(!v)return;sound.play(v.delivery?'reward':v.companion!==undefined?'friend':'page');save();render()
   const o=v.companion===undefined?null:companionInfo(s,v.companion)
   const extra=o?.status==='activity'?B('bond-go '+o.id,'去'+places[o.target].name+'看看 '+I('next',16),'primary wide')+B('close','晚一点再去','link wide'):B('close','继续 '+I('next',16),'primary wide')
   modal(v.delivery?'把今天留作纪念':'写进手记','<p class="prose">'+html(v.reply)+'</p><p class="subtle">'+html(v.desc)+'</p>'+extra);break
 }
 case 'detail':showJob(ref(x,+y,s.day));break
 case 'pin':s.dream=i;save();close();tab='profile';render(true);toast('志愿已改为 '+careers[i].name);break
 case 'lessons':move('school');break
 case 'act':perform(ref(x,+y,s.day));break
 case 'wardrobe-view':
   if(!['clothes','face','accessory'].includes(x))break
   wardrobeView=x;render();break
 case 'appearance-tab':
   if(!appearanceSections.some(item=>item.id===x))break
   appearanceTab=x;makeupStage=null;makeupTrial=0;render();break
 case 'makeup-stage':
   if(appearanceTab!=='makeup'||!makeupStages.some(item=>item.id===x))break
   makeupStage=x;makeupTrial=0;render();break
 case 'makeup-trial':
   if(appearanceTab!=='makeup'||!makeupStage||makeupStage===makeupStageFor(age(s)).id||!makeups[i])break
   makeupTrial=i;render();break
 case 'series':{
   if(!wardrobeSeries.some(item=>item.id===x))break
   const section=$('series-'+x)
   if(section){section.scrollIntoView({block:'start'});if(usingKeyboard)section.querySelector('h4').focus({preventScroll:true})}
   break
 }
 case 'closet-filter':
   if(!['stage','all','mine'].includes(x))break
   wardrobeFilter=x;render();break
 case 'style':{
   if(!styleLook(s,x,+y))break
   const selected=x==='accessory'?accessories[+y]:x==='makeup'?makeupsFor(age(s))[+y]:appearanceSections.find(item=>item.id===x).choices[+y]
   save();sound.play('wardrobe');render();toast('造型已更新：'+selected.name);break
 }
 case 'preview':preview=i;render();if(document.querySelector('.tryon')?.getBoundingClientRect().top<0)document.querySelector('.tryon').scrollIntoView({block:'center'});break
 case 'buy':{
   const err=outfitProblem(s,i)
   if(err){sound.play('blocked');toast(err);break}
   if(s.owned.includes(i)){
      if(equip(s,i)){sound.play('wardrobe');save();render();toast('已换上「'+outfits[i].name+'」')}
   }else if(tab==='venue'&&place==='market'&&mode==='shop'&&purchase(s,i)){
      sound.play('wardrobe');save();render();toast('已买下并换上「'+outfits[i].name+'」 · −'+outfits[i].price+' 零钱',true)
   }
   break
 }
 case 'end':finish();break
 case 'next':next();break
 case 'onward':sound.play('page');close();tab='map';onward(s);save();render(true);break
 }
}
cover()
