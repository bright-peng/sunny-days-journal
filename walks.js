// Optional keepsakes. These change no resource, time slot, or main story.
export const postcards=[
 {id:'chalk',season:'春',place:'school',light:[0,1],title:'窗沿上的粉笔灰',image:'chalk',clue:'学园 · 上午或下午',detail:'风把窗边的粉笔灰吹起来，花瓣落下的时候，它们一起在光里停了一下。',captions:['原来没写进课本的事，也可以记下来。','把这一小块春天夹在下一页。']},
 {id:'bell',season:'春',place:'park',light:[0,1,2],title:'公园第七串风铃',image:'bell',clue:'风铃公园 · 全天',detail:'桥那头有人走过去，只有最靠河的一串风铃响了。你在栏杆旁站了一会儿。',captions:['等别人都走掉，风就会说话。','如果下次来是个阴天，也坐一会儿吧。']},
 {id:'prism',season:'夏',place:'museum',light:[1,2],title:'实验台的一截彩虹',image:'prism',clue:'科技馆 · 下午或傍晚',detail:'棱镜下的彩虹一点点移过手心。把手抬高几厘米，纸上又空了。',captions:['有些漂亮的东西，需要一点点试。','把最浅的一道颜色留给今天。']},
 {id:'track',season:'夏',place:'stadium',light:[1,2],title:'留在长椅上的水壶',image:'track',clue:'体育场 · 下午或傍晚',detail:'跑道渐渐空下来。落日把一只被忘在长椅上的水壶照成了橘红色。',captions:['最后一圈跑得不快，也很好。','明天还找得到这排长椅。']},
 {id:'leaf',season:'秋',place:'park',light:[0,1],title:'和一片银杏坐一会儿',image:'leaf',clue:'风铃公园 · 上午或下午',detail:'银杏刚好落在书页的夹缝里。你没有急着合上书，任它待在那一行旁边。',captions:['今日无事。无事也值得记。','等下一阵风，把这页翻过去。']},
 {id:'lantern',season:'秋',place:'market',light:[1,2],title:'集市亮起第一盏灯',image:'lantern',clue:'河畔集市 · 下午或傍晚',detail:'老板把灯笼往上挪了一点。水面上的灯影却跟着往下落，散成了好多瓣。',captions:['晚一点回家，也有人留灯。','小镇的夜晚从这一盏开始。']},
 {id:'chestnut',season:'冬',place:'market',light:[0,1],title:'雪盖不住栗子的香味',image:'chestnut',clue:'河畔集市 · 上午或下午',detail:'摊主把铁盘拨开，热气一下子绕过手套。旁边那一小堆雪还没有化。',captions:['剥到最后一颗，也想起了你。','冬天不吵，但有好闻的声音。']},
 {id:'tea',season:'冬',place:'home',light:[0,1,2],title:'玻璃上的霜花',image:'tea',clue:'雏菊小屋 · 全天',detail:'杯子刚放上窗沿，玻璃上的白雾又多了一圈。你顺手在上面画了颗歪星星。',captions:['今天在屋里，就足够了。','明年下雪时，再读这一页。']}
]
const index=Object.fromEntries(postcards.map(c=>[c.id,c]))
export const cardBy=id=>Object.hasOwn(index,id)?index[id]:null
export function readAlbum(s){
 const a=s?.album
 if(!a||typeof a!=='object'||Array.isArray(a))return {}
 return Object.fromEntries(Object.entries(a).filter(([k,v])=>cardBy(k)&&Number.isInteger(v?.tone)&&v.tone>=0&&v.tone<=1&&Number.isInteger(v?.day)&&v.day>=0&&v.day<=s.day).map(([k,v])=>[k,{tone:v.tone,day:v.day}]))
}
export const slotOf=s=>Math.min(s?.today?.length??0,2)
export function finds(s,place,season){
 return postcards.filter(c=>c.place===place&&c.season===season&&c.light.includes(slotOf(s)))
}
export function keepCard(s,id,place,season,tone){
 if(!s||s.pending||s.ending||!Number.isInteger(tone)||tone<0||tone>1)return false
 const a=readAlbum(s)
 if(Object.hasOwn(a,id)||!finds(s,place,season).some(c=>c.id===id))return false
 s.album={...a,[id]:{tone,day:s.day}}
 return true
}
