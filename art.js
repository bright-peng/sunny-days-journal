import {makeupsFor,makeupStageFor} from './catalog.js?v=makeupbook'
import {portraitAnchors} from './portrait-anchors.js?v=riverportrait'
// Original line icons and local illustrated outfit cutouts.
const paths={
 flower:'M12 8C5 0 19 0 12 8M15 10C20 1 26 16 16 13M14 15C24 17 12 28 12 16M10 15C8 25-2 15 8 13M8 11C-2 10 5 0 10 9M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 9h4M5 12h3',
 heart:'M12 21C-6 9 5-2 12 6 19-2 30 9 12 21Z',
 run:'M14 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0M4 11l4-4 6 1 3 4h4M14 8l-4 6 5 2-2 6M10 14l-3 4H2',
 mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10a7 7 0 0 0 14 0M12 17v5m-4 0h8',
 scissors:'M8 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM8 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM7 8l14 12M7 16 21 4',
 palette:'M14 21C6 23 0 15 3 8 6 0 19 0 21 9c1 5-2 6-5 5s-4 2-2 4 1 3 0 3ZM7 10h.5M11 6.5h.5M16 8h.5M8 15h.5',
 music:'M9 17V5l11-2v12M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0ZM20 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0ZM9 9l11-2',
 muted:'M9 17V5l11-2v12M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0ZM20 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0ZM2 2l20 20',
 pen:'M3 21l1-6L17 2l5 5L9 20l-6 1ZM14 5l5 5M4 15l5 5',
 star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2',
 moon:'M21 14A9 9 0 0 1 10 3 9.5 9.5 0 1 0 21 14ZM17 2v6M14 5h6',
 camera:'M3 6h4l2-3h6l2 3h4q1 0 1 2v11H2V8q0-2 1-2ZM16 12.5a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 bread:'M5 12C0 10 2 4 6 4q1 0 2 .5a6 6 0 0 1 8 0Q23 2 22 9l-3 3v8H5ZM9 7l-1 4m6-4-1 4',
 game:'M3 9q2-6 7-3h4q5-3 7 3l1 8q-1 6-7-1H9q-6 7-7 1ZM6 11h4m-2-2v4m8-1h.1m2-2h.1',
 work:'M2 7h20v14H2zM8 7V3h8v4M2 11q10 6 20 0M12 12v4',
 dress:'M8 2 5 4l3 5-6 12q10 2 20 0L16 9l3-5-3-2q-4 5-8 0ZM8 9h8M7 12h10',
 save:'M3 3h14l4 4v14H3ZM7 3v6h9V3M7 21v-8h10v8',
 coin:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6l1.8 4.2L18 12l-4.2 1.8L12 18l-1.8-4.2L6 12l4.2-1.8Z',
 bolt:'M14 2 4 14h7l-1 8 10-13h-7Z',
 next:'M5 12h14M13 6l6 6-6 6',
 close:'M5 5l14 14M5 19 19 5',
 check:'m4 12 5 5L20 6',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-11v.6',
 lock:'M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4m-4 4v3',
 down:'m6 9 6 6 6-6',left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7'
}
export const icon=(id,size=20)=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+(paths[id]||paths.flower)+'"/></svg>'
// Each cutout has its own painted hairstyle and measured feature coordinates.
export const faceStage=age=>makeupStageFor(age).id
const faceLabels=['清澈圆眼','雀斑笑眼','柔弧眉眼']
const decoLabels=['不戴配饰','雏菊发夹','金框眼镜','蜜桃蝴蝶结','薄荷围巾','珍珠耳饰']
const hairNames=['短波波','微卷披肩','侧编发']
const colorNames=['原生发色','深栗棕','蜂蜜茶','墨蓝黑']
const idx=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max?n:0
const ell=(x,y,rx,ry,fill,opacity)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" opacity="'+opacity+'"/>'
const dot=(x,y,r,fill,opacity)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" opacity="'+opacity+'"/>'
const badge=(x,y,body)=>'<g transform="translate('+x+' '+y+')">'+body+'</g>'
const contour=(x,y,w,color,alpha)=>'<path d="M'+(x-w)+' '+y+'q'+w+' -5 '+(w*2)+' -1" fill="none" stroke="'+color+'" stroke-width="1.5" opacity="'+alpha+'" stroke-linecap="round"/>'
function cosmetics(face,makeup,age,P){
 const {eyes,mouth}=P
 const [lx,ly,rx,ry]=eyes,[mx,my]=mouth
 const freckles=[[mx-11,my-10],[mx-8,my-11],[mx-5,my-9],[mx+6,my-9],[mx+9,my-11],[mx+12,my-10]]
 const expression=face===1?freckles.map(([x,y],i)=>dot(x,y,i%2?.65:.85,'#89553e',.71)).join(''):
  face===2?contour(lx,ly-11,5,'#694531',.65)+contour(rx,ry-11,5,'#694531',.65):''
 const fx=makeupsFor(age)[makeup].effect
 if(!fx)return expression
 const cheek=(x,y)=>[1,.75,.5].map((k,i)=>ell(x,y+9-(fx.lift||0),fx.r*k,4.1*k,fx.cheek,fx.flush*[.27,.27,.32][i])).join('')
 const bridge=fx.bridge?ell(mx,my-10,7.9,2.25,fx.cheek,.2):''
 const eyeshadow=fx.eye?contour(lx,ly-5.1,4.9,fx.eye,fx.eyeSoft)+contour(rx,ry-5.1,4.9,fx.eye,fx.eyeSoft):''
 const highlight=fx.highlight?dot(lx+4.3,ly-1.8,1.15,'#ffd587',.7)+dot(rx-4.3,ry-1.8,1.15,'#ffd587',.7):''
 const lip=fx.lip?badge(mx,my+.4,'<path d="M-4.85-.75Q-1.6-1.92 0-.85 1.6-1.92 4.85-.75 2.9 1.92 0 1.9-2.9 1.92-4.85-.75Z" fill="'+fx.lip+'" opacity="'+fx.coverage+'"/><path d="M-2 .7q2 .62 4 0" fill="none" stroke="#ffd7b7" stroke-width=".5" opacity=".46"/>'):''
 return '<g class="cosmetics" aria-hidden="true">'+cheek(lx-2,ly)+cheek(rx+2,ry)+bridge+eyeshadow+highlight+lip+'</g>'+expression
}
function accessoryArt(accessory,P){
 const {eyes,mouth,clip,ears}=P
 const [lx,ly,rx,ry]=eyes
 if(accessory===1)return badge(...clip,'<path d="m-7 5 14-9" stroke="#ac7854" stroke-width="2" stroke-linecap="round"/><g fill="#fff7df" stroke="#b99071" stroke-width=".55"><path d="M0-3c-6-5-9 1-5 4-2 4 3 6 5 3 4 2 8-3 4-5 1-4-3-6-4-2Z"/></g><circle cy="1" r="1.9" fill="#d6a141"/>')
 if(accessory===2)return '<g stroke="#a97648" fill="none" stroke-width="1.25"><rect x="'+(lx-10.4)+'" y="'+(ly-7.1)+'" width="20.8" height="14.8" rx="6"/><rect x="'+(rx-10.4)+'" y="'+(ry-7.1)+'" width="20.8" height="14.8" rx="6"/><path d="M'+(lx+10.4)+' '+ly+'Q'+((lx+rx)/2)+' '+(Math.min(ly,ry)-2)+' '+(rx-10.4)+' '+ry+'"/></g>'
 if(accessory===3)return badge(...clip,'<path d="M0 0Q-10-9-10-4t1 9L0 1Q11 8 11 1t-2-6L0 0Z" fill="#dc8a8b" stroke="#a35f69" stroke-width=".8"/><circle r="2.3" fill="#efaaab" stroke="#a35f69" stroke-width=".65"/>')
 if(accessory===4)return badge(mouth[0],P.collar,'<path d="M-16-4Q0 2 16-4l3 6Q0 11-18 3Z" fill="#86a993" stroke="#567665" stroke-width=".9"/><path d="m6 5 6 0 5 12-6 2Z" fill="#9ab9a1" stroke="#567665" stroke-width=".8"/><path d="M-14 1Q0 5 14 0" fill="none" stroke="#d2ddbb" stroke-width="1"/>')
 if(accessory===5)return dot(ears[0],ears[1],1.75,'#fff5dd',1)+dot(ears[2],ears[3],1.75,'#fff5dd',1)
 return ''
}
function character(o,age,look){
 const i=idx(o?.id,39),face=idx(look?.face,2),accessory=idx(look?.accessory,5)
 const hair=idx(look?.hair,2),color=idx(look?.hairColor,3),makeup=idx(look?.makeup,3)
 const stage=faceStage(age),file='./assets/outfit-'+String(i).padStart(2,'0')+'.webp'
 const cut=i<12?113:109,P=portraitAnchors[stage][hair]
 const head='./assets/riverface-'+stage+'-'+hair+(color?'-c'+color:'')+'.webp'
 const layers='<svg x="0" y="'+cut+'" width="208" height="'+(320-cut)+'" viewBox="0 '+cut+' 208 '+(320-cut)+'" aria-hidden="true" overflow="hidden">'+
   '<image href="'+file+'" width="208" height="320"/></svg>'+
   '<image href="'+head+'" width="208" height="160"/>'+cosmetics(face,makeup,age,P)+accessoryArt(accessory,P)
 return {layers,P,stage,title:[faceLabels[face],hairNames[hair],colorNames[color],makeupsFor(age)[makeup].name,decoLabels[accessory]].join('，')}
}
export function doll(o,age=10,look){
 const {layers,title}=character(o,age,look)
 return '<svg class="doll" role="img" aria-label="'+(o?.name||'雏菊校服')+'，'+title+'" viewBox="0 0 208 326" overflow="hidden">'+
   '<ellipse cx="104" cy="315" rx="64" ry="7" fill="#b77760" opacity=".14"/>'+layers+'</svg>'
}
export function portrait(o,age=10,look,focus=false){
 const {layers,P,title,stage}=character(o,age,look)
 const y=(P.eyes[1]+P.eyes[3])/2
 const box=focus?[P.mouth[0]-36,y-23,72,72]:[25,1,158,158]
 return '<svg class="face-portrait'+(focus?' detail-portrait':'')+'" data-stage="'+stage+'" role="img" aria-label="'+title+'" viewBox="'+box.join(' ')+'" overflow="hidden">'+layers+'</svg>'
}
