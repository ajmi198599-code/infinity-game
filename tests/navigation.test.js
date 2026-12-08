import test from 'node:test';
import assert from 'node:assert/strict';
import {surfaceApproach} from '../src/simulation/navigation.js';
test('EVA assist projects motion onto local tangent and respects speed limit',()=>{
  const step=surfaceApproach([0,0,24000],[100,40,24020],1/60,10);
  assert.equal(step.arrived,false);assert.ok(Math.abs(step.heading[2])<1e-12);assert.ok(step.heading[0]>0&&step.heading[1]>0);assert.ok(Math.abs(step.distance-10/60)<1e-12);
});
test('EVA assist stops inside interaction range and rejects degenerate direction',()=>{
  assert.equal(surfaceApproach([0,0,24000],[1,1,24001],1/60).arrived,true);
  assert.equal(surfaceApproach([0,0,24000],[0,0,24020],1/60).arrived,true);
});
test('EVA assist never travels further than projected target distance',()=>{
  const step=surfaceApproach([0,0,24000],[.2,0,24004],1,10);
  assert.ok(Math.abs(step.distance-.2)<1e-8);
});
