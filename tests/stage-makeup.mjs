import test from 'node:test'
import assert from 'node:assert/strict'
import {makeupStages,makeupStageFor,makeupsFor,outfits} from '../catalog.js'
import {portrait} from '../art.js'
test('四年龄各有 3 个独立妆面和素颜；跨阶段存档编号稳定',()=>{
 assert.deepEqual([17,18,44,45,59,60].map(a=>makeupStageFor(a).id),['youth','adult','adult','mature','mature','retired'])
 const names=[],effects=[]
 for(const stage of makeupStages){
  const options=makeupsFor(stage.age)
  assert.deepEqual(options.map(o=>o.id),[0,1,2,3])
  for(const {id,name} of options){
   const result=portrait(outfits[stage.outfit],stage.age,{makeup:id})
   assert(result.includes(name))
   assert.equal(result.includes('class="cosmetics"'),Boolean(id))
   if(id){names.push(name);effects.push(result.match(/<g class="cosmetics" aria-hidden="true">.*?<\/g>/)?.[0])
    assert.equal(Boolean(options[id].effect.lip),stage.id!=='youth')
   }
  }
 }
 assert.equal(new Set(names).size,12)
 assert.equal(new Set(effects).size,12)
})
