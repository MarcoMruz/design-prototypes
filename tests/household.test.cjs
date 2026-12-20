const test=require('node:test');
const assert=require('node:assert/strict');
const Household=require('../meal-prep/household.js');
const Billing=require('../meal-prep/billing.js');

const couple=[{name:'Marco',sex:'man',goal:'build'},{name:'Jana',sex:'woman',goal:'lose'}];
const family=Household.SAMPLE_FAMILY;

test('scales one shopping total for everyone and keeps at least one of each item',()=>{
  assert.deepEqual(Household.scale({'Chicken breast':200,Eggs:2,Cumin:1},couple),{'Chicken breast':320,Eggs:3,Cumin:2});
});

test('gives each person their own portion for mixed goals',()=>{
  const [marco,jana]=Household.shares({'Basmati rice':75},couple);
  assert.equal(marco.ingredients['Basmati rice'],75);
  assert.equal(jana.ingredients['Basmati rice'],45);
});

test('falls back to one person, keeps legacy adults valid and drops invalid or extra members',()=>{
  assert.deepEqual(Household.members(null),[{name:'You',ageGroup:'adult',sex:'man',goal:'build',limits:[]}]);
  assert.deepEqual(Household.members([{name:' ',sex:'woman',goal:'maintain'},{sex:'x',goal:'lose'}]),[{name:'Person 1',ageGroup:'adult',sex:'woman',goal:'maintain',limits:[]}]);
  assert.deepEqual(Household.members([{name:'Matias',ageGroup:'toddler',limits:['lf','bad','lf']}]),[{name:'Matias',ageGroup:'toddler',limits:['lf']}]);
  assert.equal(Household.members(Array.from({length:9},()=>couple[0])).length,Household.MAX_MEMBERS);
});

test('scales kid and toddler portions below adult portions',()=>{
  const [marco,jana,matias]=Household.shares({'Chicken breast':200},family);
  assert.equal(marco.ingredients['Chicken breast'],200);
  assert.equal(jana.ingredients['Chicken breast'],120);
  assert.equal(matias.ingredients['Chicken breast'],70);
  assert.match(Household.describe(matias.person),/Toddler.*No salt/);
});

test('swaps dietary ingredients for whole household and keeps aged hard cheese note',()=>{
  const adapted=Household.applyDietary({Milk:150,Pasta:90,Parmesan:15,'Soy sauce':15},[
    {name:'Marco',ageGroup:'adult',sex:'man',goal:'build',limits:['lf','gf']}
  ]);
  assert.deepEqual(adapted.ingredients,{'Lactose-free milk':150,'Gluten-free pasta':90,Parmesan:15,'Tamari (GF)':15});
  assert.deepEqual(adapted.tags,['LF','GF']);
  assert.ok(adapted.notes.some(note=>note.includes('naturally low lactose')));
});

test('builds toddler split checkpoint for seasoned dishes and skips fruit smoothies',()=>{
  const stirFry={kind:'hot',ingredients:{'Chicken breast':170,'Teriyaki sauce':35,Broccoli:120}};
  const smoothie={kind:'fruit',ingredients:{Blueberries:80,Banana:100,Milk:180}};
  const checkpoint=Household.splitCheckpointFor(stirFry,family);
  assert.equal(checkpoint.tag,'Kid split · unsalted');
  assert.match(checkpoint.text,/Matias/);
  assert.match(checkpoint.text,/teriyaki sauce/);
  assert.match(checkpoint.text,/2–3 cm/);
  assert.equal(Household.splitCheckpointFor(smoothie,family),null);
});

test('flags texture-degrading items to pack separately',()=>{
  const note=Household.separateNoteFor({ingredients:{'Chicken breast':150,Cucumber:80,Lemon:30}});
  assert.match(note,/Cucumber, Lemon/);
});

test('trial counts down, then expires, and a plan always unlocks',()=>{
  const start=Date.UTC(2026,11,1);
  const day=86400000;
  assert.deepEqual(Billing.status({trialStart:start},start),{state:'trial',daysLeft:14});
  assert.deepEqual(Billing.status({trialStart:start},start+13.5*day),{state:'trial',daysLeft:1});
  assert.deepEqual(Billing.status({trialStart:start},start+14*day),{state:'expired'});
  assert.deepEqual(Billing.status({trialStart:start,plan:'yearly'},start+90*day),{state:'active',plan:'yearly'});
});
