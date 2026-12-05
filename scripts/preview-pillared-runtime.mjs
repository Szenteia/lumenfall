// Development-only native Canvas preview, actual runtime map; not a browser test.
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createGame} from '../src/game.js';
import {expeditionSize} from '../src/expedition-size.js';
import {drawDungeon,ENVIRONMENTS} from '../src/environment.js';
import {drawGuard} from '../src/guard.js';
import {drawAdventurer} from '../src/character.js';
import {drawChest} from '../src/chest.js';
import {drawRuneGate} from '../src/rune-gate.js';
const {createCanvas}=await import(process.env.CANVAS_MODULE||'@napi-rs/canvas');
const out=resolve(process.argv[2]||'/tmp/lumenfall-pillared-runtime');await mkdir(out,{recursive:true});
const sheet=createCanvas(1080,822),sheetCtx=sheet.getContext('2d');
for(const [row,day]of ['2026-12-04','2026-12-05','2028-02-29'].entries()){
 const state=createGame({dayId:day}),d={...state,...expeditionSize(state)};
 for(const [col,theme]of ENVIRONMENTS.entries()){
  const canvas=createCanvas(1000,760),ctx=canvas.getContext('2d');
  drawDungeon(ctx,d.tiles,theme,40,d);drawRuneGate(ctx,theme);
  for(const c of d.chests)drawChest(ctx,c,theme);for(const e of d.enemies)drawGuard(ctx,e,null,40,0,theme);
  drawAdventurer(ctx,{x:2,y:6});
  const name=day+'-'+theme.id;await writeFile(resolve(out,name+'.png'),canvas.toBuffer('image/png'));
  const mobile=createCanvas(360,274);mobile.getContext('2d').drawImage(canvas,0,0,360,274);
  await writeFile(resolve(out,name+'-mobile.png'),mobile.toBuffer('image/png'));sheetCtx.drawImage(mobile,col*360,row*274);
 }
}
await writeFile(resolve(out,'contact.png'),sheet.toBuffer('image/png'));console.log(out);
