// Original line icons and paper doll. No external fonts or sprite requests.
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
export function doll(o,age=10){
 const {base:b,top:t,trim:k,style:f}=o, over=f==='overall'||f==='apron', shorts=f==='sport'||f==='overall',fancy=f==='dress'||f==='star',skin='#ffdfca',ink='#623e3d'
 const blouse=over||f==='sailor'||f==='sport'?t:b
 const shape=(d,fill='none',stroke=ink,w=1.4)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
 const circle=(x,y,r,fill,stroke='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>'
 const pair=content=>content+'<g transform="translate(160 0) scale(-1 1)">'+content+'</g>'
 const daisy=(x,y)=>'<g transform="translate('+x+' '+y+')">'+[0,72,144,216,288].map(n=>'<g transform="rotate('+n+')">'+circle(0,-4,3.3,'#fff9e9')+'</g>').join('')+circle(0,0,3,'#edb256')+'</g>'
 const bow=(x,y)=>'<g transform="translate('+x+' '+y+')">'+pair('')+shape('M0 0Q-16 -12 -11 4Q-5 7 0 0Q15 -10 11 4Q6 6 0 0Z',k)+circle(0,0,3,t,ink)+'</g>'
 const eye=shape('M48 69Q53 64 61 69M48 68l-3-3M51 66l-2-3','none',ink,2.3)+'<ellipse cx="55" cy="73" rx="5.3" ry="7.7" fill="#553734"/>'+circle(55,76,3,'#aa6860')+circle(54,69,2.2,'white')+circle(57,75,1.25,'white')+'<ellipse cx="46" cy="82" rx="7" ry="3.5" fill="#f7ac9f" opacity=".75"/>'+shape('M47 59q6-4 12-1','none','#a3654c')
 return '<svg class="doll" role="img" aria-label="'+o.name+'试穿" viewBox="0 0 160 246" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="80" cy="234" rx="55" ry="7" fill="#b77760" opacity=".18"/>'+
 pair(shape('M61 169L65 225 76 225 78 168Z',skin)+shape('M63 196h14l-1 28H65Z',t)+shape('M64 217Q43 226 55 231L74 232Q79 231 76 216L71 220Z','#70483f')+shape('M59 220l8 4','none','#ffebbe',2.4))+
 pair(shape('M54 117Q41 130 33 153Q27 165 38 166Q43 165 43 159L57 143Z',skin)+shape('M61 110Q47 108 38 136L54 143 66 129Z',fancy?t:blouse)+shape('M42 134L54 140','none',k,3))+
 shape('M69 94h22v22H69z',skin)+shape('M67 107Q80 115 93 107L107 112L101 153H59L53 112Z',blouse)+
 (over?shape('M59 109l7 1 3 17h22l3-17 7-1-2 42H61Z',b)+pair(circle(66,129,2.5,t)):f==='sailor'?shape('M54 110L65 107L80 122L95 107L106 110L80 137Z',b)+shape('M58 111l22 21 22-21','none','white',2):shape('M67 107L80 115L93 107L92 123L80 117L68 123Z',t)+shape('M80 119V150','none',k,2))+
 (f==='sport'?shape('M56 113Q62 140 107 140','none',b,6):!over?bow(80,f==='sailor'?132:119):'')+
 (shorts?shape('M59 146H101L113 183 85 186 80 169 75 186 47 183Z',b)+pair(shape('M50 178l24 3','none',k,3)):shape('M60 144Q'+(fancy?'34 157 28 185':'51 160 39 184')+'Q80 197 '+(fancy?'132 185 Q126 157':'121 184Q111 160')+' 100 144Z',b)+pair(shape('M69 152l-9 32M76 154l-3 30','none',ink,.8))+shape(fancy?'M33 180Q80 192 127 180':'M44 180Q80 190 116 180','none',t,3))+
 shape('M59 145H101V151H59Z',k)+(f==='apron'?shape('M60 147H100Q116 179 80 180Q44 179 60 147Z',t)+bow(80,149):'')+
 (f==='star'?[44,68,92,116].map((x,i)=>'<g transform="translate('+x+' '+(i%2?174:169)+')">'+shape('M0-6L2-2 5 0 2 2 0 6-2 2-5 0-2-2Z',k,'none')+'</g>').join(''):'')+
 '<g transform="translate(80 106) scale('+(age<13?1:age<18?.93:.86)+') translate(-80 -106)">'+
 shape('M26 42C27-1 105-6 127 30C141 46 129 74 142 87Q128 106 99 102H61Q29 108 18 88Q27 76 26 42Z','#694238')+
 pair(circle(34,74,8,skin,ink))+shape('M34 56Q35 22 80 25Q125 22 126 56V76C123 117 37 117 34 76Z',skin)+
 pair(eye)+shape('M75 87q5 5 10 0','none',ink,1.8)+
 shape('M27 83C16 43 28 9 66 9Q94 2 112 21Q143 33 130 89Q121 83 116 61Q103 57 93 39Q93 48 98 56Q73 55 62 35Q62 49 45 58L47 50Q39 59 36 78L31 91Z','#845143')+
 shape('M34 43Q40 22 62 19M72 17Q91 14 106 27M110 32Q123 44 123 59','none','#b57a5c',3)+shape('M48 30L43 37M55 25l-3 6M102 31l4 6','none','#d89b71',3)+
 (fancy?bow(117,40):daisy(118,43))+circle(111,51,2.3,k)+'</g></svg>'
}
