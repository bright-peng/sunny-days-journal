// Local-only audio. A player gesture is required before any sound can play.
export const SOUND_KEY='sunny-life.audio.v2'
export const tracks=Object.freeze({
 town:{source:'./assets/spring.mp3',title:'晴日慢信'},
 adult:{source:'./assets/adult-theme.mp3',title:'给明天留一盏灯'},
 retired:{source:'./assets/retired-theme.mp3',title:'河岸，晚一点见'},
 evening:{source:'./assets/evening-theme.mp3',title:'等风铃响过'}
})
const clamp=(number,fallback)=>typeof number==='number'&&Number.isFinite(number)?Math.max(0,Math.min(100,Math.round(number))):fallback
export const prefsFrom=raw=>({music:clamp(raw?.music,64),level:clamp(raw?.level,55),enabled:raw?.enabled===true})
// [offset seconds, pitch Hz, duration seconds, oscillator, relative level]
export const cues=Object.freeze({
 step:[[0,386,.075,'sine',.14],[.055,505,.105,'sine',.08]],
 page:[[0,685,.08,'triangle',.055],[.033,427,.11,'sine',.075]],
 success:[[0,587,.17,'sine',.20],[.060,740,.22,'sine',.14]],
 reward:[[0,523,.20,'sine',.22],[.095,659,.23,'sine',.18],[.190,784,.36,'sine',.14]],
 blocked:[[0,329,.115,'sine',.115],[.078,272,.13,'sine',.095]],
 wardrobe:[[0,495,.13,'triangle',.085],[.057,622,.14,'sine',.16],[.113,740,.20,'sine',.11]],
 school:[[0,232,.095,'sine',.12],[.091,418,.20,'triangle',.095],[.16,625,.24,'sine',.08]],
 stadium:[[0,170,.065,'triangle',.16],[.106,192,.062,'sine',.12]],
 museum:[[0,580,.16,'sine',.13],[.105,872,.32,'sine',.08]],
 market:[[0,480,.14,'triangle',.09],[.045,721,.24,'sine',.13],[.13,962,.28,'sine',.065]],
 park:[[0,627,.20,'sine',.10],[.116,942,.27,'sine',.08],[.237,785,.42,'sine',.055]],
 home:[[0,164,.11,'triangle',.13],[.073,246,.18,'sine',.13]],
 photo:[[0,207,.052,'triangle',.15],[.031,301,.067,'triangle',.12],[.129,742,.24,'sine',.12]],
 friend:[[0,440,.16,'sine',.17],[.11,554,.24,'sine',.14],[.207,660,.32,'sine',.11]]
})

function paperTexture(ctx){
 const len=Math.round(ctx.sampleRate*.23),b=ctx.createBuffer(1,len,ctx.sampleRate),a=b.getChannelData(0)
 let state=17021,smooth=0
 for(let i=0;i<len;i++){
   state=(Math.imul(1664525,state)+1013904223)>>>0
   const white=state/0x80000000-1
   smooth+=.18*(white-smooth)
   const t=i/len, env=(1-Math.exp(-t*52))*Math.pow(1-t,2.2)
   a[i]=(white*.17+smooth*.56)*env
 }
 return b
}

export function installGameSound(audio,host=globalThis){
 const doc=host.document
 let prefs=prefsFrom()
 try{prefs=prefsFrom(JSON.parse(host.localStorage.getItem(SOUND_KEY)||'null'))}catch{}
 let theme='town', loaded='', desired=false, request=0, ctx, last=0, brush
 const persist=()=>{try{host.localStorage.setItem(SOUND_KEY,JSON.stringify(prefs))}catch{}}
 const musicVolume=()=>{audio.volume=prefs.music/100;audio.muted=prefs.music===0}
 musicVolume()
 function selectTrack(){
   if(loaded===theme)return
   loaded=theme
   audio.src=tracks[theme].source
 }
 function stage(name){
   if(!Object.hasOwn(tracks,name)||name===theme)return
   theme=name
   doc.querySelectorAll('[data-audio-track]').forEach(el=>el.textContent=tracks[theme].title)
   if(!desired)return
   const serial=++request
   selectTrack()
   // Promise catches on WebKit if play requires a new user gesture; never interrupt game flow.
   try{
     Promise.resolve(audio.play()).catch(()=>{
       if(serial===request){desired=false;audio.pause();audio.dispatchEvent(new host.Event('pause'))}
     })
   }catch{desired=false;audio.pause()}
 }
 async function toggleMusic(){
   if(desired){
     desired=false;++request;audio.pause();return false
   }
   desired=true
   const serial=++request
   try{
     selectTrack()
     await audio.play() // Keep this invocation inside the user's original tap.
     return desired&&serial===request&&!audio.paused
   }catch(err){
     if(serial!==request)return false
     desired=false
     throw err
   }
 }
 function play(kind,preview=false){
   const notes=cues[kind],level=preview?Math.min(80,prefs.level||50):prefs.level
   if(!notes||(!preview&&!prefs.enabled)||level===0||doc.hidden)return false
   const Audio=host.AudioContext||host.webkitAudioContext
   if(!Audio)return false
   try{
     ctx??=new Audio()
     const now=Number(host.performance.now())
     if(last&&now-last<60)return false
     last=now
     if(ctx.state!=='running')Promise.resolve(ctx.resume()).catch(()=>{})
     const start=ctx.currentTime+.004
     if(['step','page','school','stadium','park','home','photo'].includes(kind)&&ctx.createBuffer){
       brush??=paperTexture(ctx)
       const src=ctx.createBufferSource(),g=ctx.createGain()
       src.buffer=brush
       src.playbackRate.value=kind==='photo'?2.9:kind==='stadium'?1.85:kind==='park'?.77:1.25
       g.gain.value=(kind==='park'?.08:.16)*level/100
       src.connect(g);g.connect(ctx.destination)
       src.onended=()=>{src.disconnect();g.disconnect()}
       src.start(start)
     }
     for(const [delay,pitch,length,type,vol] of notes){
       const t=start+delay
       const osc=ctx.createOscillator(),gain=ctx.createGain()
       osc.type=type;osc.frequency.setValueAtTime(pitch,t)
       gain.gain.setValueAtTime(.0001,t)
       gain.gain.exponentialRampToValueAtTime(vol*.34*level/100,t+.010)
       gain.gain.exponentialRampToValueAtTime(.0001,t+length)
       osc.connect(gain);gain.connect(ctx.destination)
       osc.onended=()=>{osc.disconnect();gain.disconnect()}
       osc.start(t);osc.stop(t+length+.012)
     }
     return true
   }catch{return false}
 }
 function settingsHtml(){
   return '<section class="audio-settings" aria-label="声音设置"><h3>声音设置</h3>'+
     '<p class="subtle">当前配乐：<span data-audio-track>'+tracks[theme].title+'</span>。音乐不会自动播放。</p>'+
     '<label class="audio-row">音乐音量 <output data-level-out="music">'+prefs.music+'%</output><input type="range" min="0" max="100" step="1" value="'+prefs.music+'" data-game-level="music"></label>'+
     '<label class="audio-check"><input type="checkbox" data-game-effects'+(prefs.enabled?' checked':'')+'> 开启互动音效</label>'+
     '<label class="audio-row">音效音量 <output data-level-out="level">'+prefs.level+'%</output><input type="range" min="0" max="100" step="1" value="'+prefs.level+'" data-game-level="level"></label>'+
     '<button type="button" class="outline wide" data-game-audio-test>试听音效</button></section>'
 }
 doc.addEventListener('input',e=>{
   const kind=e.target?.dataset?.gameLevel
   if(kind!=='music'&&kind!=='level')return
   prefs[kind]=clamp(Number(e.target.value),prefs[kind])
   const out=e.target.parentElement.querySelector('[data-level-out]')
   if(out)out.textContent=prefs[kind]+'%'
   musicVolume();persist()
 })
 doc.addEventListener('change',e=>{
   if(!e.target?.matches?.('[data-game-effects]'))return
   prefs.enabled=e.target.checked
   persist()
   if(prefs.enabled)play('success')
 })
 doc.addEventListener('click',e=>{
   if(!e.target?.closest?.('[data-game-audio-test]'))return
   play('reward',true)
 })
 return {stage,toggleMusic,play,settingsHtml}
}
