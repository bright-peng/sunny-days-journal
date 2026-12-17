// All numbers are game units, not real-world currency or salaries.
export const stats=['学识','创意','体魄','亲和','表达','巧手']
export const colors=['#688ab0','#b789ba','#d5944c','#d77d92','#739e8e','#b58b70']
export const symbols=['book','palette','run','heart','mic','scissors']
export const seasons=['春','夏','秋','冬']
export const slots=['上午','下午','傍晚']
export const friends=[
 {name:'阿葵',place:'沿河骑行',skill:2,icon:'run',tag:'总觉得风有不同的味道。'},
 {name:'小满',place:'交换画本',skill:1,icon:'palette',tag:'画过街上每一只不肯坐好的猫。'},
 {name:'知夏',place:'屋顶电台',skill:4,icon:'mic',tag:'习惯把每个晚安都录成声音。'}
]
const school=[
 ['趣味数学',0,5,30,'拆开一道难题，就像解开缠住的耳机线。','推理演算','数据建模'],
 ['水彩写生',1,5,26,'调一盘春天的颜色，画下窗外的风。','图像叙事','商业插画'],
 ['田径训练',2,3,36,'和同伴接力，最后一圈跑慢一点也没关系。','体能进阶','运动科学'],
 ['自然观察',3,0,26,'照顾一盆植物，慢慢认出每种叶脉。','生命科学','自然教育'],
 ['朗读表演',4,3,28,'站上小舞台，试着把最后一排也逗笑。','戏剧排练','演讲主持'],
 ['手工制作',5,1,28,'把纸片和木头拼成一间微型房子。','造型工艺','产品设计'],
 ['故事写作',0,4,28,'把楼道里偶然听见的半句话写成故事。','小说创作','出版实务'],
 ['钢琴小课',1,4,30,'先听见两只手的节拍，再让它们和好。','合奏练习','编曲制作']
]
export const courses=school.map(([name,p,q,c,desc,mid,late],id)=>({id,kind:'course',name,p,q,c,desc,mid,late,icon:[...symbols,'pen','music'][id]}))
const wages=[
 ['花坊店员',3,5,25,12,46,'花盆底下都垫好软毡，免得刮花客人的窗台。','flower'],
 ['书店理货',0,2,30,12,50,'把被放错书架的侦探小说送回家。','book'],
 ['面包坊帮工',5,2,30,16,54,'今天的任务是把每个小面包捏出一对耳朵。','bread'],
 ['画室助教',1,3,36,20,63,'带孩子们给看不见的风选颜色。','palette'],
 ['展馆讲解',4,0,38,22,66,'回答了一个小朋友关于星星的十一个问题。','mic'],
 ['球场助理',2,3,32,16,60,'把第一次来打球的两个人介绍成搭档。','run'],
 ['校刊校对',0,4,50,25,78,'从付印前的最后一页找出一个调皮的错字。','pen'],
 ['橱窗陈列',1,5,48,30,80,'路人隔着橱窗给纸做的小鲸鱼拍了一张照。','star']
]
export const shifts=wages.map(([name,p,q,a,b,pay,desc,icon],id)=>({id,kind:'shift',name,p,q,a,b,pay,desc,icon,c:35,age:16}))
const jobs=[
 ['游戏设计师',1,0,90,60,125,'画出第一张关卡地图，让玩家能倒着走回秘密花园。','game','藏在屋檐下的彩蛋','你把第一幅水彩藏进游戏。有人花了一整个晚上，在那扇没有任务标记的窗前看雨。'],
 ['兽医',0,3,98,52,138,'给胆小的幼猫留出适应诊室的时间。','heart','街角亮着的小灯','那只曾经躲在椅子底下的小狗，今天带着一窝小崽来找你。你把门上的铃铛换成了轻响的木片。'],
 ['绘本画家',1,5,86,54,120,'用四张没有对白的跨页讲完一场告别。','palette','会发芽的书','你第一次在图书馆看见自己的书时，一个孩子正用手指替画里的毛毛虫走路。'],
 ['甜品师',5,3,80,42,116,'为窗边的小桌烤一只不太甜的梨子塔。','bread','第一炉阳光','七点还没到，客人已把脸贴上玻璃。你掰开第一只热面包，决定让大家先尝一口再排队。'],
 ['运动教练',2,4,84,42,124,'陪怕水的学员学会慢慢吐气。','run','下一圈有人等','那个总是最后跑完的女孩第一次报名比赛。你没有看表，举着两瓶汽水在终点等她。'],
 ['播音主持',4,1,90,48,128,'在直播里给晚归的人读一封写给春天的信。','mic','晚风有了声音','你把片尾留给听众。第一个打进电话的人说，今晚终于敢在路灯下唱出声了。'],
 ['植物研究员',0,5,96,52,142,'给一株迟迟不肯开花的幼苗做生长记录。','flower','晚开的那一朵','温室里最不起眼的那盆植物在出差前开了花。你的新论文，第一行写的是它的乳名。'],
 ['社区教师',3,4,82,52,118,'给教室里最安静的孩子留一张提问卡。','book','没有标准答案','新学期，你把“你想成为什么人”换成了“今天想试什么”。窗台很快摆满了奇奇怪怪的发明。'],
 ['服装设计师',5,1,94,60,135,'把试衣间里的一句抱怨改成一对刚好的口袋。','scissors','给裙子缝上口袋','你的第一批裙子都有很深的口袋，可以放下一本书、两颗糖和一张去远方的车票。'],
 ['自然摄影师',2,1,84,60,130,'背着相机在山脊等到云层裂开第一束光。','camera','风的底片','那张获奖照片里没有罕见动物。只是一只麻雀在雨水里洗澡，而你恰好愿意蹲下来等。']
]
export const careers=jobs.map(([name,p,q,a,b,pay,desc,icon,title,end],id)=>({id,kind:'career',name,p,q,a,b,pay,desc,icon,title,end,c:42,age:18}))
export const ranks=['见习','独立','资深','首席']
export const levels=[0,3,7,12]
// Special outings vary with the seasons. Visiting a friend builds a separate story.
export const festive=[
 ['樱花野餐','一瓣花落在便当上，像春天盖的小印章。',3,'flower'],
 ['海边踏浪','退潮的沙滩上，留下两串忽近忽远的脚印。',2,'sun'],
 ['山坡写生','银杏叶把整本画册夹成金黄。',1,'palette'],
 ['围炉烤栗','剥开第一颗栗子，指尖都暖了。',5,'bread']
]
const leisure=[
 ['窝在沙发',-50,12,0,null,'把脸埋进刚晒过的毯子里，小睡了一会儿。','moon'],
 ['小巷散步',10,24,0,2,'绕到另一条街，遇见一棵从没注意过的树。','run'],
 ['旋转木马',16,40,32,1,'木马一圈圈转，远处的灯塔也跟着忽明忽暗。','star'],
 ['看场电影',8,32,20,4,'散场后还在小声哼着那段片尾曲。','camera']
]
export function outings(day){
 const [event,scene,p,icon]=festive[day%4]
 return [...leisure,[event,14,36,18,p,scene,icon],...friends.map(f=>[f.place,12,24,0,f.skill,f.tag,f.icon])].map(([name,c,joy,price,p,desc,icon],id)=>({id,name,kind:'play',c,joy,price,p,desc,icon,friend:id>=5?id-5:null}))
}
// Palette (body/skirt, trim, blouse) and silhouette are the wardrobe sprite's inputs.
const clothes=[
 ['雏菊校服',0,'#6686a2','#be5d5d','#fffaf0','sailor',null,'第一天穿上的水手领。'],
 ['薄荷假日',72,'#69a797','#e6a24f','#fff8df','overall',3,'亲和主课 +2'],
 ['草莓汽水',95,'#da7581','#9a4955','#ffefe6','dress',4,'表达主课 +2'],
 ['晴空队服',105,'#487eaa','#efd29a','#e1f3f7','sport',2,'体魄主课 +2'],
 ['图书馆的猫',120,'#87644e','#d69653','#f9eddb','vest',0,'学识主课 +2'],
 ['紫藤画室',135,'#9988c3','#714c93','#f9eef7','overall',1,'创意主课 +2'],
 ['蜂蜜松饼',145,'#cb8c3e','#945b4e','#fff0d4','apron',5,'巧手主课 +2'],
 ['海盐柠檬',200,'#5795a5','#e8b02b','#fef8e6','sailor','joy','出游快乐 +8'],
 ['松林来信',290,'#427966','#a67241','#edecd7','vest','ease','学习、工作少耗 5 体力'],
 ['月色晚茶',360,'#44517e','#f1c776','#dee5fa','dress','pay','工作收入 +20%'],
 ['奶油云朵',480,'#dfa59d','#ba6871','#fff8e8','apron','all','所有主课 +2'],
 ['星河漫游',680,'#735798','#e3bc62','#ebe1ff','star','dream','主课 +2 · 出游快乐 +8'],
 ['青芽背带裙',48,'#83b49a','#e5b663','#fff4d6','overall',3,'亲和主课 +2',10,17],
 ['运动会队服',68,'#d27a77','#466275','#fff8e7','sport',2,'体魄主课 +2',10,17],
 ['小小画家',78,'#a693ba','#765e96','#fcf3e5','apron',1,'创意主课 +2',10,17],
 ['春游雨衣',96,'#e8b657','#945a3e','#fff6cd','sport','joy','出游快乐 +8',10,17],
 ['河岸通勤',235,'#4f6281','#b08c67','#faf1dd','vest','pay','工作收入 +20%',18,44],
 ['周末咖啡',190,'#b77a58','#725141','#f4e2ce','dress','joy','出游快乐 +8',18,44],
 ['晚风礼裙',340,'#53415f','#d7b571','#e4d4f1','dress',4,'表达主课 +2',18,44],
 ['工作室工装',280,'#498b87','#c99b62','#dceee8','overall','ease','学习、工作少耗 5 体力',18,44],
 ['银杏长衣',355,'#ad8261','#845a41','#e8d4ba','vest','ease','学习、工作少耗 5 体力',45,Infinity],
 ['旅行针织',310,'#897fb0','#4d6f8a','#eee4f3','vest','joy','出游快乐 +8',45,Infinity],
 ['阳台园丁',240,'#85a18a','#debb64','#f0efdc','apron',5,'巧手主课 +2',60,Infinity],
 ['退休茶会',455,'#944f63','#d9ae8c','#f4dad6','dress',3,'亲和主课 +2',60,Infinity],
 ['雨后球场',62,'#d9787b','#57677b','#faf0df','sport',2,'体魄主课 +2',10,17],
 ['格纹图书日',78,'#a87650','#6b4939','#f1e0c5','vest',0,'学识主课 +2',10,17],
 ['樱花短斗篷',97,'#dda4ad','#75a694','#fff5dd','dress',3,'亲和主课 +2',10,17],
 ['星星睡衣',85,'#778fc2','#eec871','#e6ebfa','sport','joy','出游快乐 +8',10,17],
 ['漫游旅行装',218,'#697857','#465b78','#efe5d6','vest','ease','学习、工作少耗 5 体力',18,44],
 ['木槿长裙',256,'#ad7c94','#945e72','#fae3eb','dress',3,'亲和主课 +2',18,44],
 ['展览策展人',340,'#4f3c5d','#c49d72','#e6dfe9','vest','pay','工作收入 +20%',18,44],
 ['午后海风',210,'#7999b4','#7daf9d','#fff6e4','sailor','joy','出游快乐 +8',18,44],
 ['秋日书店',285,'#a76646','#77543e','#ead4b9','vest',0,'学识主课 +2',45,Infinity],
 ['街坊合唱',318,'#495c75','#d19f58','#f5ecda','vest',4,'表达主课 +2',45,Infinity],
 ['暮色长衫',390,'#8f475a','#b28c66','#e7c6ca','dress','ease','学习、工作少耗 5 体力',45,Infinity],
 ['花市周末',260,'#ad7785','#54768f','#f4ddd9','vest','joy','出游快乐 +8',45,Infinity],
 ['晨光太极',280,'#899274','#bac191','#f3eed9','sport',2,'体魄主课 +2',60,Infinity],
 ['听雨针织',365,'#58688a','#a994b6','#e9ddec','vest','ease','学习、工作少耗 5 体力',60,Infinity],
 ['老友春游',335,'#4d8b87','#a9bbaa','#f0e4cd','vest',3,'亲和主课 +2',60,Infinity],
 ['雪夜围炉',380,'#ca7770','#838462','#f6dcd2','vest','joy','出游快乐 +8',60,Infinity]
]
export const outfits=clothes.map(([name,price,base,trim,top,style,perk,desc,minAge=10,maxAge=Infinity],id)=>({id,name,price,base,trim,top,style,perk,desc,minAge,maxAge,classic:id<12}))

export const faces=[
 {id:0,name:'清澈圆眼',detail:'自然圆润的大眼与双眼皮。'},
 {id:1,name:'雀斑笑眼',detail:'保留圆眼，鼻尖点上自然雀斑。'},
 {id:2,name:'柔弧眉眼',detail:'保留圆眼，加一笔轻柔的眉弧。'}
]
export const accessories=[
 {id:0,name:'不戴配饰',detail:'利落自然，让衣服做主角。',icon:'check'},
 {id:1,name:'雏菊发夹',detail:'一朵小雏菊，别在发梢上。',icon:'flower'},
 {id:2,name:'金框眼镜',detail:'细细的金属镜框，带一点书卷气。',icon:'book'},
 {id:3,name:'蜜桃蝴蝶结',detail:'温软的蜜桃色，系住一角发丝。',icon:'heart'},
 {id:4,name:'薄荷围巾',detail:'一圈浅绿色，把风挡在衣领外。',icon:'scissors'},
 {id:5,name:'珍珠耳饰',detail:'两颗小小的亮点，走路时跟着摇。',icon:'star'}
]
export const outfitPeriod=o=>o.classic?'经典不限年龄':o.minAge===10?'10–17 岁':o.minAge===18?'18–44 岁':o.minAge===45?'45 岁起':'60 岁起'

export const hairstyles=[
 {id:0,name:'短波波',detail:'清爽齐下巴短发，轻轻包住脸颊。'},
 {id:1,name:'微卷披肩',detail:'发尾自然微卷，轻轻垂到肩头。'},
 {id:2,name:'侧编发',detail:'把一缕头发编到肩边，带一点松弛感。'}
]
export const hairColors=[
 {id:0,name:'原生发色',detail:'保留当下年龄的自然发色。',swatch:'#6a4636'},
 {id:1,name:'深栗棕',detail:'低调的暖栗色，比原生发色更暖。',swatch:'#62382d'},
 {id:2,name:'蜂蜜茶',detail:'浅一度的暖茶棕，靠近阳光的颜色。',swatch:'#b17c52'},
 {id:3,name:'墨蓝黑',detail:'深色底子，有一点清冷的蓝调。',swatch:'#313541'}
]
// Four stable slots: 0 is always bare face. Slot numbering is part of saved looks.
export const makeupStages=[
 {id:'youth',name:'童年',age:10,outfit:0},
 {id:'adult',name:'成年',age:18,outfit:28},
 {id:'mature',name:'熟龄',age:45,outfit:32},
 {id:'retired',name:'晚年',age:60,outfit:36}
]
export const makeupStageFor=(age=10)=>makeupStages[age>=60?3:age>=45?2:age>=18?1:0]
const bare={id:0,name:'素颜',detail:'不加妆容，保留自然气色。',swatch:'#f6d7c0'}
const set=(rows)=>[bare,...rows.map(([name,detail,swatch,effect],i)=>({id:i+1,name,detail,swatch,effect}))]
const stageMakeup={
 youth:set([
  ['桃杏气色','双颊一点桃杏色，不画眼线和口红。','#e58b73',{cheek:'#e17d67',flush:.5,r:7}],
  ['草莓红晕','圆圆的粉莓色脸颊，像跑完操。','#d97487',{cheek:'#cb5d79',flush:.51,r:5.9}],
  ['晒太阳','暖蜜色淡晕横过鼻梁和双颊。','#cc9559',{cheek:'#cd8c47',flush:.38,r:9,bridge:true}]
 ]),
 adult:set([
  ['杏桃日常','杏桃腮红、珊瑚唇，适合日常。','#d86d59',{cheek:'#ed8d65',flush:.49,r:8,lip:'#c95743',coverage:.76,eye:'#a4774c',eyeSoft:.38}],
  ['玫瑰约会','玫瑰色唇、冷粉眼影和上提腮红。','#a84660',{cheek:'#c15e81',flush:.52,r:7,lift:3,lip:'#a13c53',coverage:.9,eye:'#a3597c',eyeSoft:.65}],
  ['金棕晚宴','金棕眼影配枫糖色唇，暖金提亮眼角。','#ac6a3f',{cheek:'#ca834f',flush:.39,r:8,lip:'#9e4831',coverage:.91,eye:'#976336',eyeSoft:.76,highlight:true}]
 ]),
 mature:set([
  ['茶玫瑰','柔雾豆沙唇和茶粉腮红。','#a96870',{cheek:'#bc7782',flush:.43,r:9,lip:'#95525c',coverage:.77,eye:'#9d7871',eyeSoft:.4}],
  ['柔雾砖红','砖红唇、偏高的杏褐腮红，眼周留白。','#a14f3c',{cheek:'#c57950',flush:.47,r:7,lift:3,lip:'#973d31',coverage:.95}],
  ['葡萄酒色','深莓唇配薄薄的梅紫眼影。','#7b425a',{cheek:'#ab6788',flush:.36,r:7,lip:'#7c3452',coverage:.92,eye:'#8d607d',eyeSoft:.61}]
 ]),
 retired:set([
  ['淡杏润唇','软杏双颊、薄薄一层杏色润唇。','#c98969',{cheek:'#df9676',flush:.38,r:8,lip:'#be735c',coverage:.5}],
  ['暖豆沙','温柔的豆沙唇与浅玫瑰腮红。','#a96971',{cheek:'#ca7d8a',flush:.43,r:8,lip:'#a25562',coverage:.79}],
  ['梅红赴约','一点明净的梅红唇，保留眼周与细纹。','#9d4e6a',{cheek:'#ba728d',flush:.41,r:7,lift:1,lip:'#933a5f',coverage:.89}]
 ])
}
export const makeupsFor=age=>stageMakeup[makeupStageFor(age).id]
export const makeups=makeupsFor(10)
