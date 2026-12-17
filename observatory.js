// Deterministic, untimed movement puzzles; no effect on main-game resources.
export const levels=[
 {name:'第一点星光',rows:['S...','.#*.','..#.','..*G'],hint:'把两颗星都点亮，再走到观测台。走错了可以退一步。'},
 {name:'天窗回廊',rows:['S.#..','..#*.','*...#','.#.#.','...*G'],hint:'有些路走出去还要走回来，不需要避开走过的格子。'},
 {name:'夜航星图',rows:['S.#.*','.##..','...*.','*#.#.','..#.G'],hint:'三颗星分在不同方向。观测台不会锁门，点亮后再回来也行。'}
]
export const directions=[[0,-1],[1,0],[0,1],[-1,0]]
export const loc=(l,ch)=>{for(let y=0;y<l.rows.length;y++){const x=l.rows[y].indexOf(ch);if(x>=0)return [x,y]}return null}
const key=(x,y)=>x+','+y
export const init=l=>[loc(l,'S')]
export const starTotal=l=>l.rows.join('').split('*').length-1
export const collected=(l,trail)=>new Set(trail.filter(([x,y])=>l.rows[y][x]==='*').map(([x,y])=>key(x,y))).size
export const completed=(l,t)=>{const [x,y]=t.at(-1);return l.rows[y][x]==='G'&&collected(l,t)===starTotal(l)}
export function move(l,trail,dir){
 const d=directions[dir]
 if(!d||completed(l,trail))return trail
 const [x,y]=trail.at(-1),nx=x+d[0],ny=y+d[1],cell=l.rows[ny]?.[nx]
 if(!cell||cell==='#')return trail
 return [...trail,[nx,ny]]
}
let current
export function openObservatory({onCue}={}){
 if(current?.open)return
 const doc=document,returnTo=doc.activeElement
 // Independent, optional score records cannot invalidate main saves.
 const db='sunny-life.observatory.local'
 // Records belong to this device but not to a save slot; overwriting a character
 // never affects whether the player can replay a bonus challenge.
 const read=()=>{try{return JSON.parse(localStorage.getItem(db))||{}}catch{return {}}}
 const dialog=doc.createElement('dialog')
 dialog.className='observatory'
 dialog.setAttribute('aria-labelledby','observatory-title')
 doc.body.append(dialog);current=dialog
 let level=0,trail=init(levels[0]),notice='',saved=false
 const records=read()
 const sym={S:'◇',G:'⌂','#':'·','*':'✦','.':''}
 const names={S:'起点',G:'观测台','#':'不可经过','*':'星星','.':'道路'}
 const zh=['北','东','南','西']
 const btn=(name,title,cls='',extra='')=>'<button type="button" data-ob="'+name+'" class="'+cls+'" '+extra+'>'+title+'</button>'
 function remember(steps){
   const id='level'+level
   records[id]=Math.min(Number.isSafeInteger(records[id])?records[id]:Infinity,steps)
   try{localStorage.setItem(db,JSON.stringify(records));saved=true}catch{saved=false}
 }
 function paint(focus){
   const l=levels[level],done=completed(l,trail),cnt=collected(l,trail),goal=starTotal(l),[tx,ty]=trail.at(-1)
   const foot=new Set(trail.map(([x,y])=>key(x,y)))
   const grid=l.rows.flatMap((row,y)=>[...row].map((c,x)=>{
     const cursor=tx===x&&ty===y,near=Math.abs(tx-x)+Math.abs(ty-y)===1
     const cls='star-cell '+(c==='#'?'wall ':c==='*'?'lamp ':c==='G'?'door ':'')+(cursor?'here ':foot.has(key(x,y))?'foot ':'')
     const aria='第 '+(y+1)+' 行第 '+(x+1)+' 格，'+names[c]+(cursor?'，当前位置':'')+(c==='*'&&foot.has(key(x,y))?'，已点亮':'')
     return btn('cell '+x+' '+y,cursor?'✺':sym[c],cls,'aria-label="'+aria+'" tabindex="-1"'+(!near||c==='#'||done?' disabled':''))
   })).join('')
   dialog.innerHTML='<div class="ob-inner"><div class="ob-head"><div><div class="eyebrow">星光科技馆 · 休闲挑战</div><h2 id="observatory-title">星图修复</h2></div>'+btn('close','×','round','aria-label="关闭星图"')+'</div>'+
     '<div class="ob-levels" aria-label="选择关卡">'+levels.map((a,i)=>btn('level '+i,'第 '+(i+1)+' 关'+(Number.isSafeInteger(records['level'+i])?' · '+records['level'+i]+' 步':''),i===level?'current':'','aria-pressed="'+(i===level)+'"')).join('')+'</div>'+
     '<div class="ob-title"><strong>'+l.name+'</strong><span>✦ '+cnt+'/'+goal+'　'+(trail.length-1)+' 步</span></div><p class="ob-hint">'+l.hint+'</p>'+
     '<div class="star-grid" aria-label="星图，方向键或方向按钮移动" tabindex="0" style="--cells:'+l.rows.length+'">'+grid+'</div>'+
     '<div class="ob-directions" aria-label="移动方向">'+zh.map((x,i)=>btn('move '+i,['↑','→','↓','←'][i],'','aria-label="向'+x+'移动"'+(done?' disabled':''))).join('')+'</div>'+
     '<div class="ob-progress" role="status" aria-live="polite">'+(done?'星图点亮了！'+(saved?' 本机已记下最好成绩。':''):(notice||'不消耗体力或时段，可以慢慢想。'))+'</div>'+
     '<div class="ob-actions">'+btn('undo','退一步','outline',(trail.length<2||done)?'disabled':'')+btn('reset','重新挑战','outline')+(done&&level+1<levels.length?btn('level '+(level+1),'下一关','primary'):done?btn('close','回科技馆','primary'):'')+'</div></div>'
   if(!dialog.open)dialog.showModal()
   if(focus){const target=dialog.querySelector('[data-ob="'+focus+'"]:not(:disabled)')||dialog.querySelector('.star-grid');target?.focus({preventScroll:true})}
 }
 function step(i,focus){
   const l=levels[level],previous=trail,next=move(l,trail,i)
   notice=next===trail?'那一格走不通。':''
   trail=next
   if(completed(l,trail)){
     remember(trail.length-1)
     if(next!==previous)onCue?.('reward')
   }else if(next!==previous&&collected(l,trail)>collected(l,previous))onCue?.('success')
   else if(next!==previous)onCue?.('step')
   paint(focus)
 }
 dialog.addEventListener('click',e=>{
   const btn=e.target.closest('[data-ob]');if(!btn||btn.disabled)return
   const [type,x,y]=btn.dataset.ob.split(' ')
   if(type==='close'){dialog.close();return}
   if(type==='level'){level=+x;trail=init(levels[level]);notice='';saved=false}
   if(type==='undo')trail=trail.slice(0,-1)
   if(type==='reset'){trail=init(levels[level]);notice='';saved=false}
   if(type==='move'){step(+x,btn.dataset.ob);return}
   if(type==='cell'){
     const [cx,cy]=trail.at(-1),dir=directions.findIndex(([dx,dy])=>cx+dx===+x&&cy+dy===+y)
     if(dir>=0)step(dir,'grid')
     return
   }
   paint(btn.dataset.ob)
 })
 dialog.addEventListener('keydown',e=>{
   if(e.altKey||e.metaKey||e.ctrlKey)return
   const i=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key)
   if(i<0)return
   e.preventDefault()
   step(i,'grid')
 })
 dialog.addEventListener('close',()=>{dialog.remove();if(current===dialog)current=null;returnTo?.focus?.({preventScroll:true})},{once:true})
 paint('grid')
}
