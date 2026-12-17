import test from 'node:test'
import assert from 'node:assert/strict'
import {postcards,finds,readAlbum,keepCard} from '../walks.js'
test('每季都有不扣时段可收藏的相纸，留存后不会再记第二次',()=>{
 for(const season of ['春','夏','秋','冬']){
   const options=postcards.filter(c=>c.season===season)
   assert.equal(options.length,2)
   for(const c of options){
     const a={day:2,energy:70,cash:40,joy:54,today:Array(c.light[0]).fill({kind:'course',id:0})}
     const before=JSON.stringify(a)
     assert(finds(a,c.place,season).some(x=>x.id===c.id))
     assert(!keepCard(a,c.id,'elsewhere',season,0))
     assert(keepCard(a,c.id,c.place,season,1))
     assert(!keepCard(a,c.id,c.place,season,0))
     assert.equal(JSON.stringify({...a,album:undefined}),before)
     assert.equal(readAlbum(JSON.parse(JSON.stringify(a)))[c.id].tone,1)
   }
 }
})
test('损坏或外来的相片记录不影响可用存档',()=>{
 assert.deepEqual(readAlbum({day:1,album:{unknown:{tone:0,day:1},chalk:{tone:3,day:1},bell:{tone:0,day:2}}}),{})
 assert(!keepCard({day:0,today:[],pending:'d1'},'chalk','school','春',1))
})
