import test from 'node:test';import assert from 'node:assert/strict';
import {ownerSwitchToSR,ownerSwitchToRange,OWNER_SR_VERSION,OWNER_RANGE_VERSION} from '../scripts/challengers.mjs';
test('main switches from owner-sr to daytrader-range rules once, caps unchanged',()=>{
 const caps={riskPct:0.02,maxTotalRisk:0.06,maxAllocation:0.25,maxOpenPositions:4,maxDailyLoss:0.04};
 const s={rulesVersion:OWNER_SR_VERSION,config:{strategy:'horizontal',proximity:0.025,...caps}};
 assert.equal(ownerSwitchToRange(s,0),true);assert.equal(s.rulesVersion,OWNER_RANGE_VERSION);
 assert.equal(s.config.strategy,'range');assert.equal(s.config.proximity,undefined);
 for(const [k,v] of Object.entries(caps))assert.equal(s.config[k],v);
 assert.equal(ownerSwitchToRange(s,1),false);assert.equal(ownerSwitchToSR(s,1),false);assert.equal(s.config.strategy,'range');});
