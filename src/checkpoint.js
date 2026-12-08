import {R,point,surface} from './world.js';
import {SECTORS,migratePosition} from './frontier-data.js';

const finiteVector=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(Number.isFinite);
const bounded=(v,min,max,fallback)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):fallback;
const allowedModes=[['flight'],['flight'],['landed'],['ground'],['ground'],['landed','flight'],['flight','ground','landed']];
function quaternion(v){
  if(!finiteVector(v,4))return [0,0,0,1];
  const n=Math.hypot(...v);
  return Number.isFinite(n)&&n>1e-8?v.map(x=>x/n):[0,0,0,1];
}
function position(v,legacy){
  if(!finiteVector(v,3))return null;
  const p=legacy?migratePosition(v):v.slice();
  if(!p)return null;
  const n=Math.hypot(...p);
  return Number.isFinite(n)&&n>R-2000&&n<1e10?p:null;
}
export function validateCheckpoint(raw){
  if(!raw||![1,2].includes(raw.v)||!Number.isInteger(raw.stage)||raw.stage<0||raw.stage>6)return null;
  if(!allowedModes[raw.stage].includes(raw.mode))return null;
  const legacy=raw.v===1,pos=position(raw.pos,legacy);
  if(!pos||surface(...pos)<-5)return null;
  const avatar=position(raw.avatar,legacy);
  if(raw.mode==='ground'&&(!avatar||Math.abs(surface(...avatar))>5))return null;
  const sector=raw.stage===6&&SECTORS.some(s=>s.id===raw.sector)?raw.sector:'outpost';
  const combat=raw.combat&&typeof raw.combat==='object'?raw.combat:{};
  const defeated=Array.isArray(combat.defeated)?[...new Set(combat.defeated.filter(x=>typeof x==='string'&&/^(orbital:[0-4]|core:[0-3]|(?:basalt|ridge|crater|dunes):[0-2])$/.test(x)))]:[];
  const kills=defeated.length,credits=defeated.reduce((sum,id)=>sum+(id.startsWith('orbital:')?120:60),0);
  return {v:2,stage:raw.stage,mode:raw.mode,pos,avatar:avatar||point(0,0,1),q:quaternion(raw.q),aq:quaternion(raw.aq),hull:bounded(raw.hull,0,100,100),energy:bounded(raw.energy,0,100,100),sector,combat:{defeated,kills,credits}};
}
