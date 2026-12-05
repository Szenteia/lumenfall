// Development-only native Canvas preview, not a browser or playable expedition.
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {generateTwinHallDungeon} from '../src/twin-hall-dungeon.js';
import {drawDungeon,ENVIRONMENTS} from '../src/environment.js';
import {drawGuard} from '../src/guard.js';
import {drawAdventurer} from '../src/character.js';
import {drawChest} from '../src/chest.js';
import {drawRuneGate} from '../src/rune-gate.js';
const {createCanvas}=await import(process.env.CANVAS_MODULE||'@napi-rs/canvas');
const out=resolve(process.argv[2]||'/tmp/lumenfall-twin-preview');await mkdir(out,{recursive:true});
const sheet=createCanvas(1050,798),sheetCtx=sheet.getContext('2d');
for(const [row,day]of ['2026-11-30','2026-12-01','2028-02-29'].entries()){
 const d=generateTwinHallDungeon(day);
 for(const [col,theme]of ENVIRONMENTS.entries()){
  const canvas=createCanvas(1000,760),ctx=canvas.getContext('2d');
  drawDungeon(ctx,d.tiles,theme,40,d);drawRuneGate(ctx,theme);
  for(const c of d.chests)drawChest(ctx,c,theme);for(const e of d.enemies)drawGuard(ctx,e,null,40,0,theme);
  drawAdventurer(ctx,{x:2,y:6});
  const name=day+'-'+theme.id;await writeFile(resolve(out,name+'.png'),canvas.toBuffer('image/png'));
  const mobile=createCanvas(350,266);mobile.getContext('2d').drawImage(canvas,0,0,350,266);
  await writeFile(resolve(out,name+'-mobile.png'),mobile.toBuffer('image/png'));sheetCtx.drawImage(mobile,col*350,row*266);
 }
}
await writeFile(resolve(out,'contact.png'),sheet.toBuffer('image/png'));console.log(out);
