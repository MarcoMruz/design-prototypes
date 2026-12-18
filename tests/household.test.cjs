const test=require('node:test');
const assert=require('node:assert/strict');
const Household=require('../meal-prep/household.js');
const Billing=require('../meal-prep/billing.js');

const couple=[{name:'Marco',sex:'man',goal:'build'},{name:'Jana',sex:'woman',goal:'lose'}];

test('scales one shopping total for everyone and keeps at least one of each item',()=>{
  assert.deepEqual(Household.scale({'Chicken breast':200,Eggs:2,Cumin:1},couple),{'Chicken breast':320,Eggs:3,Cumin:2});
});

test('gives each person their own portion for mixed goals',()=>{
  const [marco,jana]=Household.shares({'Basmati rice':75},couple);
  assert.equal(marco.ingredients['Basmati rice'],75);
  assert.equal(jana.ingredients['Basmati rice'],45);
});

test('falls back to one person and drops invalid or extra members',()=>{
  assert.deepEqual(Household.members(null),[{name:'You',sex:'man',goal:'build'}]);
  assert.deepEqual(Household.members([{name:' ',sex:'woman',goal:'maintain'},{sex:'x',goal:'lose'}]),[{name:'Person 1',sex:'woman',goal:'maintain'}]);
  assert.equal(Household.members(Array.from({length:9},()=>couple[0])).length,Household.MAX_MEMBERS);
});

test('trial counts down, then expires, and a plan always unlocks',()=>{
  const start=Date.UTC(2026,11,1);
  const day=86400000;
  assert.deepEqual(Billing.status({trialStart:start},start),{state:'trial',daysLeft:14});
  assert.deepEqual(Billing.status({trialStart:start},start+13.5*day),{state:'trial',daysLeft:1});
  assert.deepEqual(Billing.status({trialStart:start},start+14*day),{state:'expired'});
  assert.deepEqual(Billing.status({trialStart:start,plan:'yearly'},start+90*day),{state:'active',plan:'yearly'});
});
