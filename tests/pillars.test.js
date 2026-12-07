import test from 'node:test';
import assert from 'node:assert/strict';
import {pillarCells,drawPillar} from '../src/pillars.js';
import {generatePillaredTwinDungeon} from '../src/pillared-twin-dungeon.js';
import {ENVIRONMENTS,drawDungeon,createDungeonBackground} from '../src/environment.js';
import {createGame,step} from '../src/game.js';
import {expeditionSize} from '../src/expedition-size.js';
import {exportSave,importSave} from '../src/transfer.js';
function record(){
 const calls=[];return {calls,ctx:new Proxy({},{get:(_,n)=>(...a)=>calls.push([n,...a]),set:(_,n,v)=>{calls.push([n,v]);return true;}})};
}
test('Pillars require four floor neighbors and exclude bounds, connected walls and invalid geometry',()=>{
 for(const [width,height] of [[17,13],[21,15],[25,19],[3,3]]){
  const tiles=Array(width*height).fill(0);tiles[width+1]=1;tiles[0]=1;
  assert.deepEqual(pillarCells(Object.freeze([...tiles]),{width,height}),[{x:1,y:1}]);
  tiles[width+2]=1;assert.deepEqual(pillarCells(tiles,{width,height}),[]);
 }
 assert.deepEqual(pillarCells(null),[]);
 assert.deepEqual(pillarCells([1],{width:2,height:2}),[]);
 assert.deepEqual(pillarCells([0,1,0],{width:3,height:1}),[]);
});
test('365 actual daily maps identify both generated pillars without modifying the map',()=>{
 for(let i=0;i<365;i++){
  const day=new Date(Date.UTC(2026,0,1+i)).toISOString().slice(0,10),d=generatePillaredTwinDungeon(day);
  const before=JSON.stringify(d);Object.freeze(d.tiles);
  assert.deepEqual(pillarCells(d.tiles,d),d.pillars);
  assert.equal(JSON.stringify(d),before);
 }
});
test('Three distinct pillar motifs stay inside the cell and balance Canvas state',()=>{
 const traces=[];
 for(const theme of ENVIRONMENTS){
  const {ctx,calls}=record();drawPillar(ctx,theme);traces.push(JSON.stringify(calls));
  assert.equal(calls.filter(c=>c[0]==='save').length,calls.filter(c=>c[0]==='restore').length);
  for(const [op,x,y,w,h] of calls){
   if(op==='fillRect')assert.ok(x>=0&&y>=0&&x+w<=40&&y+h<=40);
   if(op==='moveTo'||op==='lineTo')assert.ok(x>=0&&y>=0&&x<=40&&y<=40);
  }
 }
 assert.equal(new Set(traces).size,3);
});
test('Rendering a pillar omits wall lights, banners and corner decorations',()=>{
 const tiles=[0,0,0,0,1,0,0,0,0],layout={width:3,height:3};
 for(const theme of ENVIRONMENTS){
  const {ctx,calls}=record();drawDungeon(ctx,tiles,theme,40,layout);
  const start=calls.findIndex(c=>c[0]==='translate'&&c[1]===40&&c[2]===40);
  const end=calls.findIndex((c,i)=>i>start&&c[0]==='translate');
  const cell=calls.slice(start,end);
  const p=record();drawPillar(p.ctx,theme);
  // After translate, scale, tile color and tile fill, the exact pillar drawing
  // is followed only by the cell restore: no light/banner can be appended.
  assert.deepEqual(cell.slice(4,-2),p.calls);
 }
});
test('Saved maps, gameplay and background caching remain unchanged for rules1–6',()=>{
 for(let rulesVersion=1;rulesVersion<=6;rulesVersion++){
  const s=createGame({dayId:'2026-12-06',rulesVersion}),before=structuredClone(s),layout=expeditionSize(s);
  let renders=0;const r=record();
  const bg=createDungeonBackground({createCanvas:()=>({getContext:()=>r.ctx}),render(...args){renders++;drawDungeon(...args);}});
  bg.prepare(s,layout);
  for(let i=0;i<20;i++){bg.prepare({...s,turn:i},layout);bg.paint(r.ctx);}
  assert.equal(renders,1);assert.deepEqual(s,before);
  assert.deepEqual(importSave(exportSave(s).text),s);
  step(s,1,0);step(before,1,0);assert.deepEqual(s,before);
 }
});
