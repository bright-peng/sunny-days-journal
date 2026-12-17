import test from 'node:test'
import assert from 'node:assert/strict'
import {levels,move,collected,completed,init,starTotal} from '../observatory.js'

function shortest(level){
 const first=init(level), todo=[first], seen=new Set()
 for(let i=0;i<todo.length;i++){
   const trail=todo[i], [x,y]=trail.at(-1)
   const stars=[...new Set(trail.filter(([a,b])=>level.rows[b][a]==='*').map(p=>p.join(',')))].sort().join(';')
   const key=x+':'+y+'|'+stars
   if(seen.has(key))continue
   seen.add(key)
   if(completed(level,trail))return trail
   for(let d=0;d<4;d++){const next=move(level,trail,d);if(next!==trail)todo.push(next)}
 }
}
test('星图三关均可解，最佳路线需要越来越多步',()=>{
 const moves=[]
 for(const l of levels){
   const s=shortest(l)
   assert(s?.length);assert.equal(collected(l,s),starTotal(l))
   moves.push(s.length-1)
 }
 assert(moves[1]>moves[0]&&moves[2]>moves[1],moves.join(','))
})
test('不能穿墙或越界，走进观测台必须先集齐星星',()=>{
 const l=levels[0], t=init(l)
 assert.equal(move(l,t,0),t);assert.equal(move(l,t,3),t)
 const early=[[0,0],[1,0],[2,0],[3,0],[3,1],[3,2],[3,3]]
 assert(!completed(l,early))
 const s=shortest(l)
 assert(completed(l,s))
 assert.equal(move(l,s,2),s)
})
