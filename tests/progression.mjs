import test from 'node:test'
import assert from 'node:assert/strict'
import {careers,courses,outings,shifts,outfits} from '../catalog.js'
import {act,age,benefits,blocked,canBuyOutfit,choose,fresh,grade,onward,purchase,ready,valid,wrap} from '../life.js'

const reloadable=s=>assert(valid(JSON.parse(JSON.stringify(s))),'Every completed choice must leave a reloadable save')
const openPage=s=>{if(s.pending) assert(choose(s,0))}
for(const career of careers) test('从小学走到'+career.name+'的结局',()=>{
 const s=fresh('小试',career.id)
 const goal=new Map([[career.p,career.a],[career.q,career.b]])
 function lessonScore(a){
   return benefits(s,a).gains.reduce((n,[i,gain])=>n+Math.min(gain,Math.max(0,(goal.get(i)??0)-s.ability[i])),0)
 }
 for(let d=0;d<52;d++){
   assert.equal(s.day,d)
   openPage(s)
   for(let i=0;i<3;i++){
     const leisure=outings(s.day)
     let a=s.joy<52?leisure[2]:null
     a??=ready(s,career)?career:null
     a??=age(s)>=16&&!s.part.some(Boolean)?shifts.find(j=>ready(s,j)):null
     a??=[...courses].sort((x,y)=>lessonScore(y)-lessonScore(x))[0]
     if(blocked(s,a)) a=leisure[0]
     assert.equal(act(s,a).err,undefined)
     openPage(s)
     assert.equal(s.today.length,i+1)
     reloadable(s)
   }
   assert(wrap(s))
   reloadable(s)
 }
 assert.equal(s.ending.id,career.id)
 assert(s.part.some(Boolean))
 assert.equal(grade(s.work[career.id]),3)
 onward(s)
 assert(!s.free)
 assert.equal(s.day,52)
 assert.equal(s.life.youth.id,career.id)
 openPage(s)
 const lateLife=outfits.at(-1)
 assert(!canBuyOutfit(s,lateLife),'a late-life outfit is not available at 23')
 const available=outfits.find(o=>o.classic&&o.id!==s.wear&&o.price<=s.cash)
 assert(available&&purchase(s,available.id))
 assert.equal(s.wear,available.id)
 reloadable(s)
})
