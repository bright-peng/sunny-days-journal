import test from 'node:test'
import assert from 'node:assert/strict'
import {outfits,faces,accessories,outfitPeriod} from '../catalog.js'
import {fresh,freshAdult,advanceAge,age,choose,valid,wrap,canBuyOutfit,outfitProblem,purchase,equip,appearance,styleLook,benefits,ref} from '../life.js'

function at(ageWanted){
 const s=ageWanted<23?fresh():freshAdult()
 if(s.pending)choose(s,0)
 while(age(s)<ageWanted){
   s.day++
 }
 s.cash=5000
 assert(valid(s))
 return s
}
function restored(s){
 const copy=JSON.parse(JSON.stringify(s))
 assert(valid(copy))
 return copy
}
test('经典衣装和存档编号不动；新衣装按年龄解锁，旧系列一直保留',()=>{
 assert.equal(outfits.length,24)
 assert.equal(new Set(outfits.map(x=>x.name)).size,24)
 assert.equal(outfits[0].name,'雏菊校服')
 assert.equal(outfits[11].name,'星河漫游')
 assert(outfits.slice(0,12).every(x=>x.classic))
 for(const [years,ids] of [[[10,17],[12,13,14,15]],[[18,22,23,42],[12,13,14,15,16,17,18,19]],[[46,58],[12,13,14,15,16,17,18,19,20,21]],[[60,65],[12,13,14,15,16,17,18,19,20,21,22,23]]]){
   for(const y of years){
      const s=at(y)
      assert.deepEqual(outfits.slice(12).filter(o=>canBuyOutfit(s,o)).map(o=>o.id),ids)
   }
 }
 assert.match(outfitPeriod(outfits[22]),/60 岁/)
})
test('童年期买得到四套新衣，不能提前购买成年或退休款',()=>{
 for(let k=12;k<=15;k++){
    const s=fresh()
    assert(purchase(s,k))
    assert.equal(s.cash,100-outfits[k].price)
    assert.deepEqual(s.today,[])
    assert.equal(restored(s).wear,k)
 }
 const s=at(10)
 assert.match(outfitProblem(s,16),/18 岁起/)
 assert(!purchase(s,16))
 assert(!purchase(s,22))
 assert.equal(s.cash,5000)
})
test('旧衣换穿不受年龄限制，过季后依然可读档；重复购买不扣钱',()=>{
 const s=at(17)
 assert(purchase(s,12))
 const cash=s.cash
 assert(!purchase(s,12))
 assert.equal(s.cash,cash)
 s.day+=4
 assert.equal(age(s),18)
 assert(canBuyOutfit(s,outfits[12]))
 assert(purchase(s,13))
 assert(purchase(s,17))
 assert(purchase(s,5))
 assert(equip(s,12))
 assert.equal(restored(s).wear,12)
})
test('面容和配饰独立保存、免费、不影响衣服加成及体力时段',()=>{
 const s=fresh()
 assert.deepEqual(appearance(s),{face:0,accessory:0})
 assert.equal(s.look,undefined)
 const basic=benefits(s,ref('course',0,s.day))
 for(const f of faces){
   assert(styleLook(s,'face',f.id))
   for(const a of accessories){
     assert(styleLook(s,'accessory',a.id))
     assert.deepEqual(appearance(restored(s)),{face:f.id,accessory:a.id})
     assert.deepEqual(benefits(s,ref('course',0,s.day)),basic)
     assert.deepEqual(s.today,[])
     assert.equal(s.cash,100)
     assert.equal(s.energy,100)
     assert.equal(s.wear,0)
   }
 }
})
test('拒绝超范围面容配饰与不属于衣橱的换上操作',()=>{
 const s=fresh()
 assert(!styleLook(s,'makeup',0))
 assert(!styleLook(s,'face',3))
 assert(!styleLook(s,'accessory',6))
 assert(!styleLook(s,'accessory','5'))
 assert(!equip(s,13))
 assert(valid(s))
 assert(!valid({...s,look:{face:2,accessory:999}}))
 assert(!valid({...s,owned:[0,0]}))
 assert(!valid({...s,owned:[0,24]}))
})
