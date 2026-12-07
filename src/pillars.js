import {dungeonGrid} from './dungeon-grid.js';

// Derive cosmetics from the saved map, never regenerate it from the day.
export function isPillar(grid,tiles,x,y){
 return x>0&&y>0&&x<grid.width-1&&y<grid.height-1
  &&tiles[y*grid.width+x]===1
  &&[[1,0],[-1,0],[0,1],[0,-1]].every(([dx,dy])=>grid.floorIndex(x+dx,y+dy)>=0);
}
export function pillarCells(tiles,layout){
 const grid=dungeonGrid(tiles,layout);
 if(!grid)return [];
 const result=[];
 for(let y=1;y<grid.height-1;y++)for(let x=1;x<grid.width-1;x++)
  if(isPillar(grid,tiles,x,y))result.push({x,y});
 return result;
}

// Local 40×40 geometry; all shapes stay within the blocking cell.
export function drawPillar(ctx,theme){
 const rect=(color,x,y,w,h)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
 const poly=(color,points)=>{
  ctx.fillStyle=color;ctx.beginPath();
  points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
  ctx.closePath();ctx.fill();
 };
 ctx.save();
 rect(theme.edge,2,2,36,36);
 rect(theme.wall,4,28,32,7);rect(theme.cap,4,28,32,3);
 rect(theme.wall,9,10,22,18);rect(theme.cap,9,10,4,18);
 rect(theme.detail,27,10,4,18);
 if(theme.id==='crystal'){
  poly(theme.cap,[[4,8],[10,3],[30,3],[36,8],[30,12],[10,12]]);
  poly('#75bfc8',[[16,20],[20,13],[25,20],[20,27]]);
  poly('#d0eef0',[[20,14],[20,24],[17,20]]);
 }else{
  rect(theme.wall,4,4,32,8);rect(theme.cap,4,4,32,4);
  if(theme.id==='amber'){
   rect(theme.vein,6,9,28,2);rect(theme.vein,14,14,2,12);rect(theme.vein,24,14,2,12);
   poly('#d9ab64',[[17,19],[20,16],[23,19],[20,22]]);
  }else{
   poly(theme.edge,[[20,4],[23,4],[20,8],[23,11],[21,12],[18,8]]);
   poly(theme.edge,[[18,15],[20,15],[18,21],[22,25],[20,27],[16,22]]);
   rect(theme.vein,6,31,9,2);
  }
 }
 rect(theme.edge,4,35,32,2);
 ctx.restore();
}
