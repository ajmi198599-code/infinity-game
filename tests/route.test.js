import test from 'node:test';import assert from 'node:assert/strict';
import {planSurfaceRoute,surfaceApproach} from '../src/simulation/navigation.js';
import {clipSegment} from '../src/simulation/collision.js';
import {point} from '../src/world.js';
test('planner detours around obstacle and respects physical clearance',()=>{
 const start=[0,0,24000],end=[35,0,24000],obstacles=[{center:[12,0,24000],radius:4}];const route=planSurfaceRoute(start,end,obstacles);assert.ok(route.length>1);
 let p=start;for(const next of route){assert.deepEqual(clipSegment(p,next,obstacles,.35),next);p=next}assert.deepEqual(p,end);
});
test('actual data core route clears research station on outbound and return legs',()=>{
 const site=point(0,0,1),start=point(10/site[2],0,1,.15),target=point(.0051,-.0028,1,.15);
 const obstacles=[-1,1].map(s=>({center:[s*21,-5,site[2]+1.9],radius:4.25}));
 for(const [from,to] of [[start,target],[target,site]]){const route=planSurfaceRoute(from,to,obstacles);assert.ok(route?.length);let p=from;for(const w of route){const next=point(...w,.15);const clipped=clipSegment(p,next,obstacles,.35);assert.ok(Math.hypot(...next.map((x,i)=>x-clipped[i]))<.001);p=next}}
});
test('clear route needs no detour and a start inside margin can escape',()=>{
 assert.deepEqual(planSurfaceRoute([0,0,24000],[20,0,24000],[]),[[20,0,24000]]);
 const route=planSurfaceRoute([0,0,24000],[20,0,24000],[{center:[-4.4,0,24000],radius:4}]);assert.ok(route?.length)
});
