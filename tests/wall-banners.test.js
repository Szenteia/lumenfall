import test from 'node:test';
import assert from 'node:assert/strict';
import {wallBanners,drawWallBanner} from '../src/wall-banners.js';
import {wallLights} from '../src/wall-lights.js';
import {createGame} from '../src/game.js';
import {expeditionSize} from '../src/expedition-size.js';
import {drawDungeon,ENVIRONMENTS,createDungeonBackground,environmentFor} from '../src/environment.js';
import {exportSave,importSave} from '../src/transfer.js';
const record=()=>{const calls=[];return {calls,ctx:new Proxy({},{get:(_,k)=>(...a)=>calls.push([k,...a]),set:(_,k,v)=>{calls.push([k,v]);return true;}})};};
test('Banners are deterministic sparse wall landmarks, excluding lights across all rules and dates',()=>{
 for(const rulesVersion of [1,2,3,4,5,6])for(let day=1;day<=28;day++){
  const s=createGame({dayId:`2026-12-${String(day).padStart(2,'0')}`,rulesVersion}),size=expeditionSize(s),before=JSON.stringify(s),lights=wallLights(s.tiles,size),b=wallBanners(Object.freeze(s.tiles),size);
  assert.ok(b.length>0&&b.length<=4);assert.deepEqual(wallBanners(s.tiles,size),b);
  for(const p of b){assert.equal(s.tiles[p.y*size.width+p.x],1);assert.ok(!lights.some(l=>l.x===p.x&&l.y===p.y));
   assert.ok([[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>p.x+dx>=0&&p.x+dx<size.width&&p.y+dy>=0&&p.y+dy<size.height&&s.tiles[(p.y+dy)*size.width+p.x+dx]===0));
   for(const q of b)if(q!==p)assert.ok(Math.abs(q.x-p.x)+Math.abs(q.y-p.y)>=4);
  }
  assert.deepEqual(wallLights(s.tiles,size),lights);assert.equal(JSON.stringify(s),before);assert.deepEqual(importSave(exportSave(s).text),s);
 }
 for(const [tiles,size]of [[[],null],[[1],{width:1,height:1}],[[0],{width:1,height:1}],[[0,2],{width:2,height:1}],[[0,1],{width:3,height:1}]])assert.deepEqual(wallBanners(tiles,size),[]);
});
test('Three distinct banner silhouettes stay within 6..34 local bounds and restore drawing state',()=>{
 const shapes=[];
 for(const theme of ENVIRONMENTS){const {ctx,calls}=record();drawWallBanner(ctx,theme.id);shapes.push(JSON.stringify(calls.filter(c=>['moveTo','lineTo'].includes(c[0]))));
  assert.equal(calls[0][0],'save');assert.equal(calls.at(-1)[0],'restore');
  for(const size of [20,40,80])for(const [kind,x,y,w,h]of calls)if(['moveTo','lineTo','fillRect'].includes(kind)){
   const scale=size/40;assert.ok(x*scale>=6*scale&&y*scale>=6*scale&&x*scale<=34*scale&&y*scale<=34*scale);
   if(kind==='fillRect')assert.ok((x+w)*scale<=34*scale&&(y+h)*scale<=34*scale);
  }
 }
 assert.equal(new Set(shapes).size,3);const {ctx,calls}=record();drawWallBanner(ctx,'unknown');assert.deepEqual(calls,[]);
});
test('Actual background renders every banner at each scale and caches across actions',()=>{
 const s=createGame({dayId:'2026-12-02'}),layout=expeditionSize(s),count=wallBanners(s.tiles,layout).length;
 const mounts=calls=>calls.filter(c=>c[0]==='fillRect'&&c.slice(1).join(',')==='7,7,26,3').length;
 for(const theme of ENVIRONMENTS)for(const size of [20,40,80]){const {ctx,calls}=record();drawDungeon(ctx,s.tiles,theme,size,layout);assert.equal(mounts(calls),count);assert.ok(calls.some(c=>c[0]==='scale'&&c[1]===size/40));}
 const {ctx,calls}=record(),cache=createDungeonBackground({createCanvas:()=>({getContext:()=>ctx})});cache.prepare(s,layout);assert.equal(mounts(calls),count);const before=calls.length;
 cache.prepare({...s,turn:8,hp:10},layout);cache.paint({drawImage(){}});assert.equal(calls.length,before);
 const day=Array.from({length:28},(_,i)=>`2026-12-${String(i+1).padStart(2,'0')}`).find(d=>environmentFor(d).id!==environmentFor(s.dayId).id);
 cache.prepare({...s,dayId:day},layout);assert.ok(calls.length>before);const next=calls.length;
 const other=createGame({dayId:'2026-12-03'});cache.prepare(other,layout);assert.ok(calls.length>next);
});
