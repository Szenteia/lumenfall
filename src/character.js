import {drawSwordTrail} from './sword-trail.js';

import {drawAdventurerHead} from './adventurer-head.js';

// Cosmetic offsets driven by the existing 220 ms swing, never by game state.
export function attackBodyPose(swing) {
  if(!Number.isFinite(swing)||swing<0||swing>1)return {body:0,cape:0};
  const ease=t=>t*t*(3-2*t);
  const body=swing<.25?-ease(swing/.25):swing<.55?-1+4*ease((swing-.25)/.3):3*(1-ease((swing-.55)/.45));
  return {body,cape:-body*.5};
}

// Original Lantern Guild adventurer. All coordinates are local to a 40 px cell.
// No fonts, images, state mutations, or platform-specific glyphs.
export function drawAdventurer(ctx, {x, y, dx = 0, dy = 1, bob = 0, swing = null, stride = 0}, size = 40) {
  const step=swing===null&&Number.isFinite(stride)?Math.max(-1,Math.min(1,stride)):0;
  const hem=step*1.5;
  swing=Number.isFinite(swing)&&swing>=0&&swing<=1?swing:null;
  const attack=attackBodyPose(swing);
  ctx.save();
  ctx.translate((x + .5) * size, (y + .5) * size);
  ctx.scale(size / 40, size / 40);
  const shape = (color, points) => {
    ctx.fillStyle = color; ctx.beginPath();
    points.forEach(([a,b],i) => i ? ctx.lineTo(a,b) : ctx.moveTo(a,b));
    ctx.closePath(); ctx.fill();
  };
  const oval = (color, x, y, rx, ry) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2); ctx.fill();
  };
  oval('#0b111c99',0,14,12,3);
  ctx.translate(dx*attack.body,dy*attack.body-bob);
  // Split cape and boots leave a readable silhouette at small scale.
  shape('#133e54',[[-8,-1],[8,-1],[12,13+hem],[2,11+hem],[0,14],[-12,12-hem]].map(([a,b])=>[a+dx*attack.cape,b+dy*attack.cape]));
  shape('#279eaa',[[-7,0],[0,4],[7,0],[9,10+hem],[2,8+hem],[0,11],[-9,10-hem]].map(([a,b])=>[a+dx*attack.cape,b+dy*attack.cape]));
  ctx.fillStyle='#172336';ctx.fillRect(-6,10+step*2,4,5);ctx.fillRect(3,10-step*2,4,5);
  shape('#e4e9ef',[[-6,0],[6,0],[5,9],[-5,9]]);
  ctx.fillStyle='#395472';ctx.fillRect(-5,7,10,3);
  drawAdventurerHead(ctx, dx, dy, step);
  shape('#f3cf7d',[[-3,1],[0,-1],[3,1],[0,4]]);
  // Compact lantern and sheathed blade stay within this cell when idle.
  // Reuse the finite walking stride; pivot at the lantern's top centre.
  ctx.save();
  if(step!==0){ctx.translate(-10.5,2);ctx.rotate(step*.15);ctx.translate(10.5,-2);}
  ctx.strokeStyle='#e8c16a';ctx.lineWidth=1.5;ctx.strokeRect(-13,2,5,8);
  ctx.fillStyle='#ffe7a1';ctx.fillRect(-12,4,3,4);
  ctx.restore();
  shape('#b8dee6',[[10,-1],[13,-6],[13,8],[11,10]]);
  ctx.fillStyle='#d9ad62';ctx.fillRect(8,7,7,2);
  if (swing !== null) {
    ctx.save();ctx.rotate(Math.atan2(dy,dx));
    const angle=-1.1+swing*2.2;
    ctx.rotate(angle);
    drawSwordTrail(ctx,swing);
    shape('#d5ffff',[[6,-2],[21,-1],[24,0],[21,2],[6,2]]);
    ctx.fillStyle='#e6bc69';ctx.fillRect(6,-4,2,8);
    ctx.restore();
  }
  ctx.restore();
}
