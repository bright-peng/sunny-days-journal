import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {outfits} from '../catalog.js'
import {doll,portrait,faceStage} from '../art.js'
test('40 套服装与 48 张分龄发型与发色组合都是独立有效图片',async()=>{
 const paths=[...outfits.map(o=>'outfit-'+String(o.id).padStart(2,'0')), ...['youth','adult','mature','retired'].flatMap(s=>[0,1,2].flatMap(i=>['','-c1','-c2','-c3'].map(c=>'riverface-'+s+'-'+i+c)))]
 assert.equal(paths.length,88)
 const hashes=new Set()
 for(const p of paths){
   const data=await readFile(new URL('../assets/'+p+'.webp',import.meta.url))
   assert.equal(data.toString('ascii',0,4),'RIFF')
   assert.equal(data.toString('ascii',8,12),'WEBP')
   assert(data.length>1000)
   hashes.add(createHash('sha256').update(data).digest('hex'))
 }
 assert.equal(hashes.size,paths.length)
})
test('四阶段有独立的手绘发型，面容色彩与服装各自保留',()=>{
 const src=(art)=>[...art.matchAll(/href="([^"]+)"/g)].map(s=>s[1])
 assert.deepEqual([10,17,18,45,59,60,65].map(faceStage),['youth','youth','adult','mature','mature','retired','retired'])
 assert.deepEqual(src(doll(outfits[0],10)),['./assets/outfit-00.webp','./assets/riverface-youth-0.webp'])
 for(const [age,stage] of [[10,'youth'],[27,'adult'],[48,'mature'],[65,'retired']]){
   for(let h=0;h<3;h++){
    for(let c=0;c<4;c++) assert.deepEqual(src(doll(outfits[23],age,{hair:h,hairColor:c,accessory:4})),['./assets/outfit-23.webp','./assets/riverface-'+stage+'-'+h+(c?'-c'+c:'')+'.webp'])
   }
 }
 const a=doll(outfits[19],64,{face:1}), b=doll(outfits[19],64,{face:1,accessory:5})
 assert.deepEqual(src(a),src(b))
 assert.notEqual(a,b)
 for(const key of ['face','makeup','accessory']){
   assert.notEqual(doll(outfits[0],23),doll(outfits[0],23,{[key]:1}))
 }
 const close=portrait(outfits[0],63,{face:2,accessory:3})
 const detail=portrait(outfits[0],63,{face:2,accessory:3},true)
 assert.match(close,/class="face-portrait"/)
 assert.match(detail,/class="face-portrait detail-portrait"/)
 assert.match(close,/data-stage="retired"/)
 assert.deepEqual(src(close),src(detail))
 assert.deepEqual(src(close),src(doll(outfits[0],63,{face:2,accessory:3})))
})
