import test from 'node:test';
import assert from 'node:assert/strict';
import {drawAdventurer} from '../src/character.js';
import {motionPose,createCharacterMotion} from '../src/character-motion.js';
import {createGame} from '../src/game.js';
import {exportSave,importSave} from '../src/transfer.js';
// Track real affine transforms, including stroke extent, without a browser dependency.
function render(pose,size=40){
 let m=[1,0,0,1,0,0],stack=[],style={},rects=[],rotations=[];
 const point=(x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];
 const ctx=new Proxy({save(){stack.push({m:[...m],style:{...style}});},restore(){({m,style}=stack.pop());},translate(x,y){[m[4],m[5]]=point(x,y);},scale(x,y){m[0]*=x;m[1]*=x;m[2]*=y;m[3]*=y;},rotate(a){rotations.push(a);const [a0,b,c,d]=m,co=Math.cos(a),si=Math.sin(a);m[0]=a0*co+c*si;m[1]=b*co+d*si;m[2]=c*co-a0*si;m[3]=d*co-b*si;},strokeRect(x,y,w,h){const r=style.lineWidth/2;rects.push({kind:'frame',pivot:point(-10.5,2),points:[[x-r,y-r],[x+w+r,y-r],[x+w+r,y+h+r],[x-r,y+h+r]].map(p=>point(...p))});},fillRect(x,y,w,h){if(style.fillStyle==='#ffe7a1')rects.push({kind:'light',points:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]].map(p=>point(...p))});}},{get:(o,k)=>o[k]||(()=>{}),set:(_,k,v)=>{style[k]=v;return true;}});
 drawAdventurer(ctx,Object.freeze(pose),size);assert.equal(stack.length,0);assert.deepEqual(m,[1,0,0,1,0,0]);return {rects,rotations};
}
const base={x:0,y:0,dx:1,dy:0};
test('Lantern swings both parts around its fixed suspension, with safe inputs and exact idle shape',()=>{
 const idle=render(base);assert.deepEqual(idle.rects[1].points,[[8,24],[11,24],[11,28],[8,28]]);
 for(const stride of [-1,1]){const r=render({...base,stride});assert.deepEqual(r.rotations,[stride*.15]);r.rects[0].pivot.forEach((v,k)=>assert.ok(Math.abs(v-[9.5,22][k])<1e-10));assert.notDeepEqual(r.rects,idle.rects);
  for(let j=0;j<2;j++)for(let i=0;i<4;i++){const [x,y]=idle.rects[j].points[i],a=stride*.15;const expected=[9.5+(x-9.5)*Math.cos(a)-(y-22)*Math.sin(a),22+(x-9.5)*Math.sin(a)+(y-22)*Math.cos(a)];r.rects[j].points[i].forEach((v,k)=>assert.ok(Math.abs(v-expected[k])<1e-10));}
 }
 for(const stride of [undefined,NaN,Infinity,-Infinity,0])assert.deepEqual(render({...base,stride}),idle);
 for(const stride of [-99,99])assert.deepEqual(render({...base,stride}),render({...base,stride:Math.sign(stride)}));
 for(const stride of [-1,1])assert.deepEqual(render({...base,stride,swing:.5}).rects,render({...base,stride:0,swing:.5}).rects);
});
test('Actual walking phases keep the lantern in its cell at all scales and directions; non-walking actions stay still',()=>{
 for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]])for(const size of [20,40,80])for(const elapsed of [0,45,90,135,180]){
  const action={kind:'move',from:{x:2,y:6},to:{x:2+dx,y:6+dy},dx,dy},p=motionPose(action,elapsed),r=render(p,size);
  for(const rect of r.rects)for(const [x,y]of rect.points){assert.ok(x>=p.x*size&&x<=(p.x+1)*size);assert.ok(y>=p.y*size&&y<=(p.y+1)*size);}
  if(elapsed===0||elapsed===180)assert.deepEqual(r.rotations,[]);
 }
 for(const kind of ['guards','move']){const p=motionPose({kind,from:{x:0,y:0},to:{x:0,y:0},dx:1,dy:0},45);assert.deepEqual(render(p).rotations,[]);}
});
test('Motion cancellation and reduced motion restore the lantern and leave no idle frames or saved animation data',()=>{
 let now=0,reduced=false,id=0,last;const queue=new Map();
 const motion=createCharacterMotion({render:p=>last=render(p||base),now:()=>now,reducedMotion:()=>reduced,requestFrame:f=>{queue.set(++id,f);return id;},cancelFrame:id=>queue.delete(id)});
 const action={kind:'move',from:{x:0,y:0},to:{x:1,y:0},dx:1,dy:0};
 const tick=t=>{now=t;const fs=[...queue.values()];queue.clear();fs.forEach(f=>f());};
 motion.begin(action);tick(45);assert.deepEqual(last.rotations,[.15]);const stale=[...queue.values()][0];motion.cancel();assert.deepEqual(last,render(base));assert.equal(queue.size,0);stale();assert.deepEqual(last,render(base));
 motion.begin(action);tick(90);reduced=true;tick(100);assert.deepEqual(last,render(base));assert.equal(queue.size,0);motion.begin(action);assert.equal(queue.size,0);
 for(const rulesVersion of [1,2,3,4,5,6]){const s=createGame({rulesVersion,dayId:'2026-12-03'}),before=JSON.stringify(s);render({...s,stride:1});assert.equal(JSON.stringify(s),before);assert.deepEqual(importSave(exportSave(s).text),s);}
});
