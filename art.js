// Original line icons and local illustrated wardrobe sprites.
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
// Each view clips one tile; all twelve outfits share one transparent asset.
export function doll(o,age=10){
 const i=Number.isInteger(o?.id)&&o.id>=0&&o.id<12?o.id:0
 const col=i%4,row=Math.floor(i/4)
 return '<svg class="doll" role="img" aria-label="'+o.name+'"'+' viewBox="0 0 208 326" overflow="hidden">'+
   '<ellipse cx="104" cy="315" rx="64" ry="7" fill="#b77760" opacity=".16"/>'+
   '<image href="./assets/heroine-wardrobe.webp" width="832" height="960" x="'+(-208*col)+'" y="'+(-320*row)+'"/>'+
   '</svg>'
}
