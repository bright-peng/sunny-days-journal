import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {outfits} from '../catalog.js'
import {doll,portrait,faceStage} from '../art.js'
test('40 套服装与 36 张年龄面容与发色组合都是独立有效图片',async()=>{
 const paths=[...outfits.map(o=>'outfit-'+String(o.id).padStart(2,'0')), ...['youth','adult','mature'].flatMap(s=>[0,1,2].flatMap(i=>['','-c1','-c2','-c3'].map(c=>'visage-'+s+'-'+i+c)))]
 assert.equal(paths.length,76)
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
test('换面容和年龄会换面部图层，但不串图或更换衣服',()=>{
 const src=(art)=>[...art.matchAll(/href="([^"]+)"/g)].map(s=>s[1])
 assert.deepEqual([17,18,45,60].map(faceStage),['youth','adult','mature','mature'])
 assert.deepEqual(src(doll(outfits[0],10)),['./assets/outfit-00.webp','./assets/visage-youth-0.webp'])
 for(const [age,stage] of [[10,'youth'],[27,'adult'],[65,'mature']]){
   for(let f=0;f<3;f++)assert.deepEqual(src(doll(outfits[23],age,{face:f,accessory:4})),['./assets/outfit-23.webp','./assets/visage-'+stage+'-'+f+'.webp'])
 }
 const a=doll(outfits[19],64,{face:1,accessory:0}), b=doll(outfits[19],64,{face:1,accessory:5})
 assert.deepEqual(src(a),src(b))
 assert.notEqual(a,b)
 const colored=doll(outfits[19],64,{face:1,accessory:0,hair:2,hairColor:3,makeup:2})
 assert.deepEqual(src(colored),['./assets/outfit-19.webp','./assets/visage-mature-1-c3.webp'])
 assert.notEqual(colored,a)
 const close=portrait(outfits[0],63,{face:2,accessory:3})
 assert.match(close,/class="face-portrait"/)
 assert.match(close,/viewBox="0 0 164 174"/)
 assert.deepEqual(src(close),src(doll(outfits[0],63,{face:2,accessory:3})))
})
