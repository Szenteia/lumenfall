import {generateTwinHallDungeon} from './twin-hall-dungeon.js';

// Prototype only: rooms are bounding rectangles and may contain pillar walls.
export const PILLARED_TWIN_GENERATOR_VERSION='pillared-twin-v1';
export function generatePillaredTwinDungeon(dayId){
  // The base generator returns a fresh, isolated object and validates dayId.
  const dungeon=generateTwinHallDungeon(dayId),{width,rooms,tiles}=dungeon;
  const occupied=new Set([...dungeon.enemies,...dungeon.chests].map(p=>p.y*width+p.x));
  let hash=2166136261;
  for(const c of `${PILLARED_TWIN_GENERATOR_VERSION}:${dayId}`)hash=Math.imul(hash^c.charCodeAt(0),16777619)>>>0;
  const pillars=[];
  for(const roomIndex of [1,3]){
    const r=rooms[roomIndex],candidates=[];
    for(let y=r.y+1;y<r.y+r.h-1;y++)for(let x=r.x+1;x<r.x+r.w-1;x++){
      if(!occupied.has(y*width+x))candidates.push({x,y});
    }
    // Each room has at least six interior cells, with at most five entities
    // outside the guaranteed eastern chest. Thus a candidate always exists.
    if(!candidates.length)throw new Error('No free pillar cell');
    const p=candidates[((hash^roomIndex)>>>0)%candidates.length];
    pillars.push(p);tiles[p.y*width+p.x]=1;
  }
  return {...dungeon,generatorVersion:PILLARED_TWIN_GENERATOR_VERSION,pillars};
}
