import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {outfits} from '../catalog.js'
import {doll,faceStage} from '../art.js'
test('24 套服装与 9 张年龄面容都是独立有效图片',async()=>{
 const paths=[...outfits.map(o=>'outfit-'+String(o.id).padStart(2,'0')), ...['youth','adult','mature'].flatMap(s=>[0,1,2].map(i=>'face-'+s+'-'+i))]
 assert.equal(paths.length,33)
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
 assert.deepEqual(src(doll(outfits[0],10)),['./assets/outfit-00.webp'])
 for(const [age,stage] of [[10,'youth'],[27,'adult'],[65,'mature']]){
   for(let f=0;f<3;f++)assert.deepEqual(src(doll(outfits[23],age,{face:f,accessory:4})),['./assets/outfit-23.webp','./assets/face-'+stage+'-'+f+'.webp'])
 }
 const a=doll(outfits[19],64,{face:1,accessory:0}), b=doll(outfits[19],64,{face:1,accessory:5})
 assert.deepEqual(src(a),src(b))
 assert.notEqual(a,b)
})
