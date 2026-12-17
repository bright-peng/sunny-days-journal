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
// Outfit images and heads are isolated assets, never cropped from a visible atlas.
export const faceStage=age=>age>=45?'mature':age>=18?'adult':'youth'
const faceLabels=['柔和星眸','杏眼雀斑','清爽柳眉']
const decoLabels=['不戴配饰','雏菊发夹','金框眼镜','蜜桃蝴蝶结','薄荷围巾','珍珠耳饰']
const decorations=[
 '',
 '<g fill="#fff7d9" stroke="#b88262" stroke-width="1.7"><path d="m139 34 11-8M140 38l13-7" stroke="#a7704a" stroke-width="3.7"/><path d="M147 25c-12-10 4-17 5-5 8-10 18 2 6 5 11 5 1 16-5 8-4 11-16 3-7-4-13 3-10-10 1-4Z"/><circle cx="151" cy="27" r="4.1" fill="#e4a242"/></g>',
 '<g stroke="#a16b41" stroke-width="2.2"><ellipse cx="86" cy="78" rx="15.5" ry="12.5" fill="#fffbdb" fill-opacity=".13"/><ellipse cx="122" cy="78" rx="15.5" ry="12.5" fill="#fffbdb" fill-opacity=".13"/><path d="M102 78q2-4 4 0m-36-2-9-2m77 2 9-2" fill="none"/><path d="m77 80 7-8m29 8 7-8" stroke="#fff5c7" opacity=".55"/></g>',
 '<g fill="#d77583" stroke="#8d4e64" stroke-width="1.7"><path d="M138 37q-17-16-21-7-3 10 17 12-18 5-13 12 5 4 17-9 9 15 14 10 2-5-10-14 18 2 19-5 2-12-23 1Z"/><path d="M136 42q-2 11-9 17l9-1 4 5 3-17" fill="#e89a9e"/><ellipse cx="139" cy="40" rx="5" ry="4.6" fill="#e89a9e"/><path d="m124 33 9 4m13 1 9-4" stroke="#f9afac"/></g>',
 '<g fill="#82aa93" stroke="#456e61" stroke-width="1.8"><path d="M81 112q2-7 8-6 14 7 31 0l8 9-5 12q-25 5-44-9Z"/><path d="M117 119l10 2 7 25-11 4-8-12-6-3Z"/><path d="M83 114q19 10 36 0m2 15 7 13" fill="none" stroke="#c8dcb3" stroke-width="2.1"/></g>',
 '<g stroke="#b17f6b" stroke-width="1.7"><path d="M66 95v6m76-6v6" fill="none"/><ellipse cx="66" cy="101" rx="4" ry="5.4" fill="#fff6e7"/><ellipse cx="142" cy="101" rx="4" ry="5.4" fill="#fff6e7"/><circle cx="65" cy="99" r="1.1" fill="#fff" stroke="none"/><circle cx="141" cy="99" r="1.1" fill="#fff" stroke="none"/></g>'
]
function idx(n,max){return Number.isInteger(n)&&n>=0&&n<=max?n:0}
const hairColors=[
 ['#62392e','#9f654a','#cf8b60'],
 ['#593024','#8f5640','#c37e56'],
 ['#9c5f38','#c38557','#e9b978'],
 ['#303444','#55556a','#88869d']
]
const hairNames=['短波波','低束马尾','侧编发']
const colorNames=['原生发色','深栗棕','蜂蜜茶','墨蓝黑']
const makeNames=['素颜','桃杏气色','玫瑰晕染','暖金点睛']
const makeupShapes=[
 '',
 '<g fill="#e98e79" opacity=".22"><ellipse cx="77" cy="89" rx="9" ry="5"/><ellipse cx="131" cy="89" rx="9" ry="5"/><path d="M98 101q6 3 12 0-5 4-12 0Z" opacity=".85"/></g>',
 '<g fill="#c96f90" opacity=".26"><ellipse cx="77" cy="90" rx="10" ry="5"/><ellipse cx="131" cy="90" rx="10" ry="5"/><path d="M98 101q6 2 12 0-6 5-12 0Z" opacity=".9"/><path d="M77 73q8-7 17 0m20 0q8-7 17 0" fill="none" stroke="#bc7192" stroke-width="1.5"/></g>',
 '<g fill="#f5c882" opacity=".42"><ellipse cx="77" cy="90" rx="8" ry="4"/><ellipse cx="131" cy="90" rx="8" ry="4"/><path d="M77 72q8-7 17 0m20 0q8-7 17 0" fill="none" stroke="#b47e4f" stroke-width="1.4"/><path d="M78 88l1.4 2.2 2.6.6-2.6.6L78 94l-1.4-2.6L74 91l2.6-.6ZM130 88l1.4 2.2 2.6.6-2.6.6L130 94l-1.4-2.6-2.6-.4 2.6-.6Z"/></g>'
]
function hairLayers(style,color,stage){
 if(!style)return {back:'',front:''}
 const h=color===0&&stage==='mature'?['#69636a','#989094','#c8bcbb']:hairColors[color]
 const [ink,main,light]=h
 if(style===1)return {
   back:'<g aria-hidden="true" stroke="'+ink+'" stroke-width="2"><path fill="'+main+'" d="M135 58C149 60 153 72 154 79c26 6 34 34 28 58-2 8-8 15-17 21 0-10-4-13-8-18-11-12-7-27-9-40-1-12-8-15-18-19Z"/><path d="M153 84c22 23 21 45 15 60m-18-55c10 9 10 23 11 33m-4-38c12 6 18 15 21 33" stroke="'+light+'" stroke-width="3" fill="none" stroke-linecap="round"/></g>',
   front:'<path d="M150 77q6 5 6 12" stroke="#b26d76" stroke-width="4.2" fill="none" stroke-linecap="round" aria-hidden="true"/>'
 }
 const back='<path d="M67 75q-13 7-12 22 1 9 9 17l9-5q-9-13 2-24Z" fill="'+main+'" stroke="'+ink+'" stroke-width="1" aria-hidden="true"/>'
 const ties=[[63,100],[63,108],[64,116],[66,123],[69,130],[72,137],[75,144],[78,150]]
 const braid=ties.map(([x,y],i)=>{
   const w=Math.max(3,5.9-i*.34),d=i%2?1:-1
   return '<path d="M'+(x-w)+' '+(y-2)+'q'+(w*1.4)+' -5 '+(w*2)+' 0-1 5-'+w+' 9-4-1-'+w+'-7Z" fill="'+main+'" stroke="'+ink+'" stroke-width=".78"/><path d="M'+(x+d*3)+' '+(y-2)+'q'+(-d*2.5)+' 3 '+(-d*5)+' 4" stroke="'+light+'" stroke-width="1.1" opacity=".82" fill="none" stroke-linecap="round"/>'
 }).join('')
 return {back,front:'<g aria-hidden="true">'+braid+'<path d="m75 154 7-2 1 3-7 2Z" fill="#bf7f88"/><path d="M80 156q6 0 7 6-3 3-8 0Z" fill="'+main+'" stroke="'+ink+'" stroke-width=".75"/></g>'}

}
function character(o,age,look){
 const i=idx(o?.id,39),face=idx(look?.face,2),accessory=idx(look?.accessory,5)
 const hair=idx(look?.hair,2),color=idx(look?.hairColor,3),makeup=idx(look?.makeup,3)
 const stage=faceStage(age),file='./assets/outfit-'+String(i).padStart(2,'0')+'.webp'
 const cut=i<12?113:109
 const head='./assets/visage-'+stage+'-'+face+(color?'-c'+color:'')+'.webp'
 const hairArt=hairLayers(hair,color,stage)
 // Register all painted heads to a common chin and eye position. Hair
 // silhouette, hair pigment, makeup, and accessory remain independent.
 const layers=hairArt.back+'<svg x="0" y="'+cut+'" width="208" height="'+(320-cut)+'" viewBox="0 '+cut+' 208 '+(320-cut)+'" aria-hidden="true" overflow="hidden">'+
   '<image href="'+file+'" width="208" height="320"/></svg>'+
   '<path d="M94 101h20v13q-9 6-20 0Z" fill="#edbd9e"/>'+
   '<image href="'+head+'" width="208" height="120"/>'+hairArt.front+makeupShapes[makeup]+decorations[accessory]
 return {layers,title:[faceLabels[face],hairNames[hair],colorNames[color],makeNames[makeup],decoLabels[accessory]].join('，')}
}
export function doll(o,age=10,look){
 const {layers,title}=character(o,age,look)
 return '<svg class="doll" role="img" aria-label="'+(o?.name||'雏菊校服')+'，'+title+'" viewBox="0 0 208 326" overflow="hidden">'+
   '<ellipse cx="104" cy="315" rx="64" ry="7" fill="#b77760" opacity=".14"/>'+layers+'</svg>'
}
export function portrait(o,age=10,look){
 const {layers,title}=character(o,age,look)
 return '<svg class="face-portrait" role="img" aria-label="'+title+'" viewBox="0 0 164 174" overflow="hidden">'+
 '<svg width="164" height="174" viewBox="22 2 164 174" overflow="hidden">'+layers+'</svg></svg>'
}
