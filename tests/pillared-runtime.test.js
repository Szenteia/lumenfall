import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame,step,nextRun,extract} from '../src/game.js';
import {generatePillaredTwinDungeon} from '../src/pillared-twin-dungeon.js';
import {expeditionSize} from '../src/expedition-size.js';
import {restoreGame} from '../src/save.js';
import {exportSave,importSave} from '../src/transfer.js';
import {previewDirections} from '../src/movement.js';

test('365 default rules6 runs match frozen twin generator and save/export without metadata',()=>{
 for(let i=0;i<365;i++){
  const dayId=new Date(Date.UTC(2026,0,1+i)).toISOString().slice(0,10),s=createGame({dayId}),g=generatePillaredTwinDungeon(dayId);
  assert.equal(s.rulesVersion,6);assert.deepEqual(expeditionSize(s),{width:25,height:19});
  for(const key of ['tiles','enemies','chests'])assert.deepEqual(s[key],g[key]);
  for(const key of ['rooms','corridors','generatorVersion','width','height','pillars'])assert.equal(key in s,false);
  assert.deepEqual(importSave(exportSave(s).text),s);
 }
});
test('Played rules1–5 saves preserve exact state; only nextRun adopts rules6',()=>{
 for(const rulesVersion of [1,2,3,4,5]){
  const s=createGame({dayId:'2026-12-01',rulesVersion});s.bank=91;step(s,1,0);
  const saved=JSON.stringify(s),restored=restoreGame(saved);
  assert.equal(JSON.stringify(restored),saved);assert.deepEqual(importSave(exportSave(s).text),s);
  const n=nextRun(restored,{dayId:'2026-12-02'});assert.equal(n.rulesVersion,6);assert.equal(n.bank,91);
  assert.equal(JSON.stringify(restored),saved);
 }
});
function path(s,target,blocked){
 const start=s.y*25+s.x,end=target.y*25+target.x,q=[start],prev=new Map([[start,null]]);
 for(const at of q){if(at===end)break;for(const next of [at-25,at+25,at-1,at+1])if(s.tiles[next]===0&&!blocked.has(next)&&!prev.has(next)){prev.set(next,at);q.push(next);}}
 assert.ok(prev.has(end));const route=[];for(let at=end;prev.get(at)!==null;at=prev.get(at))route.unshift(at);return route;
}
test('Both actual twin routes collect eastern loot and extract; played save resumes exactly',()=>{
 for(const excluded of [[0,1],[2,3]]){
  const s=createGame({dayId:'2026-12-01',rulesVersion:6}),g=generatePillaredTwinDungeon(s.dayId),target=s.chests[0];
  // Isolate navigation from combat (combat is checked separately below).
  s.enemies=[];s.bank=12;
  const blocked=new Set(excluded.flatMap(i=>g.corridors[i].cells.map(c=>c.y*25+c.x)));
  const go=target=>{for(const at of path(s,target,blocked))assert.equal(step(s,at%25-s.x,Math.floor(at/25)-s.y),true);};
  go(target);assert.ok(s.x>=20);assert.ok(s.loot>=30);assert.ok(!s.chests.some(c=>c.x===target.x&&c.y===target.y));
  assert.deepEqual(importSave(exportSave(s).text),s);assert.deepEqual(restoreGame(JSON.stringify(s)),s);
  go({x:2,y:6});const bank=s.bank+s.loot;assert.equal(extract(s),true);assert.equal(s.bank,bank);
 }
});
test('Rules6 eastern combat previews agree with actions and malformed saves are rejected',()=>{
 const s=createGame({dayId:'2026-12-01',rulesVersion:6}),g=generatePillaredTwinDungeon(s.dayId),r=g.rooms[2];
 s.x=r.x;s.y=r.y;s.enemies=[{x:r.x+1,y:r.y,hp:8}];s.chests=[];
 for(const d of previewDirections(s)){const copy=structuredClone(s);step(copy,d.dx,d.dy);assert.equal(copy.hp,d.hpAfter);assert.equal(copy.x,d.xAfter);assert.equal(copy.y,d.yAfter);assert.deepEqual(copy.enemies,d.enemiesAfter);}
 step(s,1,0);assert.equal(s.enemies[0].hp,4);assert.equal(s.hp,21);
 const restored=importSave(exportSave(s).text);step(s,1,0);step(restored,1,0);assert.deepEqual(restored,s);
 for(const bad of [{...s,tiles:s.tiles.slice(0,315)},{...s,rulesVersion:999},{...s,x:25},{...s,chests:[{x:2,y:19}]}]){
  assert.equal(restoreGame(JSON.stringify(bad)),null);const envelope=JSON.parse(exportSave(s).text);envelope.state=bad;assert.throws(()=>importSave(JSON.stringify(envelope)));
 }
});

import {rest} from '../src/game.js';
import {gateDistance} from '../src/gate.js';
import {previewWait} from '../src/tactics.js';
import {expeditionLabel} from '../src/daily.js';
import {readFileSync} from 'node:fs';
test('Pillars block actions without a turn; guards and previews respect walls; gate distance follows real floor',()=>{
 const s=createGame({dayId:'2026-12-05'}),p=generatePillaredTwinDungeon(s.dayId).pillars[0];
 // Isolate the obstacle: place one guard opposite the player, with the pillar between them.
 s.x=p.x-1;s.y=p.y;s.enemies=[{x:p.x+1,y:p.y,hp:8}];s.chests=[];s.turn=1;
 const before=structuredClone(s),right=previewDirections(s).find(d=>d.id==='right');
 assert.equal(right.kind,'blocked');assert.equal(right.turns,0);assert.equal(step(s,1,0),false);assert.deepEqual(s,before);
 const wait=previewWait(s);rest(s);assert.deepEqual(s.enemies,before.enemies);assert.equal(s.hp,wait.hpAfter);
 // Four floor neighbors and the inner corner allow a four-step detour around the pillar.
 s.enemies=[];for(const [dx,dy]of [[0,-1],[1,0],[1,0],[0,1]])assert.equal(step(s,dx,dy),true);
 assert.equal(s.x,p.x+1);assert.equal(s.y,p.y);
 const route=path(s,{x:2,y:6},new Set());assert.equal(gateDistance(s),route.length);
 for(const at of route)assert.equal(step(s,at%25-s.x,Math.floor(at/25)-s.y),true);
 assert.equal(gateDistance(s),0);
});
test('Legacy and rules1–6 active/completed/defeated saves survive day rollover and exact export/import',()=>{
 const legacy=restoreGame(readFileSync(new URL('./fixtures/legacy-save.json',import.meta.url),'utf8'));
 for(const original of [legacy,...[1,2,3,4,5,6].map(rulesVersion=>createGame({dayId:'2026-12-05',rulesVersion}))])for(const status of ['active','extracted','defeated']){
  const s=structuredClone(original);s.status=status;s.hp=status==='defeated'?0:24;s.bank=73;
  const restored=restoreGame(JSON.stringify(s));assert.deepEqual(restored,s);assert.deepEqual(importSave(exportSave(s).text),s);
  assert.match(expeditionLabel(restored,new Date('2026-12-06T12:00:00Z')),/Gyakorló/);
  const next=nextRun(restored,{dayId:'2026-12-06'});assert.equal(next.rulesVersion,6);assert.equal(next.bank,73);assert.deepEqual(restored,s);
 }
});
