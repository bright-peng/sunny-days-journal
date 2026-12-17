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
const faceLabels=['清透自然','甜杏雀斑','灵动杏眼']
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
export function doll(o,age=10,look){
 const i=idx(o?.id,23),face=idx(look?.face,2),accessory=idx(look?.accessory,5)
 const stage=faceStage(age)
 const file='./assets/outfit-'+String(i).padStart(2,'0')+'.webp'
 const title=(o?.name||'雏菊校服')+'，'+faceLabels[face]+'，'+decoLabels[accessory]
 const start='<svg class="doll" role="img" aria-label="'+title+'" viewBox="0 0 208 326" overflow="hidden">'+
   '<ellipse cx="104" cy="315" rx="64" ry="7" fill="#b77760" opacity=".14"/>'
 // Legacy child/default face stays pixel-identical if a player has made no changes.
 const legacy=i<12&&stage==='youth'&&face===0
 if(legacy)return start+'<image href="'+file+'" width="208" height="320"/>'+decorations[accessory]+'</svg>'
 const head='./assets/face-'+stage+'-'+face+'.webp',cut=i<12?113:109
 return start+
   '<svg x="0" y="'+cut+'" width="208" height="'+(320-cut)+'" viewBox="0 '+cut+' 208 '+(320-cut)+'" aria-hidden="true" overflow="hidden"><image href="'+file+'" width="208" height="320"/></svg>'+
   '<path d="M95 98h18v17q-9 5-18 0Z" fill="#f2c4a7" opacity=".95"/>'+
   '<image href="'+head+'" width="208" height="120"/>'+decorations[accessory]+'</svg>'
}
