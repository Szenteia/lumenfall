import {dungeonGrid} from './dungeon-grid.js';
import {wallLights} from './wall-lights.js';

// Cosmetic, geometry-only placement. Never consumes gameplay randomness.
export function wallBanners(tiles,layout){
 const grid=dungeonGrid(tiles,layout);
 if(!grid||tiles.some(t=>t!==0&&t!==1))return [];
 const lights=new Set(wallLights(tiles,layout).map(p=>p.y*grid.width+p.x)),candidates=[];
 for(let y=0;y<grid.height;y++)for(let x=0;x<grid.width;x++){
  if(tiles[y*grid.width+x]!==1||lights.has(y*grid.width+x))continue;
  if(![[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>grid.floorIndex(x+dx,y+dy)>=0))continue;
  candidates.push({x,y,rank:(Math.imul(x+1,83492791)^Math.imul(y+1,2971215073))>>>0});
 }
 candidates.sort((a,b)=>a.rank-b.rank||a.y-b.y||a.x-b.x);
 const selected=[];
 for(const {x,y} of candidates){
  if(selected.every(p=>Math.abs(p.x-x)+Math.abs(p.y-y)>=4))selected.push({x,y});
  if(selected.length===4)break;
 }
 return selected;
}

// Local 40px wall coordinates; unknown environments deliberately draw nothing.
export function drawWallBanner(ctx,id){
 if(!['mist','amber','crystal'].includes(id))return;
 const poly=(points,color)=>{ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();};
 ctx.save();
 ctx.fillStyle='#151c29';ctx.fillRect(7,7,26,3);
 if(id==='mist'){
  poly([[10,10],[30,10],[29,31],[25,28],[22,33],[18,29],[11,32]],'#152e36');
  poly([[12,10],[28,10],[27,29],[24,26],[21,30],[18,27],[13,29]],'#477e80');
  ctx.fillStyle='#b8d9cc';ctx.fillRect(18,13,4,2);ctx.fillRect(16,17,8,9);
  ctx.fillStyle='#254a54';ctx.fillRect(18,19,4,5);
 }else if(id==='amber'){
  poly([[10,10],[30,10],[30,27],[25,27],[25,31],[15,31],[15,27],[10,27]],'#382a27');
  poly([[12,10],[28,10],[28,25],[23,25],[23,29],[17,29],[17,25],[12,25]],'#967141');
  poly([[15,24],[15,21],[18,21],[18,18],[21,18],[21,15],[25,15],[25,18],[23,18],[23,21],[20,21],[20,24]],'#edcd84');
 }else{
  poly([[11,10],[29,10],[29,32],[20,26],[11,32]],'#282039');
  poly([[13,10],[27,10],[27,28],[20,23],[13,28]],'#705785');
  poly([[19,13],[15,19],[18,24],[19,20]],'#c5c4e1');
  poly([[21,13],[25,19],[22,24],[21,20]],'#94d1d8');
 }
 ctx.fillStyle='#a69a79';ctx.fillRect(7,6,3,3);ctx.fillRect(30,6,3,3);
 ctx.restore();
}
