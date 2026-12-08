import test from 'node:test';import assert from 'node:assert/strict';
import {clipSegment,firstTerrainContact} from '../src/simulation/collision.js';
test('swept movement cannot cross an obstacle',()=>{const p=clipSegment([0,0,0],[20,0,0],[{center:[10,0,0],radius:2}],.5);assert.ok(p[0]<7.5&&p[0]>7.4)});
test('clear paths remain unchanged and existing overlap can escape',()=>{assert.deepEqual(clipSegment([0,0,0],[0,10,0],[{center:[10,0,0],radius:2}]),[0,10,0]);assert.deepEqual(clipSegment([10,0,0],[20,0,0],[{center:[10,0,0],radius:2}]),[20,0,0])});
test('flight sweep detects a ridge between safe endpoints',()=>{const p=firstTerrainContact([0,0,0],[15,0,0],v=>v[0]>5&&v[0]<10?1:10);assert.ok(p&&p[0]>=4.9&&p[0]<=5.1);assert.equal(firstTerrainContact([0,0,0],[15,0,0],()=>10),null)});
