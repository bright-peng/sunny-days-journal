import test from 'node:test'
import assert from 'node:assert/strict'
import {SOUND_KEY,cues,tracks,prefsFrom,installGameSound} from '../sound.js'

function fixture(){
 const handlers={},stored=new Map(),osc=[]
 const host={Event,localStorage:{getItem:k=>stored.get(k),setItem:(k,v)=>stored.set(k,v)},
     document:{hidden:false,addEventListener:(n,cb)=>handlers[n]=cb,querySelectorAll:()=>[]},
     performance:{now:()=>200},AudioContext:class{
        currentTime=0;state='running';destination={}
        createOscillator(){const o={frequency:{setValueAtTime(v){o.frequencyValue=v}},connect(){},disconnect(){},start(t){o.startTime=t},stop(t){o.stopTime=t}};osc.push(o);return o}
        createGain(){return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}}}
     }}
 const audio={paused:true,requests:0,dispatchEvent(){},pause(){this.paused=true},async play(){this.requests++;this.paused=false}}
 return {host,audio,handlers,stored,osc}
}
test('音乐不自动播放，成年换曲，关闭后退休换阶段不复播',async()=>{
 const {audio,host}=fixture(), s=installGameSound(audio,host)
 s.stage('adult');assert.equal(audio.requests,0)
 assert(await s.toggleMusic());assert.equal(audio.src,tracks.adult.source)
 s.stage('retired');assert.equal(audio.src,tracks.retired.source);assert.equal(audio.requests,2)
 assert.equal(await s.toggleMusic(),false)
 s.stage('town');assert.equal(audio.requests,2)
})
test('声音设置独立记忆，不会自动开音效；奖励发出三音',()=>{
 const {audio,host,handlers,stored,osc}=fixture(), s=installGameSound(audio,host)
 assert.equal(s.play('reward'),false)
 handlers.click({target:{closest:()=>true}})
 assert.equal(stored.has(SOUND_KEY),false)
 assert.equal(s.play('reward'),false)
 assert.equal(osc.length,cues.reward.length)
 assert.equal(audio.requests,0)
 assert.deepEqual(prefsFrom({music:101,level:-1,enabled:1}),{music:100,level:0,enabled:false})
})
