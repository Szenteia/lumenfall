import test from 'node:test';
import assert from 'node:assert/strict';
import {drawGuard} from '../src/guard.js';
import {createGame} from '../src/game.js';
import {exportSave,importSave} from '../src/transfer.js';
const colors=new Set(['#92bec6','#304b60','#b6f4e5','#cda16c','#58402c','#ffe0a2','#b789a2','#364257','#e8a9bc']);
function trace(enemy,theme,size=40,hit=null,stride=0,attack=null){const calls=[];const ctx=new Proxy({},{get:(_,k)=>(...a)=>calls.push([k,...a]),set:(_,k,v)=>{calls.push([k,v]);return true;}});drawGuard(ctx,enemy,hit,size,stride,theme,attack);return calls;}
function head(calls){let active=false;return calls.filter(c=>{if(c[0]==='fillStyle'){active=colors.has(c[1]);return false;}return active;});}
const enemy=Object.freeze({x:2,y:3,hp:8});
test('Regional helmet geometry is distinct, bounded and deterministic at three scales',()=>{
 for(const size of [20,40,80]){
  const shapes=['mist','amber','crystal'].map(id=>{
   const theme=Object.freeze({id}),calls=trace(enemy,theme,size),shape=head(calls);
   assert.deepEqual(calls,trace(enemy,theme,size));assert.ok(calls.some(c=>c[0]==='scale'&&c[1]===size/40));
   for(const [op,x,y] of shape)if(op==='moveTo'||op==='lineTo')assert.ok(x>=-10&&x<=10&&y>=-16&&y<=3);
   assert.equal(calls.filter(c=>c[0]==='save').length,calls.filter(c=>c[0]==='restore').length);return shape;
  });assert.equal(new Set(shapes.map(JSON.stringify)).size,3);
 }
 const crystal=head(trace(enemy,{id:'crystal'})).filter(c=>['moveTo','lineTo'].includes(c[0])).map(c=>c.slice(1));
 assert.deepEqual(crystal,[[-10,-10],[-7,-15],[-3,-13],[0,-16],[3,-13],[7,-15],[10,-10],[9,1],[5,3],[-5,3],[-9,1],[-8,-10],[-5,-13],[0,-11],[5,-13],[8,-10],[7,-1],[0,2],[-7,-1],[-2,-12],[0,-16],[2,-12],[0,-8]]);
});
test('Helmets preserve bounds under combined combat poses, anchored HP and immutable inputs',()=>{
 for(const id of ['mist','amber','crystal'])for(const stride of [-1,0,1])for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const hit=Object.freeze({x:2,y:3,dx,dy,survived:true,strength:1}),attack=Object.freeze({dx,dy,strength:1}),theme=Object.freeze({id});
  const before=JSON.stringify({enemy,hit,attack,theme}),calls=trace(enemy,theme,40,hit,stride,attack);
  const offsets=calls.filter(c=>c[0]==='translate');assert.ok(Math.hypot(...offsets[1].slice(1))<=4);
  assert.ok(calls.some(c=>c[0]==='fillRect'&&c[1]===-10&&c[2]===15&&c[3]===16));
  assert.equal(JSON.stringify({enemy,hit,attack,theme}),before);
 }
});
test('Legacy and current expedition transfers preserve themed guard rendering',()=>{
 for(const rulesVersion of [1,2,3,4]){
  const s=createGame({dayId:'2026-11-29',rulesVersion}),before=JSON.stringify(s),restored=importSave(exportSave(s).text);
  for(const id of ['mist','amber','crystal'])assert.deepEqual(s.enemies.map(e=>trace(e,{id})),restored.enemies.map(e=>trace(e,{id})));
  assert.equal(JSON.stringify(s),before);
 }
});
