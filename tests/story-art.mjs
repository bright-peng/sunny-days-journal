import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {story,dayKey} from '../story.js'
import {places} from '../town.js'
import {storyArt,storyArtFallback} from '../story-art.js'
const assetExists=src=>assert.ok(existsSync(new URL('.'+src,import.meta.url)),src)

test('every town letter and life or companion scene resolves to a shipped asset',()=>{
 for(let i=1;i<=51;i++){
  const key=dayKey(i)
  if(key){ assert.ok(story({pending:key,work:[]}));assetExists(storyArt(key).src) }
 }
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const key='f'+i+j
  assert.ok(story({pending:key}));assetExists(storyArt(key).src)
 }
 for(const place of Object.keys(places))assetExists(storyArt('c0m',place).src)
 for(const scene of ['school','town','work','chapter-first','chapter-established','chapter-midlife','chapter-retired'])assetExists(storyArt('a80',null,scene).src)
 assetExists(storyArtFallback)
})

test('second bicycle has its own image and only story-specific art has descriptive alt',()=>{
 const bike=storyArt('f00')
 assert.match(bike.src,/story-bike\.webp$/)
 assert.match(bike.alt,/自行车/)
 assert.notEqual(bike.src,storyArtFallback)
 assert.equal(storyArt('c0m','stadium').src,'./assets/venue-stadium.webp')
 assert.equal(storyArt('c0m','stadium').alt,'')
})
