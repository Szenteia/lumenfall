// Development-only native Canvas contact sheet; not a browser test.
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {drawAdventurer} from '../src/character.js';
const {createCanvas}=await import(process.env.CANVAS_MODULE||'@napi-rs/canvas');
const out=resolve(process.argv[2]||'/tmp/lumenfall-hair');await mkdir(out,{recursive:true});
const canvas=createCanvas(1000,640),ctx=canvas.getContext('2d');ctx.fillStyle='#182331';ctx.fillRect(0,0,1000,640);
for(const [row,[dx,dy]]of [[0,1],[0,-1],[-1,0],[1,0]].entries())for(const [col,stride]of [0,1,0,-1,0].entries()){
 ctx.save();ctx.translate(col*200+60,row*160+40);drawAdventurer(ctx,{x:0,y:0,dx,dy,stride},80);ctx.restore();
 ctx.fillStyle='#ffffff';ctx.font='14px sans-serif';ctx.fillText(`${dx},${dy} / stride ${stride}`,col*200+35,row*160+140);
}
await writeFile(resolve(out,'hair-phases.png'),canvas.toBuffer('image/png'));
