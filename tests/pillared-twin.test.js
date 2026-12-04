import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {generatePillaredTwinDungeon as generate} from '../src/pillared-twin-dungeon.js';
import {generateTwinHallDungeon as base} from '../src/twin-hall-dungeon.js';
const key=p=>p.y*25+p.x;
function reachable(d,blocked=new Set()){
 const seen=new Set(),queue=[152];
 for(let n=0;n<queue.length;n++){
  const i=queue[n];if(seen.has(i)||blocked.has(i)||d.tiles[i]!==0)continue;seen.add(i);
  const x=i%25,y=Math.floor(i/25);
  for(const [a,b]of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]])if(a>=0&&a<25&&b>=0&&b<19)queue.push(b*25+a);
 }return seen;
}
test('365 pillar layouts change only two unoccupied inner cells and retain both independent routes',()=>{
 for(let n=0;n<365;n++){
  const day=new Date(Date.UTC(2026,0,1+n)).toISOString().slice(0,10),d=generate(day),b=base(day);
  assert.equal(d.generatorVersion,'pillared-twin-v1');assert.equal(d.width,25);assert.equal(d.height,19);assert.equal(d.pillars.length,2);
  for(const field of ['rooms','corridors','enemies','chests'])assert.deepEqual(d[field],b[field]);
  const changed=d.tiles.flatMap((t,i)=>t!==b.tiles[i]?[i]:[]);assert.deepEqual(changed,[...d.pillars.map(key)].sort((a,b)=>a-b));
  d.pillars.forEach((p,i)=>{const r=d.rooms[[1,3][i]];assert.ok(p.x>r.x&&p.x<r.x+r.w-1&&p.y>r.y&&p.y<r.y+r.h-1);assert.equal(d.tiles[key(p)],1);
   for(const offset of [-1,1,-25,25])assert.equal(d.tiles[key(p)+offset],0);
   assert.ok(![...d.enemies,...d.chests,...d.corridors.flatMap(c=>c.cells),{x:2,y:6}].some(e=>key(e)===key(p)));
  });
  const seen=reachable(d);assert.equal(seen.size,d.tiles.filter(t=>t===0).length);
  for(const e of [...d.enemies,...d.chests])assert.ok(seen.has(key(e)));
  for(const route of [[0,1],[2,3]])assert.ok(reachable(d,new Set(route.flatMap(i=>d.corridors[i].cells.map(key)))).has(key(d.chests[0])));
  for(let y=0;y<19;y++)for(let x=0;x<25;x++)if(!x||!y||x===24||y===18)assert.equal(d.tiles[y*25+x],1);
 }
});
test('Pillar generation is date validated, isolated and snapshot stable without random or clock input',()=>{
 const days=['2026-12-04','2026-12-05','2028-02-29'],results=days.map(generate);
 for(const day of [...days].reverse())assert.deepEqual(generate(day),results[days.indexOf(day)]);
 const mutated=generate(days[0]);mutated.tiles.fill(1);mutated.pillars[0].x=99;mutated.rooms[0].x=99;mutated.chests.length=0;mutated.corridors[0].cells.length=0;assert.deepEqual(generate(days[0]),results[0]);
 for(const day of [null,undefined,'','2026-02-29','2026-13-01','2026-1-01'])assert.throws(()=>generate(day),RangeError);
 assert.deepEqual(results.map(d=>createHash('sha256').update(JSON.stringify(d)).digest('hex')),JSON.parse(readFileSync(new URL('./fixtures/pillared-twin-hashes.json',import.meta.url))));
 const random=Math.random;try{Math.random=()=>{throw Error('Unexpected randomness');};assert.deepEqual(generate(days[0]),results[0]);}finally{Math.random=random;}
});
