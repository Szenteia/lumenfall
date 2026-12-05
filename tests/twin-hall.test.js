import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {generateTwinHallDungeon as generate} from '../src/twin-hall-dungeon.js';
const inside=(r,p)=>p.x>=r.x&&p.x<r.x+r.w&&p.y>=r.y&&p.y<r.y+r.h;
const key=p=>p.y*25+p.x;
function reachable(d,blocked=new Set()){
 const seen=new Set(),queue=[152];
 for(let n=0;n<queue.length;n++){const i=queue[n];if(seen.has(i)||blocked.has(i)||d.tiles[i]!==0)continue;seen.add(i);
 const x=i%25,y=Math.floor(i/25);for(const [a,b]of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]])if(a>=0&&a<25&&b>=0&&b<19)queue.push(b*25+a);
 }return seen;
}
test('365 daily twin halls have separated rooms, a closed boundary, valid loot and two independently traversable routes',()=>{
 const distinct=new Set();
 for(let n=0;n<365;n++){
  const day=new Date(Date.UTC(2026,0,1+n)).toISOString().slice(0,10),d=generate(day);distinct.add(JSON.stringify(d.tiles));
  assert.equal(d.width,25);assert.equal(d.height,19);assert.equal(d.tiles.length,475);assert.equal(d.generatorVersion,'twin-hall-v1');assert.equal(d.rooms.length,4);
  const seen=reachable(d);assert.equal(seen.size,d.tiles.filter(t=>t===0).length);assert.ok(inside(d.rooms[0],{x:2,y:6}));
  for(let y=0;y<19;y++)for(let x=0;x<25;x++)if(x===0||x===24||y===0||y===18)assert.equal(d.tiles[y*25+x],1);
  const roomCells=new Set();for(const r of d.rooms){assert.ok(r.w>=4&&r.h>=4);for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){const i=y*25+x;assert.ok(!roomCells.has(i));roomCells.add(i);assert.ok(seen.has(i));}}
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const a=d.rooms[i],b=d.rooms[j];assert.ok(a.x+a.w<b.x||b.x+b.w<a.x||a.y+a.h<b.y||b.y+b.h<a.y);}
  assert.deepEqual(d.corridors.map(c=>[c.from,c.to]),[[0,1],[1,2],[2,3],[3,0]]);
  const all=new Set();for(const c of d.corridors){assert.ok(c.cells.length>0);for(const p of c.cells){assert.ok(seen.has(key(p)));assert.ok(!roomCells.has(key(p)));assert.ok(!all.has(key(p)));all.add(key(p));}}
  assert.equal(all.size+roomCells.size,seen.size);
  for(const indexes of [[0,1],[2,3]]){const blocked=new Set(indexes.flatMap(i=>d.corridors[i].cells.map(key))),remaining=reachable(d,blocked);assert.ok(remaining.has(key(d.chests[0])));}
  const blockedBoth=new Set(d.corridors.flatMap(c=>c.cells.map(key)));assert.ok(!reachable(d,blockedBoth).has(key(d.chests[0])));
  assert.equal(d.enemies.length,3);assert.deepEqual(d.enemies.map(e=>e.hp),[6,8,10]);assert.equal(d.chests.length,3);assert.ok(inside(d.rooms[2],d.chests[0]));
  const entities=[...d.enemies,...d.chests];assert.equal(new Set(entities.map(key)).size,6);for(const p of entities){assert.ok(seen.has(key(p)));assert.ok(Math.abs(p.x-2)+Math.abs(p.y-6)>=4);}
 }assert.ok(distinct.size>350);
});
test('Generator is repeatable, isolated, date-validated and snapshot stable',()=>{
 const days=['2026-11-30','2026-12-01','2028-02-29'];const results=days.map(generate);
 for(const day of [...days].reverse())assert.deepEqual(generate(day),results[days.indexOf(day)]);
 const changed=generate(days[0]);changed.tiles.fill(0);changed.rooms[0].x=99;changed.enemies[0].hp=99;changed.corridors[0].cells.length=0;assert.deepEqual(generate(days[0]),results[0]);
 for(const day of [null,undefined,'','2026-02-29','2026-13-01','2026-1-01'])assert.throws(()=>generate(day),RangeError);
 const hashes=results.map(d=>createHash('sha256').update(JSON.stringify(d)).digest('hex'));
 assert.deepEqual(hashes,JSON.parse(readFileSync(new URL('./fixtures/twin-hall-hashes.json',import.meta.url))));
});
