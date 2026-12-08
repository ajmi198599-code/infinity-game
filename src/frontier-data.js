// Renderer-independent frontier definitions; all distances are game metres.
export const SECTORS=Object.freeze([
 {id:'outpost',name:'Research Sector 07',type:'Research base',dir:[0,0,1],color:0xf8c78b},
 {id:'basalt',name:'Obsidian Basin',type:'Volcanic survey',dir:[.14,.095,1],color:0xff946a},
 {id:'ridge',name:'Aurora Ridge',type:'Abandoned relay',dir:[-.18,.13,1],color:0x80e7f3},
 {id:'crater',name:'Echo Crater',type:'Drone ruins',dir:[.22,-.17,1],color:0xc7a4ff},
 {id:'dunes',name:'Glass Dunes',type:'Mineral field',dir:[-.23,-.13,1],color:0xffd49d}
]);
export const WEAPONS=Object.freeze({flight:{name:'PULSE CANNON',damage:35,range:6000,cone:.96,cooldown:.23,heat:12},ground:{name:'ION RIFLE',damage:30,range:125,cone:.89,cooldown:.28,heat:15}});
export function shotDecision({cooldown,heat},weapon){return cooldown<=0&&heat+weapon.heat<=100}
export function hitScore(distance,dot,weapon){return distance>0&&distance<=weapon.range&&dot>=weapon.cone?dot-distance/weapon.range*.035:-Infinity}
export function cool(state,dt){state.cooldown=Math.max(0,state.cooldown-dt);state.heat=Math.max(0,state.heat-28*dt)}
export function applyHit(hp,damage){return Math.max(0,hp-Math.max(0,damage))}
export function migratePosition(p){if(!Array.isArray(p)||p.length!==3||!p.every(Number.isFinite))return null;const n=Math.hypot(...p);return n>0?p.map(x=>x*(n+12000)/n):null}
