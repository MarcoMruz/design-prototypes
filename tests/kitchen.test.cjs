const test=require('node:test');
const assert=require('node:assert/strict');
const {parseReceipt,combinePurchases,consume,spendChecked,rankMeals,availableStock}=require('../meal-prep/kitchen.js');

const units={'Chicken breast':'g','Basmati rice':'g',Eggs:'pcs',Milk:'ml','Oat milk':'ml','Coconut milk':'ml','Greek yogurt':'g',Avocado:'pcs',Butter:'g','Peanut butter':'g',Pesto:'g'};

test('reads purchases, not prices, with decimal commas, counts and multipacks',()=>{
  const text='Chicken breast 0,750 kg 8.90\nBasmati rice 1kg 2.49\n2 x 150g Greek yogurt\n6 eggs 1.99\nOat milk 1 L\nAvocados 2 pcs\nMilk 500 ml\nGreek yogurt 100 g';
  assert.deepEqual(parseReceipt(text,units).items,{'Chicken breast':750,'Basmati rice':1000,'Greek yogurt':400,Eggs:6,'Oat milk':1000,Avocado:2,Milk:500});
});

test('does not silently invent amounts or mix up ingredients',()=>{
  const text='Milk 1.99\nEggs 1.49\nGreek yogurt 2 L\nChicken breast 6.99/kg\nPesto -150 g\nPesto 120 g 80 g\nPeanut butter 200g\nCoconut milk 400ml\nTOTAL 18.00';
  assert.deepEqual(parseReceipt(text,units).items,{'Peanut butter':200,'Coconut milk':400});
});

test('reads multipliers around a named product and rejects ambiguous counts',()=>{
  const text='2 x Greek yogurt 150 g 2.50\nMilk 1 L x 2\n3 Pesto 120 g\nOat milk 1 L 1.99 A';
  assert.deepEqual(parseReceipt(text,units).items,{'Greek yogurt':300,Milk:2000,'Oat milk':1000});
});

test('a receipt replaces the checked estimate once and adds separate purchases',()=>{
  const stock=combinePurchases({Milk:200,Eggs:6},{Milk:150},{Milk:1000,Avocado:2});
  assert.deepEqual(stock,{bought:{Milk:1050,Eggs:6,Avocado:2},checked:{}});
  assert.equal(combinePurchases(stock.bought,stock.checked,{Milk:500}).bought.Milk,1550);
});

test('a same-day receipt after packing does not count the consumed estimate again',()=>{
  const {remaining,used}=spendChecked({Milk:200},{Milk:50});
  const result=combinePurchases({Milk:50},remaining,{Milk:1000},used);
  assert.equal(result.bought.Milk,850);
});

test('spends home stock before purchases, tracks the exact deduction and never goes negative',()=>{
  const result=consume({Milk:40},{Milk:500,Eggs:2},{Milk:150,Eggs:3});
  assert.deepEqual(result.home,{});
  assert.deepEqual(result.bought,{Milk:390});
  assert.deepEqual(result.used,{home:{Milk:40},bought:{Milk:110,Eggs:2}});
});

test('old estimates stop hiding groceries, with longer windows for staples',()=>{
  const now=Date.now();
  const date=now-4*86400000;
  assert.deepEqual(availableStock({'Chicken breast':300,'Basmati rice':500},{'Chicken breast':date,'Basmati rice':date},now),{'Basmati rice':500});
});

test('prefers usable surplus and learned choices but respects explicit recipe rejection',()=>{
  const a={name:'Toast',ingredients:{Eggs:2}},b={name:'Bowl',ingredients:{Pesto:30}},c={name:'Rice',ingredients:{'Basmati rice':90}};
  const rank=(stock,preferences={},history={})=>rankMeals([a,b,c],stock,preferences,history)[0].name;
  assert.equal(rank({Pesto:60}),'Bowl');
  assert.equal(rank({Pesto:60},{Bowl:{tag:'Not for me'}}),'Toast');
  assert.equal(rank({},{Rice:{tag:'Cook again'}}),'Rice');
  assert.equal(rank({},{},{Bowl:3}),'Bowl');
  assert.equal(rank({},{},{Bowl:1}),'Toast');
  assert.equal(rank({}),'Toast');
});
