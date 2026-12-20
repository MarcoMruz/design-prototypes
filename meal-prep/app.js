(() => {
  const el = id => document.getElementById(id);
  const dialog = el('prep');
  const ranges = el('ranges');
  const primary = el('start');
  const days = Array.from(document.querySelectorAll('.day-btn'));
  const mealRows = Array.from(document.querySelectorAll('article')).slice(0,3);
  const [oats,bowl,beef] = mealRows.map(row=>row.querySelector('img').src);
  const slots = ['Breakfast','Lunch','Dinner'];
  const times = ['08:00','12:30','19:00'];
  const aisles={
    'Meat & seafood':['Chicken breast','Beef strips','Peeled shrimp'],
    'Produce':['Broccoli','Blueberries','Banana','Pineapple','Spinach','Potatoes','Bell pepper','Onion','Carrot','Cucumber','Lemon','Lime','Radishes','Lettuce','Avocado'],
    'Dairy & eggs':['Greek yogurt','Lactose-free Greek yogurt','Milk','Lactose-free milk','Eggs','Parmesan','Pecorino','Cream','Lactose-free cream','Butter','Lactose-free butter','Cheddar','Gouda'],
    'Bakery':['Bread','Gluten-free bread','Tortilla','Corn tortilla'],
    'Cupboard':['Basmati rice','Rolled oats','GF rolled oats','Protein powder','Pasta','Gluten-free pasta','Noodles','Rice noodles','Chickpeas, drained','Chopped tomatoes','Olive oil','Soy sauce','Tamari (GF)','Green curry paste','Coconut milk','Pesto','Cumin','Biryani spice','Enchilada sauce','Teriyaki sauce','Garam masala','Curry powder','Peanut butter'],
    'Chilled':['Falafel','Hummus','Oat milk','Plain yogurt']
  };
  const units={Milk:'ml','Lactose-free milk':'ml','Oat milk':'ml','Olive oil':'ml','Soy sauce':'ml','Tamari (GF)':'ml','Coconut milk':'ml',Cream:'ml','Lactose-free cream':'ml','Teriyaki sauce':'ml',Bread:'slices','Gluten-free bread':'slices',Tortilla:'pcs','Corn tortilla':'pcs',Eggs:'pcs',Avocado:'pcs'};
  const catalog=Object.fromEntries(Object.values(aisles).flat().map(name=>[name,units[name]||'g']));
  const amount=(name,n)=>`${n.toLocaleString('en-US')} ${(name==='Bread'||name==='Gluten-free bread')&&n===1?'slice':units[name]||'g'}`;
  const reheating='Thaw frozen portions in the fridge. Reheat once to 74°C throughout.';
  const chicken='Cook the chicken to 74°C in the thickest piece.';
  const rice='Rinse the rice. Boil with the water listed on the pack. Cover and simmer on low for 10 min or until tender.';
  const pasta='Boil the pasta in water until al dente, following the pack. Drain.';
  const packCold='Keep the wrap and cold toppings separate. Assemble just before eating.';
  const recipe=(ingredients,prep,cook,pack,kind='hot',serve=reheating)=>({ingredients,prep,cook,pack,kind,serve});
  const smoothie=(fruit)=>recipe({...fruit,Milk:180},'Wash, peel as needed and cut the fruit into small chunks.',[], 'Seal the fruit in individual freezer bags. Keep the milk refrigerated.','fruit','Blend each frozen fruit pack with the milk for one serving.');
  const dishes=[
    recipe({'Rolled oats':60,'Protein powder':20,Blueberries:60,Milk:150},'Mix the oats and protein powder in a dry bowl.',[], 'Divide the dry mix between jars. Freeze the berries separately. Keep milk chilled.','dry','Add one portion of milk and berries per jar the night before. Refrigerate overnight and eat cold.'),
    recipe({Eggs:2,Spinach:50,Bread:2,'Olive oil':5},'Wash and dry the spinach. Set aside the bread.',[['Wilt the spinach in oil','Heat a pan on medium. Stir the spinach in the oil until wilted, about 2 min.',2]],'Pack the spinach separately. Freeze bread by portion and keep eggs refrigerated in their shells.','eggs','Reheat spinach to 74°C. Cook the eggs until firm and toast the bread. Assemble fresh.'),
    recipe({'Rolled oats':50,Milk:80,Eggs:1,Banana:90,'Olive oil':5},'Blend the peeled banana, oats, milk and eggs into a smooth batter.',[['Cook the pancakes','Lightly oil a pan over medium heat. Cook small rounds for 2–3 min per side until set throughout (71°C).',3]],'Separate each stack with parchment and pack in shallow boxes.'),
    smoothie({Blueberries:80,Banana:100}),
    recipe({Potatoes:250,'Bell pepper':80,Onion:40,'Olive oil':10},'Heat the oven to 220°C. Dice potatoes, pepper and onion. Toss with oil.',[['Roast in a single layer','Spread across trays. Turn halfway and roast until tender and golden, about 25 min.',25]],'Divide the roasted vegetables between shallow boxes.'),
    recipe({Eggs:2,Bread:2,'Bell pepper':50,Onion:30,'Olive oil':5},'Dice the onion and pepper. Keep eggs in their shells for serving.',[['Soften the filling','Sauté onion and pepper in the oil over medium heat for 5 min.',5]],'Box the filling. Freeze bread by portion and refrigerate the eggs separately.','eggs','Reheat filling to 74°C. Beat the eggs, pour over filling, press in the bread and cook on both sides until set (71°C).'),
    smoothie({Pineapple:160,Banana:60}),
    recipe({'Chicken breast':200,'Basmati rice':75,Cucumber:80,Lemon:30,'Olive oil':8},'Set the cucumber and lemon aside for serving. On a separate board, slice chicken into even strips.',[['Cook the rice',rice,10],['Sear the chicken',`Heat the oil over medium-high heat. Sear strips in a single layer, turning after 4 min. ${chicken}`,4]],'Divide rice and chicken into shallow boxes. Chill rice within 1 hour. Keep whole cucumber and lemon refrigerated separately.','rice',reheating+' Slice the cucumber and lemon just before serving.'),
    recipe({'Chicken breast':150,Tortilla:1,Lettuce:40,'Greek yogurt':40,'Olive oil':5},'Keep lettuce and yogurt cold. Slice chicken into strips on a separate board.',[['Cook the filling',`Sauté chicken in oil over medium heat, turning after 4 min. ${chicken}`,4]],'Box the chicken only. '+packCold,'wrap',reheating+' '+packCold),
    recipe({Pasta:90,Pesto:30,Parmesan:15,Spinach:50},'Wash the spinach. Grate the Parmesan.',[['Cook the pasta',pasta],['Fold in the pesto','Return pasta to the warm pot. Stir in spinach until wilted, then add pesto and Parmesan.']],'Divide into shallow boxes. Reheat with a splash of water.'),
    recipe({'Chickpeas, drained':160,'Chopped tomatoes':180,Carrot:100,Onion:60,Cumin:3,'Olive oil':8},'Dice the onion and carrot. Rinse the drained chickpeas.',[['Soften the vegetables','Sauté onion and carrot in oil over medium heat for 5 min. Stir in cumin.',5],['Simmer the tagine','Add chickpeas and tomatoes. Cover and simmer for 20 min until tender.',20]],'Ladle into shallow, leakproof containers. Leave room for expansion.'),
    recipe({Falafel:120,Tortilla:1,Hummus:40,Cucumber:70},'Set aside tortillas. Keep cucumber and hummus cold.',[['Heat the falafel','Cook the falafel according to its package instructions until hot throughout.']],'Cool and box falafel only. '+packCold,'wrap',reheating+' '+packCold),
    recipe({'Chicken breast':160,'Basmati rice':75,Onion:60,'Biryani spice':8,'Olive oil':8},'Slice the onion. Dice chicken on a separate board.',[['Brown the chicken',`Sauté onion, spices and chicken in oil over medium heat. ${chicken}`],['Cook the rice',rice+' Fold into the chicken.',10]],'Spread into shallow portions. Chill rice within 1 hour.','rice'),
    recipe({'Chicken breast':150,Tortilla:2,'Enchilada sauce':120,Cheddar:35,'Olive oil':5},'Heat oven to 200°C. Grate cheese, then dice chicken on a separate board.',[['Cook the chicken',`Sauté chicken in oil over medium heat. ${chicken}`],['Bake the wraps','Fill tortillas with chicken. Roll, cover with sauce and cheese and bake for 15 min until bubbling.',15]],'Pack each portion of enchiladas with its sauce.'),
    recipe({'Beef strips':160,Broccoli:150,'Soy sauce':15,'Olive oil':8},'Cut broccoli into small florets. Keep raw beef on a separate board.',[['Sear the beef','Heat half the oil on high. Sear beef in small batches to at least 63°C and rest for 3 min on a clean plate.',3],['Stir-fry the broccoli','Fry broccoli in the rest of the oil for 4 min until tender. Toss with beef and soy sauce.',4]],'Divide beef and broccoli evenly between shallow boxes.'),
    recipe({'Chicken breast':160,'Green curry paste':20,'Coconut milk':160,'Bell pepper':100},'Slice the pepper. Dice chicken on a separate board.',[['Simmer the curry',`Stir paste into coconut milk and bring to a simmer. Add pepper and chicken. Simmer for about 12 min. ${chicken}`,12]],'Divide the chicken and sauce into shallow, leakproof containers.'),
    recipe({Pasta:90,'Chicken breast':150,Cream:80,Parmesan:25,Butter:10},'Grate Parmesan and cut the chicken into strips on a separate board.',[['Boil the pasta',pasta],['Make the sauce',`Sauté the chicken in butter over medium heat. ${chicken} Stir in cream and cheese. Simmer for 2 min and toss with pasta.`,2]],'Pack in shallow boxes. Stir gently while reheating to bring the sauce together.'),
    recipe({Noodles:80,Carrot:80,Broccoli:100,'Bell pepper':80,'Soy sauce':15,'Olive oil':8},'Slice vegetables thinly. Prepare noodles according to the pack and drain.',[['Stir-fry the vegetables','Fry vegetables in oil over high heat until tender, about 5 min. Toss with noodles and soy sauce.',5]],'Portion noodles and vegetables evenly into shallow boxes.'),
    recipe({'Chicken breast':170,Butter:15,'Chopped tomatoes':150,Cream:60,'Garam masala':6},'Dice chicken on a separate board. Measure out the spice.',[['Simmer the chicken',`Brown chicken in butter. Add spice and tomatoes. Simmer about 15 min. ${chicken} Stir in cream and bring back to a simmer.`,15]],'Divide evenly with the sauce in shallow, leakproof containers.'),
    recipe({'Peeled shrimp':150,'Coconut milk':160,'Curry powder':6,Onion:50,'Olive oil':5},'Dice the onion. Keep shrimp chilled until the sauce is ready.',[['Make the sauce','Soften onion in oil over medium heat for 5 min. Stir in curry powder and coconut milk. Bring to a simmer.',5],['Add the shrimp','Simmer shrimp for about 3 min until opaque and firm throughout (63°C).',3]],'Pack shrimp and sauce in shallow boxes. Chill promptly.','seafood'),
    recipe({'Chicken breast':170,'Teriyaki sauce':35,Broccoli:120,'Olive oil':5},'Cut broccoli into florets. Dice chicken on a separate board.',[['Stir-fry the chicken',`Sauté chicken in oil over medium heat. ${chicken}`],['Glaze with teriyaki','Add broccoli and sauce. Cover and cook about 5 min until tender.',5]],'Divide between shallow boxes, spooning over the glaze.')
  ];
  const snack={name:'Peanut butter banana toast',photo:document.querySelectorAll('article img')[3].src,time:5,slot:'Snack',at:'16:00',...recipe({Bread:1,'Peanut butter':20,Banana:80},'Toast the bread. Spread with peanut butter and top with sliced banana.',[], 'Make fresh between meals.','snack','Eat immediately.')};
  function totals(items){
    return items.reduce((sum,item)=>Object.entries(item.ingredients).reduce((values,[key,n])=>({...values,[key]:(values[key]||0)+n}),sum),{});
  }
  const quantityRows=values=>Object.entries(values).map(([name,n])=>`<div class="qty"><span>${name}</span><b>${amount(name,n)}</b></div>`).join('');
  const portions=n=>`${n} ${n===1?'portion':'portions'}`;
  const batches=items=>Array.from(new Set(items.map(item=>item.recipe)),recipe=>items.filter(item=>item.recipe===recipe));
  const menu = [
    [
      ['Overnight protein oats',oats,10,'Add milk the night before'],
      ['Egg & spinach toast','assets/egg-toast.jpeg',12,'Toast and assemble fresh'],
      ['Oat pancakes','assets/pancakes.jpeg',20],
      ['Blueberry banana smoothie','assets/blueberry-smoothie.jpeg',5,'Freeze fruit, blend fresh'],
      ['Breakfast potatoes','assets/potatoes.jpeg',25],
      ['Bread omelette','assets/omelette.jpeg',15,'Cook eggs fresh'],
      ['Pineapple smoothie','assets/pineapple-smoothie.jpeg',5,'Freeze fruit, blend fresh']
    ],[
      ['Chicken rice bowl',bowl,25,'Cool rice promptly'],
      ['Chicken wrap','assets/chicken-wrap.jpeg',15,'Pack filling separately'],
      ['Pesto pasta','assets/pesto.jpeg',20],
      ['Chickpea tagine','assets/tagine.jpeg',35],
      ['Falafel wrap','assets/falafel.jpeg',25,'Pack filling separately'],
      ['Chicken biryani','assets/biryani.jpeg',40,'Cool rice promptly'],
      ['Chicken enchiladas','assets/enchiladas.jpeg',35]
    ],[
      ['Beef and broccoli stir-fry',beef,30],
      ['Thai green curry','assets/green-curry.jpeg',30],
      ['Chicken Alfredo','assets/alfredo.jpeg',25],
      ['Vegetable stir-fry','assets/stir-fry.jpeg',20],
      ['Butter chicken','assets/butter-chicken.jpeg',35],
      ['Shrimp curry','assets/shrimp.jpeg',25],
      ['Teriyaki chicken','assets/teriyaki.jpeg',25]
    ]
  ].map((group,i)=>group.map(([name,photo,time,note],j)=>({name,photo,time,note,...dishes[i*7+j]})));
  const recipes=menu.flat();
  const alternatives={
    Cucumber:['Radishes','Remove'],Lemon:['Lime','Remove'],Milk:['Oat milk'],
    'Greek yogurt':['Plain yogurt','Remove'],'Protein powder':['Remove'],Parmesan:['Pecorino'],
    Cheddar:['Gouda'],Lettuce:['Spinach','Remove'],Hummus:['Remove']
  };
  const preferenceKey='meal-prep:preferences:v1';
  function readPreferences(){
    try{
      const saved=JSON.parse(localStorage.getItem(preferenceKey));
      return saved && typeof saved==='object' ? saved : {};
    }catch{
      return {};
    }
  }
  let preferences=readPreferences();

  let statusTimeout;
  function savePreferences(changes,message){
    preferences={...preferences,...changes};
    try{
      localStorage.setItem(preferenceKey,JSON.stringify(preferences));
    }catch{
      message='Storage unavailable. Saved until you reload.';
    }

    const status=dialog.open?el('step-status'):null;
    if(status){
      clearTimeout(statusTimeout);
      status.textContent=message;
      statusTimeout=setTimeout(()=>status.textContent='',3000);
    }
    updateActions();

    return message;
  }

  function ingredientEdits(recipe,saved=preferences[recipe.name]){
    return Object.entries(recipe.ingredients).map(([name,original])=>{
      const value=saved?.amounts?.[name];
      const swap=saved?.swaps?.[name];
      const quantity=Number.isInteger(value)&&value>0&&value<=9999?value:original;
      const choice=alternatives[name]?.includes(swap)?swap:name;

      return {name,original,quantity,choice};
    });
  }

  function personalized(recipe,saved=preferences[recipe.name]){
    if(!saved?.amounts&&!saved?.swaps) return recipe;

    const edits=ingredientEdits(recipe,saved).filter(edit=>edit.choice!=='Remove');
    const ingredients=Object.fromEntries(edits.map(({choice,quantity})=>[choice,quantity]));
    if(!saved.swaps) return {...recipe,ingredients};

    if(recipe.kind==='rice'&&recipe.ingredients.Cucumber){
      const sides=edits.filter(({name})=>['Cucumber','Lemon'].includes(name)).map(edit=>edit.choice.toLowerCase()).join(' and ');
      const prep=sides?`Set the ${sides} aside for serving. `:'';
      const pack=sides?` Keep ${sides} refrigerated separately.`:'';
      const serve=sides?` Slice the ${sides} just before serving.`:'';

      return {...recipe,ingredients,prep:prep+'Slice chicken into strips on a separate board.',pack:'Divide rice and chicken into shallow boxes. Chill rice within 1 hour.'+pack,serve:reheating+serve};
    }
    if(recipe.kind==='wrap'){
      const toppings=edits.filter(({name})=>alternatives[name]).map(edit=>edit.choice.toLowerCase()).join(' and ');
      const chill=toppings?`Keep ${toppings} cold. `:'';
      const prep=chill+(recipe.ingredients.Falafel?'Set aside tortillas.':'Slice chicken into strips on a separate board.');

      return {...recipe,ingredients,prep};
    }
    const adapt=text=>edits.reduce((result,{name,choice})=>{
      if(name===choice) return result;

      return result.replaceAll(name,choice).replaceAll(name.toLowerCase(),choice.toLowerCase());
    },text);
    const prep=recipe.kind==='dry'&&!ingredients['Protein powder']?'Measure the oats into a dry bowl.':adapt(recipe.prep);
    const cook=recipe.cook.map(([title,text,timer])=>[title,adapt(text),timer]);

    return {...recipe,ingredients,prep,cook,pack:adapt(recipe.pack),serve:adapt(recipe.serve),prepTitle:adapt(visuals[recipe.name][0])};
  }
  const editor=el('editor');
  const frequency = {1:'Every day',3:'Every 3 days',7:'Once a week'};
  let usual = [1,3,7].includes(preferences.frequency)?preferences.frequency:3;
  let household=Household.members(preferences.household);
  const forHousehold=recipe=>{
    const adapted=Household.applyDietary(recipe.ingredients,household);
    return {...recipe,ingredients:Household.scale(adapted.ingredients,household),dietTags:adapted.tags,dietNotes:adapted.notes};
  };
  const boxes=n=>portions(n*household.length);
  const HTML_CHARS_REGEX=/[&<>"']/g;
  const escapeHtml=text=>String(text).replace(HTML_CHARS_REGEX,c=>`&#${c.charCodeAt(0)};`);
  let selected = 0;
  let length = 3;
  let prepared = [];
  let active=null;
  const stockDates=stock=>Object.fromEntries(Object.keys(stock).map(name=>[name,Date.now()]));
  let purchasedAt=preferences.purchasedAt||stockDates(preferences.bought||{});
  let homeAt=preferences.homeAt||stockDates(preferences.home||{});
  let bought=Kitchen.availableStock(preferences.bought||{},purchasedAt);
  let home=Kitchen.availableStock(preferences.home||{},homeAt);
  let checked=Kitchen.availableStock(preferences.checked||preferences.bought||{},purchasedAt);
  const recentChecks=values=>Object.fromEntries(Object.entries(values).filter(([name])=>dayKey(new Date(purchasedAt[name]))===dayKey(new Date())));
  let spentChecks=preferences.spentChecks||{};
  let packed={};
  let currentTab='Plan';
  const startDate=new Date();
  const calendarDay=(offset,origin=startDate)=>new Date(origin.getFullYear(),origin.getMonth(),origin.getDate()+offset,12);
  const dayKey=day=>[day.getFullYear(),day.getMonth()+1,day.getDate()].join('-');
  const weekKey=day=>dayKey(calendarDay(-((day.getDay()+6)%7),day));
  const date=i=>{
    const day=calendarDay(i);

    return `${day.toLocaleDateString('en-GB',{weekday:'short'})} ${day.getDate()}`;
  };
  const fullDate=i=>calendarDay(i).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short'});
  const portionKey=(day,slot)=>`${dayKey(calendarDay(day))}-${slot}`;
  const firstWeekday=preferences.firstWeekday??startDate.getDay();
  const menuOffset=(startDate.getDay()-firstWeekday+7)%7;
  const params=new URLSearchParams(location.search);
  const flow=params.get('flow');
  const shortcut=['cook','pack','storage','feedback','amounts','prep','split','family-storage'].includes(flow);
  let previewExpired=flow==='paywall';
  const locked=()=>previewExpired||Billing.status(preferences).state==='expired';
  const activityKey='meal-prep:activity:v1';
  let activitySaved=true;

  function readActivity(){
    try{
      const entries=Object.entries(JSON.parse(localStorage.getItem(activityKey))||{});

      return Object.fromEntries(entries.filter(([,entry])=>entry && typeof entry.week==='string' && recipes.some(recipe=>recipe.name===entry.name)));
    }catch{
      activitySaved=false;
      return {};
    }
  }
  let activity=readActivity();

  function saveStock(extra={}){
    return savePreferences({bought,home,checked,spentChecks,purchasedAt,homeAt,...extra});
  }

  function spend(ingredients){
    const result=Kitchen.consume(home,bought,ingredients);
    const {remaining,used:usedChecks}=Kitchen.spendChecked(checked,result.bought);
    checked=remaining;
    spentChecks=totals([{ingredients:spentChecks},{ingredients:usedChecks}]);
    home=result.home;
    bought=result.bought;

    return {...result.used,checked:usedChecks,dates:Object.fromEntries(Object.keys(usedChecks).map(name=>[name,purchasedAt[name]]))};
  }

  function restoreStock(used){
    if(!used) return;

    const add=(stock,spent,when)=>Kitchen.availableStock(totals([{ingredients:stock},{ingredients:spent}]),when);
    home=add(home,used.home,homeAt);
    bought=add(bought,used.bought,purchasedAt);
    const estimates=Object.fromEntries(Object.entries(used.checked||{}).filter(([key])=>used.dates[key]===purchasedAt[key]));
    checked=add(checked,estimates,purchasedAt);
    spentChecks=Kitchen.consume(spentChecks,{},estimates).home;
  }

  function recordPrep(items,undo=false){
    const week=weekKey(new Date());
    if(undo) restoreStock(activity[items[0].id]?.used);
    const changes=items.filter(item=>!undo&&!activity[item.id]).map(item=>{
      const {amounts,swaps}=item.edits;
      const used=spend(item.ingredients);

      return [item.id,{week,name:item.name,amounts,swaps,used,location:packed[item.id]?.location}];
    });
    activity=undo?without(activity,items[0].id):{...activity,...Object.fromEntries(changes)};
    saveStock();
    adaptPlan();
    try{
      localStorage.setItem(activityKey,JSON.stringify(activity));
    }catch{
      activitySaved=false;
    }
  }

  function restorePrep(){
    // A three-day session can start on the last visible day.
    const planned=Array.from({length:days.length+2},(_,day)=>meals(day)).flat();
    const ready=planned.filter(item=>activity[item.id]);
    prepared=ready.map(item=>item.id);
    packed=Object.fromEntries(ready.map(item=>{
      const saved=activity[item.id];
      const recipe=recipes.find(r=>r.name===saved.name);
      const meal={...item,...forHousehold(personalized(recipe,saved)),recipe,edits:saved};

      return [item.id,{meal,location:saved.location}];
    }));
  }
  const savedChoices=Object.entries(preferences.menu||{}).map(([id,name])=>{
    const [day,slot]=id.split('-');
    const key=slots.includes(slot)?portionKey(Number(day),slot):id;

    return [key,recipes.find(r=>r.name===name)];
  });
  let choices=Object.fromEntries(savedChoices.filter(([,recipe])=>recipe));
  let planned={};
  let reasons={};
  const horizon=Array.from({length:days.length+2},(_,day)=>slots.map((slot,i)=>({day,i,id:portionKey(day,slot)}))).flat();
  const byName=name=>recipes.find(recipe=>recipe.name===name);
  let fixed=Object.fromEntries(horizon.map(({id})=>[id,byName(preferences.fixed?.[id])]).filter(([,recipe])=>recipe));

  const recipeNames=entries=>Object.fromEntries(Object.entries(entries).map(([id,recipe])=>[id,recipe.name]));

  function keepMenu(){
    if(shortcut) return;

    const items=(active||session(length)).pending;
    fixed={...fixed,...Object.fromEntries(items.map(item=>[item.id,item.recipe]))};
    savePreferences({fixed:recipeNames(fixed)});
  }

  function adaptPlan(){
    if(shortcut) return;

    const selections=Object.values({...choices,...activity}).slice(-42);
    const history=selections.reduce((counts,{name})=>({...counts,[name]:(counts[name]||0)+1}),{});
    const reserved=horizon.filter(({id})=>!activity[id]&&(choices[id]||fixed[id])).map(({id})=>active?.pending.find(m=>m.id===id)||forHousehold(personalized(choices[id]||fixed[id])));
    const stock=totals([{ingredients:home},{ingredients:bought}]);
    let surplus=Kitchen.consume(stock,{},totals(reserved)).home;
    planned={};
    reasons={};

    horizon.forEach(({day,i,id})=>{
      if(activity[id]||choices[id]||fixed[id]) return;

      const original=menu[i][(day+menuOffset)%7];
      const previous=portionKey(day-1,slots[i]);
      const last=activity[previous]?.name||choices[previous]?.name||fixed[previous]?.name||planned[previous]?.name;
      const options=[original,...menu[i].filter(r=>r!==original)].filter(r=>r.name!==last);
      const recent=Array.from({length:6},(_,offset)=>{
        const key=portionKey(day-offset-1,slots[i]);

        return activity[key]?.name||choices[key]?.name||fixed[key]?.name||planned[key]?.name;
      });
      const varied=options.filter(r=>recent.filter(name=>name===r.name).length<2&&preferences[r.name]?.tag!=='Not for me');
      const candidates=(varied.length?varied:options).map(r=>forHousehold(personalized(r)));
      const pick=Kitchen.rankMeals(candidates,surplus,preferences,history)[0];
      const ingredient=Object.keys(pick.ingredients).find(key=>surplus[key]);
      if(pick.name!==original.name){
        const reason=ingredient?`Uses your ${ingredient.toLowerCase()}`:'Based on your meals';
        reasons={...reasons,[id]:reason};
      }
      planned={...planned,[id]:byName(pick.name)};
      surplus=Kitchen.consume(surplus,{},pick.ingredients).home;
    });
  }

  function updateMenu(updates,message){
    choices={...choices,...updates};
    adaptPlan();

    return savePreferences({menu:recipeNames(choices),firstWeekday},message);
  }

  const meals = day => slots.map((slot,i)=>{
    const id=portionKey(day,slot);
    const original=menu[i][(day+menuOffset)%7];
    const current=packed[id]?.meal||active?.pending.find(m=>m.id===id);
    const recipe=current?.recipe||choices[id]||fixed[id]||planned[id]||original;
    const edits=current?.edits||preferences[recipe.name]||{};
    return {...(current||forHousehold(personalized(recipe))),recipe,edits,original,slot,day,id,at:times[i],done:prepared.includes(id)};
  });
  function session(count) {
    const start = count===7 ? 0 : selected;
    const dates = Array.from({length:count},(_,i)=>start+i);
    const rows = dates.map(day=>({day,items:meals(day)}));
    const pending = rows.flatMap(row=>row.items).filter(item=>!item.done);
    const minutes=batches(pending).reduce((sum,group)=>sum+group[0].time+5*(group.length-1),0);
    const label = count===1 ? date(start) : `${date(start)}–${date(dates.at(-1))}`;
    return {rows,pending,minutes,label};
  }
  function refreshPlan() {
    const {pending,label}=session(length);
    const progress=active&&active.index<active.steps.length?`Step ${active.index+1}/${active.steps.length}`:'Storage check';
    const summary=pending.length?boxes(pending.length):'All prepared';
    el('prep-summary').innerHTML=`<strong>${active?.label||label}</strong><span>${active?progress:summary}</span>`;
    el('open-prep').textContent=menuAction();
    el('adjust').textContent=active?'Session options':'Edit menu';
    meals(selected).forEach((item,i)=>{
      const row=mealRows[i];
      const image=row.querySelector('img');
      image.src=item.photo;
      image.alt=item.name;
      row.querySelector('p').textContent=`${item.at} · ${item.slot}`;
      row.querySelector('h2').textContent=item.name;
      const hint=reasons[item.id]||'View recipe';
      row.querySelector('p:last-child').textContent=item.done?`Prepared · ${packed[item.id]?.location||'View meal'}`:`${hint} · ${item.time} min`;
      row.querySelector('a').onclick=event=>{event.preventDefault();showRecipe(item)};
      row.querySelector('button').setAttribute('aria-label',`Options for ${item.slot}: ${item.name}`);
      row.querySelector('button').onclick=()=>{
        if(active) return resume();
        openMealMenu(item.name);
        sheetBody.lastElementChild.remove();
        sheetBody.children[0].disabled=item.done;
        sheetBody.children[0].onclick=()=>{
          closeSheet();
          preview(length);
          dialog.showModal();
          chooseDish(item);
        };
        const toggle=sheetBody.children[1];
        const done=prepared.includes(item.id);
        toggle.textContent=done?'Mark as unprepared':'Mark as prepared';
        toggle.onclick=()=>{
          keepMenu();
          prepared=done?prepared.filter(id=>id!==item.id):[...prepared,item.id];
          packed=done?without(packed,item.id):{...packed,[item.id]:{meal:item}};
          recordPrep([item],done);
          refreshPlan();
          closeSheet();
        };
      };
    });
    if(currentTab==='Shopping') renderShopping();
  }
  function grouped(rows,render) {
    return rows.map(({day,items})=>`<div><h4 id="day-${day}">${fullDate(day)}</h4>
      <ul aria-labelledby="day-${day}">${items.map(item=>`<li>${render(item)}</li>`).join('')}</ul></div>`).join('');
  }
  function mealInfo(item,detail='') {
    return `<img alt="" src="${item.photo}"><span><small><span class="time">${item.at}</span> ${item.slot}</small><strong>${item.name}</strong>${detail}</span>`;
  }
  function preview(count,scroll=0) {
    length=count;
    dialog.classList.remove('guide','reel');
    el('prev').hidden=true;
    refreshPlan();
    const {rows,pending,label,minutes}=session(count);
    editor.hidden=true;
    editor.replaceChildren();
    el('prep-heading').textContent='Prep meals';
    ['summary','meals','storage'].forEach(id=>el(id).hidden=false);
    el('repeat').hidden=count===1 || pending.length===0;
    ranges.hidden=false;
    Array.from(ranges.children).forEach(button=>button.setAttribute('aria-pressed',Number(button.value)===count));
    el('dismiss').textContent='×';
    el('dismiss').setAttribute('aria-label','Close');
    el('dates').textContent=count===1?'Breakfast, lunch & dinner':label;
    el('estimate').textContent=pending.length ? `${boxes(pending.length)} · ~${duration(minutes)}` : 'All meals prepared';
    el('meals').innerHTML=grouped(rows,item=>item.done
      ? `<div>${mealInfo(item)}<span class="done">Prepared</span></div>`
      : `<button value="${item.id}">${mealInfo(item)}</button>`);
    el('meals').querySelectorAll('button').forEach(button=>{
      button.onclick=()=>showRecipe(session(length).pending.find(item=>item.id===button.value));
    });
    el('storage').textContent=pending.length?'Your usual cooking schedule stays the same.':'Choose another range or return to your plan.';
    primary.textContent=pending.length?'Prep whole menu':'Back to plan';
    primary.disabled=false;
    primary.onclick=pending.length?showTotals:()=>dialog.close();
    el('dismiss').onclick=()=>dialog.close();
    dialog.scrollTop=scroll;
  }
  function edit(title,content,apply) {
    const scroll=dialog.scrollTop;
    const trigger=document.activeElement;
    const back=()=>{
      preview(length,scroll);
      const target=trigger.id ? el(trigger.id) : el('meals').querySelector(`[value="${trigger.value}"]`);
      target?.focus({preventScroll:true});
    };
    ['summary','meals','storage','ranges'].forEach(id=>el(id).hidden=true);
    el('prep-heading').textContent=title;
    el('dismiss').textContent='Back';
    el('dismiss').setAttribute('aria-label','Back');
    el('dismiss').onclick=back;
    editor.hidden=false;
    editor.innerHTML=content;
    primary.textContent='Apply';
    primary.onclick=()=>{
      updateMenu(apply(),'Menu updated');
      back();
    };
    dialog.scrollTop=0;
    el('dismiss').focus({preventScroll:true});
  }
  el('repeat').onclick=()=>{
    const {pending,label}=session(length);
    const groups=slots.map(slot=>pending.filter(item=>item.slot===slot));
    const controls=groups.map((items,i)=>{
      const same=items.length>1 && items.every(item=>item.recipe===items[0].recipe);
      const hint=items.length>1?items[0].name:'Fewer than two meals left';
      return `<label><span><strong>${slots[i]}</strong><small>${hint}</small></span><input type="checkbox" aria-label="${slots[i]}" ${same?'checked':''} ${items.length<2?'disabled':''}></label>`;
    });
    edit('Repeat meals',`<h3>${label}</h3><p>Choose which meals to repeat each day. Uncheck a meal to restore the varied menu.</p>${controls.join('')}<p>Prepared meals stay as they are.</p>`,()=>{
      const changes=Array.from(editor.querySelectorAll('input')).flatMap((box,i)=>{
        if(box.checked===box.defaultChecked) return [];
        return groups[i].map(item=>[item.id,box.checked?groups[i][0].recipe:item.original]);
      });
      return Object.fromEntries(changes);
    });
  };
  function chooseDish(item) {
    const {pending}=session(length);
    const sameDay=pending.filter(m=>m.day===item.day);
    const sameSlot=pending.filter(m=>m.slot===item.slot);
    const scopes=[['This meal only',[item]]];
    const mains=sameDay.filter(m=>m.slot!=='Breakfast');
    if(item.slot!=='Breakfast' && mains.length===2) scopes.push(['Lunch & dinner this day',mains]);
    if(sameDay.length>1) scopes.push([sameDay.length===3?'All meals this day':'Remaining meals this day',sameDay]);
    if(sameSlot.length>1) scopes.push([`Every ${item.slot.toLowerCase()} in this session`,sameSlot]);
    const options=Array.from(new Set([item.recipe,...menu[slots.indexOf(item.slot)],...recipes]));
    const dishes=options.map(r=>`<button class="choice"><img alt="" src="${r.photo}">${r.name}</button>`);
    let recipe=item.recipe;
    let targets=[item];
    edit('Choose a dish',`<p>${date(item.day)} · ${item.at} ${item.slot}</p><div id="choices">${dishes.join('')}</div><h3>Use for</h3><div id="scope">${scopes.map(([name])=>`<button class="choice">${name}</button>`).join('')}</div>`,()=>Object.fromEntries(targets.map(m=>[m.id,recipe])));
    function select(id,change) {
      const buttons=Array.from(el(id).children);
      buttons.forEach((button,i)=>{
        button.setAttribute('aria-pressed',i===0);
        button.onclick=()=>{
          buttons.forEach(b=>b.setAttribute('aria-pressed',b===button));
          change(i);
        };
      });
    }
    select('choices',i=>recipe=options[i]);
    select('scope',i=>targets=scopes[i][1]);
  }
  const detail=el('detail');
  const plan=document.querySelector('body>main');
  const planHeader=document.querySelector('body>header');
  const nav=Array.from(document.querySelectorAll('nav[aria-label="Primary"] a'));
  const tabNames=['Plan','Shopping'];
  const android=Boolean(nav[0].querySelector('div'));
  const tabStyle=nav[1].className;
  nav.forEach(link=>{
    link.className=tabStyle;
    const icon=link.querySelector('.material-symbols-outlined');
    if(link.querySelector('div')) link.firstElementChild.replaceWith(icon);
    icon.classList.remove('text-on-secondary-container');
    if(android) link.classList.add('material-tab');
  });
  const without=(obj,key)=>Object.fromEntries(Object.entries(obj).filter(([k])=>k!==key));
  const duration=n=>n<60?`${n} min`:[`${Math.floor(n/60)} hr`,n%60?`${n%60} min`:''].join(' ').trim();
  const profileButton=`<button class="profile-link" aria-label="Profile"><svg width="27" height="27" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="9.5" r="3"/><path d="M5.5 19c1.8-6 11.2-6 13 0"/></svg></button>`;
  el('adjust').insertAdjacentHTML('afterend',profileButton);
  planHeader.querySelector('.profile-link').onclick=()=>openProfile();

  function prepStats(entries){
    const weeks=new Set(entries.map(entry=>entry.week));
    const dishes=new Set(entries.map(entry=>entry.name));

    return {count:entries.length,dishes:dishes.size,weeks:weeks.size};
  }

  function openProfile(example=false){
    const profile=el('profile');
    const {count,dishes,weeks}=example?{count:24,dishes:8,weeks:4}:prepStats(Object.values(activity));
    const milestone=[100,50,21,10,3].find(n=>count>=n);
    const achievement=milestone?`Your first ${milestone} meals`:'Your first meal';
    const stats=`<h2><span id="meal-count">${count}</span> ${count===1?'meal':'meals'} prepared</h2>
      <p>${dishes} ${dishes===1?'recipe':'recipes'} · ${weeks} ${weeks===1?'week':'weeks'} with prep</p>
      <section><h3>Latest milestone</h3><strong>${achievement}</strong></section>`;
    const empty=`<h2>Your prep history</h2><p>Pack your first meal and your stats will appear here automatically.</p>`;

    profile.innerHTML=`<header><button id="profile-back" aria-label="Back"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><h1 id="profile-title" tabindex="-1" autofocus>Profile</h1>${example?'<span>Example history</span>':''}</header>
      <img src="assets/steps/storage.webp" alt="">
      ${count?stats:empty}
      <button class="profile-row" id="household">Household <span>${householdSummary()} ›</span></button>
      <button class="profile-row" id="frequency">Cooking frequency <span>${frequency[usual]} ›</span></button>
      <button class="profile-row" id="subscription">Family plan <span>${subscriptionSummary()} ›</span></button>
      <small>${example?'Example only. Your own history stays separate.':historyStatus()}</small>`;
    el('profile-back').onclick=()=>profile.close();
    el('frequency').onclick=cookingFrequency;
    el('household').onclick=()=>householdSheet();
    el('subscription').onclick=paywall;
    profile.showModal();
    profile.scrollTop=0;
  }

  function historyStatus(){
    return activitySaved?'Prep history is saved in this browser.':'Storage unavailable. History is temporary.';
  }

  function householdSummary(){
    return household.length===1?'1 person':`${household.length} people`;
  }

  function subscriptionSummary(){
    const status=locked()?{state:'expired'}:Billing.status(preferences);
    if(status.state==='active') return `${Billing.PLANS[status.plan].name} · ${householdSummary()}`;

    return status.state==='trial'?`Free trial · ${status.daysLeft} ${status.daysLeft===1?'day':'days'} left`:'Trial ended';
  }

  function refreshProfileRows(){
    el('household')?.querySelector('span').replaceChildren(`${householdSummary()} ›`);
    el('subscription')?.querySelector('span').replaceChildren(`${subscriptionSummary()} ›`);
  }

  function householdSheet(draft=household){
    const options=(labels,value)=>Object.entries(labels).map(([key,label])=>`<option value="${key}" ${key===value?'selected':''}>${label}</option>`).join('');
    const limitChecks=limits=>Object.entries(Household.DIETARY_LIMITS).map(([key,label])=>`<label class="limit-check"><input type="checkbox" name="limit" value="${key}" ${limits?.includes(key)?'checked':''}>${label}</label>`).join('');
    const people=draft.map((person,i)=>{
      const ageGroup=person.ageGroup||'adult';
      const adult=ageGroup==='adult';
      let note='';
      if(ageGroup==='toddler') note='<p class="person-note">No added salt, spice or adult sweeteners — split step added automatically.</p>';
      else if(!adult) note='<p class="person-note">Kid-sized portions with milder seasoning.</p>';

      return `<fieldset class="person"><legend>Person ${i+1}</legend>
      <label class="feedback-note">Name<input name="name" maxlength="20" autocomplete="off" value="${escapeHtml(person.name)}"></label>
      <label class="feedback-note">Age group<select name="ageGroup">${options(Household.AGE_GROUPS,ageGroup)}</select></label>
      ${adult?`<label class="feedback-note">Portion size for<select name="sex">${options(Household.SEXES,person.sex||'man')}</select></label>
      <label class="feedback-note">Goal<select name="goal">${options(Household.GOALS,person.goal||'maintain')}</select></label>`:note}
      <div class="limit-checks" role="group" aria-label="Dietary limits">${limitChecks(person.limits)}</div>
      ${draft.length>1?`<button class="choice remove-person" value="${i}">Remove ${escapeHtml(person.name)||'person'}</button>`:''}</fieldset>`;
    });
    const read=()=>Array.from(detail.querySelectorAll('.person'),field=>{
      const ageGroup=field.querySelector('[name=ageGroup]').value;
      const limits=Array.from(field.querySelectorAll('[name=limit]:checked'),input=>input.value);
      const name=field.querySelector('[name=name]').value;

      if(ageGroup!=='adult') return {name,ageGroup,limits};
      return {
        name,ageGroup,limits,
        sex:field.querySelector('[name=sex]')?.value||'man',
        goal:field.querySelector('[name=goal]')?.value||'maintain'
      };
    });
    sheetView('Household',`<p>One cook session for everyone. Dietary swaps and kid pull-out steps happen automatically, and the shopping list covers all of them.</p>
      ${people.join('')}${draft.length<Household.MAX_MEMBERS?'<button class="choice" id="add-person">Add person</button>':''}
      <p>Your Family plan covers everyone here: ${draft.length} of ${Household.MAX_MEMBERS} places used, at no extra cost. Meals you’ve already packed stay as they are.</p>`,'Save',()=>{
        household=Household.members(read());
        savePreferences({household});
        adaptPlan();
        refreshPlan();
        refreshProfileRows();
      });
    detail.querySelectorAll('[name=ageGroup]').forEach(select=>select.onchange=()=>householdSheet(read()));
    el('add-person')?.addEventListener('click',()=>householdSheet([...read(),{name:'',ageGroup:'adult',sex:'woman',goal:'maintain',limits:[]}]));
    detail.querySelectorAll('.remove-person').forEach(button=>button.onclick=()=>householdSheet(read().filter((_,i)=>i!==Number(button.value))));
  }

  function paywall(){
    const status=locked()?{state:'expired'}:Billing.status(preferences);
    const store=android?'Google Play':'the App Store';
    const intro={
      expired:'Your free trial has ended. Packed meals, recipes and your shopping list stay available.',
      trial:`${status.daysLeft} ${status.daysLeft===1?'day':'days'} left in your free trial. No payment until it ends.`,
      active:`You’re on the Family plan, billed ${Billing.PLANS[status.plan]?.name.toLowerCase()}.`
    }[status.state];
    const free=Household.MAX_MEMBERS-household.length;
    const places=free?`${free} ${free===1?'place':'places'} free · add anyone at home at no extra cost`:'All places in use';
    const covered=household.map((person,i)=>`<div class="qty"><span>${escapeHtml(person.name)}</span><small>${i?'Member':'Plan manager'}</small></div>`).join('');
    const plans=Object.entries(Billing.PLANS).map(([id,plan],i)=>`<button class="choice" value="${id}" aria-pressed="${i===0}"><span><strong>Family ${plan.name.toLowerCase()} · ${plan.price}</strong><small>${plan.detail}</small></span></button>`).join('');
    let choice=Object.keys(Billing.PLANS)[0];
    sheetView(status.state==='expired'?'Continue with the Family plan':'Family plan',`<p>${intro}</p>
      <h3>One plan for up to ${Household.MAX_MEMBERS} people at home</h3>
      <ul class="benefits"><li>One payment covers everyone</li><li>Each person gets portions for their own goal</li><li>One shared menu, shopping list and prep session</li></ul>
      <h3>Who’s covered</h3>${covered}<button class="choice" id="manage-household">${places} ›</button>
      ${status.state==='active'?'':plans}
      <p>The price stays the same for 1 to ${Household.MAX_MEMBERS} people. Sample prices. Cancel anytime in ${store}.</p>`,status.state==='active'?'Done':'Start Family plan',()=>{
        if(status.state==='active') return;
        previewExpired=false;
        savePreferences({plan:choice});
        refreshProfileRows();
      });
    el('manage-household').onclick=()=>householdSheet();
    const options=detail.querySelectorAll('button.choice[value]');
    options.forEach(button=>button.onclick=()=>{
      choice=button.value;
      options.forEach(b=>b.setAttribute('aria-pressed',b===button));
    });
  }

  function cookingFrequency(){
    sheetView('Cooking frequency',`<p>Choose your usual schedule. Your current menu stays the same.</p>${[1,3,7].map(count=>`<button class="choice" value="${count}" aria-pressed="${count===usual}">${frequency[count]}</button>`).join('')}`);
    detail.querySelectorAll('.choice').forEach(button=>button.onclick=()=>{
      usual=Number(button.value);
      savePreferences({frequency:usual});
      el('frequency').querySelector('span').textContent=`${frequency[usual]} ›`;
      detail.close();
    });
  }

  function sheetView(title,content,action='',handler=null){
    detail.innerHTML=`<header><h2 id="detail-title">${title}</h2><button aria-label="Close" id="close-detail">×</button></header><section>${content}</section>${action?`<footer><button class="prep-btn" id="detail-action">${action}</button></footer>`:''}`;
    el('close-detail').onclick=()=>detail.close();
    if(action) el('detail-action').onclick=()=>{detail.close();handler?.()};
    if(!detail.open) detail.showModal();
    detail.scrollTop=0;
  }
  function switchTab(name){
    currentTab=name;
    plan.hidden=planHeader.hidden=name!=='Plan';
    el('prep-row').hidden=name!=='Plan';
    el('shopping').hidden=name!=='Shopping';
    nav.forEach((link,i)=>{
      link.setAttribute('aria-label',tabNames[i]);
      link.removeAttribute('aria-current');
      if(name===tabNames[i]) link.setAttribute('aria-current','page');
      link.onclick=e=>{e.preventDefault();switchTab(tabNames[i])};
    });
    refreshPlan();
    window.scrollTo(0,0);
  }
  function openMenu(){
    if(active) return resume();
    preview(length);
    if(!dialog.open) dialog.showModal();
  }
  function swap(item){
    if(active) return resume();
    if(!session(length).pending.some(m=>m.id===item.id)) days[item.day%7].click();
    if(!dialog.open) openMenu();
    chooseDish(item);
  }
  function trackBadges(item){
    const tags=[...(item.dietTags||[])];
    const checkpoint=Household.splitCheckpointFor(item.recipe||item,household);
    if(checkpoint) tags.push(checkpoint.tag);
    if(!tags.length) return '';

    return `<div class="track-badges">${tags.map(tag=>`<span class="track-pill${tag.startsWith('Kid')?' split-pill':''}">${escapeHtml(tag)}</span>`).join('')}</div>`;
  }

  function showRecipe(item,message=''){
    const snackOnly=item.kind==='snack';
    const editable=!item.done && item.id && !active;
    const checkpoint=item.recipe?Household.splitCheckpointFor(item.recipe,household):null;
    const separate=item.recipe?Household.separateNoteFor(item.recipe):'';
    const steps=[item.prep,...item.cook.map(step=>step[1]),...(checkpoint?[checkpoint.text]:[]),item.pack,...(separate?[separate]:[]),item.serve];
    const context=`${item.slot} · ${item.at} · `;
    const photo=recipePhoto(item);
    const notes=(item.dietNotes||[]).map(note=>`<p class="diet-note">${escapeHtml(note)}</p>`).join('');
    const body=`<img class="dish" alt="${item.name}" src="${photo}"><div class="between"><p>${context}${item.time} min · ${boxes(1)}</p>${editable?'<button id="swap">Swap meal</button>':''}</div>
      ${trackBadges(item)}${notes}
      ${item.done?`<h3>Prepared · ${packed[item.id]?.location||'Ready'}</h3><p>${item.serve}</p>`:''}
      ${snackOnly?'':'<div class="recipe-actions"><button id="recipe-feedback">Feedback</button><button id="recipe-amounts">Edit ingredients</button></div><p role="status" id="recipe-status"></p>'}
      <h3>Ingredients</h3>${quantityRows(item.ingredients)}${perPerson(item)}
      <h3>How to make it</h3><ol>${steps.map(step=>`<li>${step}</li>`).join('')}</ol>`;
    if(snackOnly) return sheetView(item.name,body,'Done');

    sheetView(item.name,body,menuAction(),showTotals);
    const back=status=>showRecipe(meals(item.day).find(m=>m.id===item.id),status);
    el('recipe-status').textContent=message;
    el('recipe-feedback').onclick=()=>feedback(null,item,back);
    el('recipe-amounts').onclick=()=>adjustAmounts(item.recipe,back);
    if(editable) el('swap').onclick=()=>{detail.close();swap(item)};
  }
  function perPerson(item){
    if(household.length<2||!item.recipe) return '';

    const base=Household.applyDietary(personalized(item.recipe,item.edits).ingredients,household).ingredients;
    const rows=Household.shares(base,household).map(({person,ingredients})=>`<h4>${escapeHtml(person.name)} · ${escapeHtml(Household.describe(person))}</h4>${quantityRows(ingredients)}`);

    return `<details><summary>Portion per person</summary>${rows.join('')}</details>`;
  }
  function menuAction(){
    if(active) return 'Resume prep';
    return session(length).pending.length?'Prep whole menu':'View menu';
  }
  const recipePhoto=r=>r.kind==='snack'||r.photo.endsWith('.webp')?r.photo:`assets/steps/${visuals[r.name].at(-2)}.webp`;
  const snackRow=document.querySelectorAll('article')[3];
  snackRow.querySelector('a').onclick=e=>{e.preventDefault();showRecipe(snack)};
  snackRow.querySelector('button').remove();
  snackRow.querySelector('p').textContent=`${snack.at} · Snack`;
  mealRows[2].before(snackRow);
  snackRow.querySelector('p:last-child').textContent='Make fresh · Outside prep';
  function sessionOptions(){
    if(!active) return openMenu();
    const done=active.pending.filter(m=>prepared.includes(m.id)).length;
    sheetView('Session options',`<p>${done} of ${active.pending.length} portions packed. Ending this session keeps packed meals and clears the current step and timers.</p><button class="choice" id="end-session">End session & edit menu</button>`,'Resume prep',resume);
    el('end-session').onclick=()=>{active=null;detail.close();openMenu()};
  }
  el('adjust').onclick=sessionOptions;
  function shoppingRange(){
    sheetView('Shopping period',`<p>Shopping and prep use the same menu.</p>${[1,3,7].map((n,i)=>`<button class="choice" value="${n}" aria-pressed="${length===n}">${['1 day','3 days','Whole week'][i]} · ${session(n).label}</button>`).join('')}`);
    detail.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{length=Number(b.value);detail.close();refreshPlan()});
  }
  const remaining=(name,n)=>Math.max(0,n-(home[name]||0)-(bought[name]||0));

  function applyStock(extra){
    const warning=saveStock(extra);
    adaptPlan();
    refreshPlan();

    return warning;
  }

  function receiptSheet(){
    sheetView('Scan receipt',`<p>Take a photo or choose one. We’ll add recognized groceries with clear quantities, including extras. The photo stays on this device.</p>
      <button id="photo" class="prep-btn">Choose receipt photo</button><input id="receipt-file" type="file" accept="image/*" hidden>
      <p role="status" id="scan-status"></p>
      <details><summary>Paste receipt text</summary><textarea id="receipt-text" aria-label="Receipt text" rows="4" maxlength="15000" placeholder="Chicken breast 1 kg&#10;Spinach 250 g"></textarea><button class="choice" id="import-text">Add groceries</button></details>`);
    const input=el('receipt-file');
    const status=el('scan-status');
    const photo=el('photo');
    const paste=el('import-text');
    const scan=async file=>{
      photo.disabled=paste.disabled=true;
      status.textContent='Reading receipt…';
      try{
        const text=file?await readPhoto(file):el('receipt-text').value;
        const {items}=Kitchen.parseReceipt(text,catalog);
        const normalized=text.toLowerCase().split(SPACE_REGEX).join('');
        const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(normalized));
        const id=Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
        if(!detail.open||!status.isConnected) return;
        if(!Object.keys(items).length){
          status.textContent='No clear matches. Use a sharper photo or paste item names with sizes, like “Milk 1 L”.';
          return;
        }
        if(preferences.receipts?.includes(id)){
          status.textContent='Already added. Your groceries haven’t changed.';
          return;
        }
        addReceipt(items,id);
      }catch{
        status.textContent='Couldn’t read this receipt. Check your connection, try another photo or paste the text.';
      }finally{
        photo.disabled=paste.disabled=false;
        input.value='';
      }
    };
    photo.onclick=()=>input.click();
    input.onchange=()=>{if(input.files[0]) scan(input.files[0])};
    paste.onclick=()=>scan();
  }

  const SPACE_REGEX=/\s+/g;
  async function readPhoto(file){
    const {default:ocr}=await import('https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.esm.min.js');
    const worker=await ocr.createWorker('eng');
    try{
      await worker.setParameters({tessedit_pageseg_mode:ocr.PSM.SINGLE_BLOCK});
      const {data}=await worker.recognize(file,{}, {blocks:true});

      return data.blocks.flatMap(block=>block.paragraphs.flatMap(p=>p.lines)).filter(line=>line.confidence>=75).map(line=>line.text).join('\n');
    }finally{
      await worker.terminate();
    }
  }

  function addReceipt(items,id){
    const receipts=preferences.receipts||[];
    const before={bought,checked,spentChecks,purchasedAt,fixed};
    const required=totals((active||session(length)).pending.filter(m=>!prepared.includes(m.id)));
    keepMenu();
    ({bought,checked}=Kitchen.combinePurchases(bought,recentChecks(checked),items,recentChecks(spentChecks)));
    spentChecks=Object.fromEntries(Object.entries(spentChecks).filter(([name])=>!items[name]));
    purchasedAt={...purchasedAt,...stockDates(items)};
    const warning=applyStock({receipts:[...receipts.slice(-99),id]});
    const rows=Object.entries(items).map(([name,n])=>`<div class="qty"><span>${name}${required[name]?'':'<small>Outside this menu</small>'}</span><b>${amount(name,n)}</b></div>`);
    sheetView('Groceries added',`<p role="status">${warning||'Only the items below were matched. Extras count toward future menus.'}</p>${rows.join('')}<button class="choice" id="undo-receipt">Undo receipt</button>`,'Done');
    el('undo-receipt').onclick=()=>{
      ({bought,checked,spentChecks,purchasedAt,fixed}=before);
      applyStock({receipts,fixed:recipeNames(fixed)});
      detail.close();
    };
  }

  function breakdown(name,n,items){
    const used=items.filter(m=>m.ingredients[name]);
    const row=(label,num)=>`<div class="qty"><span>${label}</span><b>${amount(name,num)}</b></div>`;
    const input=(label,id,value)=>`<label class="qty">${label}<input id="${id}" type="number" min="0" max="999999" step="1" required inputmode="numeric" value="${value||0}"> ${catalog[name]}</label>`;
    sheetView(name,`${row('Needed for prep',n)}${input('Already at home','at-home',home[name])}${input('Bought','bought',bought[name])}
      <div class="qty"><strong>Still to buy</strong><b id="needed"></b></div><div class="qty" id="extra"><span>Left after prep · estimate</span><b></b></div>
      ${used.length?'<h3>Used in</h3>':'<p>Not needed for this menu.</p>'}${used.map(m=>row(`${date(m.day)} · ${m.name}`,m.ingredients[name])).join('')}`,'Save',()=>{
        keepMenu();
        if(el('at-home').valueAsNumber!==(home[name]||0)){
          home={...home,[name]:el('at-home').valueAsNumber};
          homeAt={...homeAt,[name]:Date.now()};
        }
        if(el('bought').valueAsNumber!==(bought[name]||0)){
          bought={...bought,[name]:el('bought').valueAsNumber};
          purchasedAt={...purchasedAt,[name]:Date.now()};
          checked=without(checked,name);
          spentChecks=without(spentChecks,name);
        }
        applyStock();
      });
    const fields=[el('at-home'),el('bought')];
    const recalculate=()=>{
      el('detail-action').disabled=fields.some(field=>!field.validity.valid);
      const balance=fields.reduce((sum,field)=>sum+Number(field.value),0)-n;
      el('needed').textContent=amount(name,Math.max(0,-balance));
      el('extra').hidden=balance<=0;
      el('extra').querySelector('b').textContent=amount(name,balance);
    };
    fields.forEach(field=>field.oninput=recalculate);
    recalculate();
  }
  function renderShopping(){
    const {pending,label}=active||session(length);
    const items=pending.filter(m=>!prepared.includes(m.id));
    const required=totals(items);
    const list=Object.entries(aisles).map(([category,names])=>{
      const rows=names.filter(name=>required[name]).map(name=>shoppingRow(name,required[name]));
      return rows.length?`<h2>${category}</h2>${rows.join('')}`:'';
    }).join('');
    const ticked=new Set(extras().filter(item=>item.checked).map(item=>item.name));
    const saved=Object.keys(catalog).filter(name=>(bought[name]||home[name])&&!required[name]&&!ticked.has(name));
    const left=Object.entries(required).filter(([key,n])=>remaining(key,n)>0).length+extras().filter(item=>!item.checked).length;
    el('shopping').innerHTML=`<header><h1>Shopping</h1><button id="period">${label} ⌄</button>${profileButton}</header>
      <div class="between shopping-summary"><span>${left?`${left} items left`:'List complete'} · ${boxes(items.length)}</span><button class="prep-btn" id="shop-prep">${menuAction()}</button></div>
      <button id="scan-receipt"><svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true"><path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5M7 9h10M7 12h10M7 15h6"/></svg>Scan receipt</button>
      ${list||'<p>All meals prepared. Choose another period to shop.</p>'}
      ${saved.length?`<h2>On hand · outside this menu</h2>${saved.map(name=>shoppingRow(name,0)).join('')}`:''}
      <h2>Your extras</h2>${extras().map(extraRow).join('')}<button id="add-extra">+ Add an item</button>`;
    el('add-extra').onclick=extraSheet;
    el('shopping').querySelectorAll('.extra input').forEach(box=>box.onchange=()=>toggleExtra(Number(box.dataset.index),box.checked));
    el('shopping').querySelectorAll('.remove-extra').forEach(button=>button.onclick=()=>removeExtra(Number(button.dataset.index)));
    el('scan-receipt').onclick=receiptSheet;
    el('period').onclick=active?sessionOptions:shoppingRange;
    el('shop-prep').onclick=showTotals;
    el('shopping').querySelector('.profile-link').onclick=()=>openProfile();
    el('shopping').querySelectorAll('.grocery:not(.extra)').forEach(row=>{
      const name=row.dataset.name;
      const n=required[name]||0;
      row.querySelector('button').onclick=()=>breakdown(name,n,items);
      row.querySelector('input').onchange=e=>{
        keepMenu();
        if(e.target.checked){
          const extra=remaining(name,n);
          spentChecks=recentChecks(spentChecks);
          checked={...checked,[name]:(recentChecks(checked)[name]||0)+extra};
          bought={...bought,[name]:(bought[name]||0)+extra};
          purchasedAt={...purchasedAt,[name]:Date.now()};
        }else{
          bought={...bought,[name]:Math.max(0,bought[name]-checked[name])};
          checked=without(checked,name);
        }
        applyStock();
        el('shopping').querySelector(`[data-name="${name}"] input`)?.focus({preventScroll:true});
      };
    });
  }
  const extras=()=>Array.isArray(preferences.extras)?preferences.extras.filter(item=>item&&typeof item.name==='string'):[];

  function extraRow(item,i){
    const stocked=catalog[item.name]&&Number.isInteger(item.amount);
    const note=item.checked?'added to your kitchen':'counts as at home once ticked';
    const hint=stocked?`<small>${amount(item.name,item.amount)} · ${note}</small>`:'';

    return `<div class="grocery extra"><label><input type="checkbox" data-index="${i}" aria-label="${escapeHtml(item.name)}" ${item.checked?'checked':''}></label><span class="extra-name"><span>${escapeHtml(item.name)}</span>${hint}</span><button class="remove-extra" data-index="${i}" aria-label="Remove ${escapeHtml(item.name)}">×</button></div>`;
  }

  function saveExtras(list){
    applyStock({extras:list});
  }

  function toggleExtra(index,isChecked){
    const item=extras()[index];
    if(catalog[item.name]&&Number.isInteger(item.amount)){
      const change=isChecked?item.amount:-item.amount;
      bought={...bought,[item.name]:Math.max(0,(bought[item.name]||0)+change)};
      purchasedAt={...purchasedAt,[item.name]:Date.now()};
    }
    saveExtras(extras().map((entry,i)=>i===index?{...entry,checked:isChecked}:entry));
  }

  function removeExtra(index){
    saveExtras(extras().filter((_,i)=>i!==index));
  }

  function extraSheet(){
    sheetView('Add an item',`<p>Snacks, coffee or anything else you need. Add a size, like “Banana 3 pcs”, and we’ll count it as at home once you tick it.</p>
      <label class="feedback-note">Item<input id="extra-name" maxlength="40" autocomplete="off" list="catalog-names" placeholder="Dark chocolate"></label>
      <datalist id="catalog-names">${Object.keys(catalog).map(name=>`<option value="${name}">`).join('')}</datalist>`,'Add',()=>{
        const text=el('extra-name').value.trim();
        const matches=Object.entries(Kitchen.parseReceipt(text,catalog).items);
        const item=matches.length===1?{name:matches[0][0],amount:matches[0][1]}:{name:text};
        saveExtras([...extras(),{...item,checked:false}]);
      });
    const input=el('extra-name');
    const action=el('detail-action');
    action.disabled=true;
    input.oninput=()=>action.disabled=!input.value.trim();
    input.focus();
  }

  function shoppingRow(name,n){
    const need=remaining(name,n);
    const complete=need===0;
    const stock=(home[name]||0)+(bought[name]||0);
    const hint=stock&&!checked[name]?`Est. ${amount(name,stock)} on hand`:'';
    return `<div class="grocery" data-name="${name}"><label><input type="checkbox" aria-label="${name}" ${complete?'checked':''} ${complete&&!checked[name]?'disabled':''}></label><button><span><span>${name}</span>${hint?`<small>${hint}</small>`:''}</span><b>${amount(name,need||n||stock)}</b>›</button></div>`;
  }
  function panel(title,exit,onExit,content,action,next){
    dialog.classList.remove('reel');
    ['summary','meals','storage','ranges'].forEach(id=>el(id).hidden=true);
    el('prep-heading').textContent=title;
    el('dismiss').textContent=exit;
    el('dismiss').setAttribute('aria-label',exit);
    el('dismiss').onclick=onExit;
    dialog.classList.add('guide');
    editor.hidden=false;
    editor.innerHTML=content;
    editor.parentElement.scrollTop=0;
    primary.textContent=action;
    primary.disabled=false;
    primary.onclick=next;
    el('prev').hidden=true;
    if(!dialog.open) dialog.showModal();
    dialog.scrollTop=0;
    el('prep-heading').tabIndex=-1;
    el('prep-heading').focus({preventScroll:true});
  }
  function showTotals(){
    if(active) return resume();
    if(locked()) return paywall();
    const data=session(length);
    const {pending,label,minutes}=data;
    if(!pending.length) return openMenu();
    const ingredients=totals(pending);
    const groups=batches(pending);
    panel('Whole menu','Menu',openMenu,`<p>${label} · ${boxes(pending.length)} · ~${duration(minutes)}</p>
      <div class="strip">${groups.slice(0,3).map(([m])=>`<img alt="${m.name}" src="${m.photo}">`).join('')}</div>
      <h3>Gather your ingredients</h3><p>Totals for ${groups.length} ${groups.length===1?'dish':'dishes'}. Prep, cook and pack each batch before moving on.</p>
      ${quantityRows(ingredients)}<p>Sample quantities and times. Use packet directions and check doneness as you cook.</p>`, 'Start prep',()=>{
      startGuide(data);
    });
  }
  function startGuide(data,flow='prep'){
    const steps=buildSteps(batches(data.pending));
    const targets={
      prep:0,
      split:Math.max(0,steps.findIndex(step=>step.phase==='Split')),
      cook:steps.findIndex(step=>step.timer),
      pack:steps.findIndex(step=>step.phase==='Pack' && step.group[0].kind==='rice'),
      storage:steps.length
    };
    const index=Math.max(0,targets[flow]);
    active={...data,index,steps,timers:{}};
    // A deep link should resume with the same packed meals as a full walkthrough.
    steps.slice(0,index).filter(step=>step.phase==='Pack').forEach(step=>finishBatch(step.group,true));
    resume();
  }
  function locationFor(item,start){
    if(item.kind==='fruit') return 'Freezer · fruit';
    if(item.kind==='dry') return 'Cupboard · freeze berries';
    const short=['rice','seafood'].includes(item.kind);
    const freeze=item.day-start>=(short?1:2);
    const place=freeze?'Freezer':'Fridge';
    if(item.kind==='wrap'||item.kind==='eggs') return `${place} · filling only`;
    return place;
  }
  const visuals={
    'Overnight protein oats':['Mix the oats','mix-oats','jar-oats'],
    'Egg & spinach toast':['Rinse the spinach','rinse-spinach','wilt-spinach','pack-spinach'],
    'Oat pancakes':['Blend the batter','blend-batter','cook-pancakes','pack-pancakes'],
    'Blueberry banana smoothie':['Slice the banana','cut-blueberries','bag-blueberries'],
    'Breakfast potatoes':['Dice the vegetables','dice-potatoes','roast-potatoes','pack-potatoes'],
    'Bread omelette':['Dice the filling','dice-pepper','fry-pepper','pack-pepper'],
    'Pineapple smoothie':['Chop the fruit','cut-pineapple','bag-pineapple'],
    'Chicken rice bowl':['Slice the chicken','slice-chicken','simmer-rice','sear-chicken','pack-rice'],
    'Chicken wrap':['Slice the chicken','slice-wrap','cook-wrap','pack-wrap'],
    'Pesto pasta':['Grate the Parmesan','grate-pesto','boil-pesto','stir-pesto','pack-pesto'],
    'Chickpea tagine':['Dice the vegetables','prep-tagine','fry-tagine','simmer-tagine','pack-tagine'],
    'Falafel wrap':['Set aside the wraps','prep-falafel','heat-falafel','pack-falafel'],
    'Chicken biryani':['Slice the onion','prep-biryani','brown-biryani','fold-biryani','pack-biryani'],
    'Chicken enchiladas':['Grate the cheddar','prep-enchiladas','cook-enchiladas','bake-enchiladas','pack-enchiladas'],
    'Beef and broccoli stir-fry':['Cut the broccoli','cut-broccoli','sear-beef','fry-broccoli','pack-beef'],
    'Thai green curry':['Slice the pepper','slice-curry','simmer-green','pack-green'],
    'Chicken Alfredo':['Grate the Parmesan','prep-alfredo','boil-alfredo','stir-alfredo','pack-alfredo'],
    'Vegetable stir-fry':['Slice the vegetables','prep-noodles','fry-noodles','pack-noodles'],
    'Butter chicken':['Dice the chicken','prep-butter','simmer-butter','pack-butter'],
    'Shrimp curry':['Dice the onion','dice-onion','stir-shrimp','cook-shrimp','pack-shrimp'],
    'Teriyaki chicken':['Trim the broccoli','prep-teriyaki','fry-teriyaki','glaze-teriyaki','pack-teriyaki']
  };
  function buildSteps(groups){
    const setup={phase:'Set up',photo:'setup',title:'Get your kitchen ready',text:'Wash your hands. Set out a thermometer and separate boards for meat and produce. Keep perishables cold.'};
    const labels={phase:'Prepare',photo:'labels',title:'Label your containers',text:'Use one shallow box per portion. Add the dish, date and meal time to each label.'};
    const steps=groups.flatMap((group,i)=>{
      const item=group[0];
      const [title,...photos]=visuals[item.name];
      const prep={phase:'Prepare',title:item.prepTitle||title,text:item.prep};
      const cook=item.cook.map(([title,text,timer],j)=>({phase:'Cook',title,text,timer,photo:photos[j+1]}));
      const checkpoint=Household.splitCheckpointFor(item.recipe||item,household);
      const split=checkpoint?[{phase:'Split',title:checkpoint.title,text:checkpoint.text,splitTag:checkpoint.tag,photo:photos[Math.min(1,photos.length-1)]}]:[];
      const separate=Household.separateNoteFor(item.recipe||item);
      const packText=separate&&!item.pack.includes('separately')?`${item.pack} ${separate}`:item.pack;
      const store={phase:'Pack',title:`Pack ${boxes(group.length)}`,text:packText,photo:photos.at(-1)};

      return [{...prep,photo:photos[0]},...split,...cook,store].map(step=>({...step,group,batch:i+1,total:groups.length}));
    });
    return [setup,labels,...steps];
  }
  function labelsFor(items){
    const kidWindow=Household.hasKid(household);
    return items.map(m=>{
      const cooked=!['fruit','dry'].includes(m.kind);
      const people=household.length>1?`<small class="label-people">${household.map(p=>{
        const tags=Household.memberTags(p,kidWindow&&cooked);
        return `${escapeHtml(p.name)}${tags.length?` <span class="label-tag">${escapeHtml(tags.join(' · '))}</span>`:''}`;
      }).join(' · ')}</small>`:'';
      const place=locationFor(m,active.rows[0].day);

      return `<div class="stored"><div>${date(m.day)} · ${m.at} ${m.slot}<strong>${m.name}</strong></div><b>${place}</b></div>${people}`;
    }).join('');
  }
  const storageAdvice='Refrigerate at 4°C or below within 2 hours, or 1 hour above 32°C. Cool rice within 1 hour. Freeze later portions promptly at −18°C.';
  const stepPhoto=step=>`assets/steps/${step.photo}.webp`;

  const actionIcons={
    helpful:'<path d="M12 21S2 15 2 8.5a5.5 5.5 0 0 1 10-3.1A5.5 5.5 0 0 1 22 8.5C22 15 12 21 12 21Z"/>',
    feedback:'<path d="M21.5 11c0 5-4.3 8.5-9.5 8.5-1.3 0-2.5-.2-3.6-.6L3 21l1.5-4.8a8 8 0 0 1-2-5.2c0-4.8 4.3-8.5 9.5-8.5s9.5 3.7 9.5 8.5Z"/><path d="M8 11h.1m3.9 0h.1m3.9 0h.1" stroke-width="2.6"/>',
    'adjust-amounts':'<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>'
  };

  function stepActions(step){
    const button=(id,label)=>`<button id="${id}"><svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${actionIcons[id]}</svg>${label}</button>`;
    return `<div class="action-area"><div id="step-status" role="status"></div><div class="step-actions" role="group" aria-label="Step actions">
      ${button('helpful','Helpful')}${button('feedback','Feedback')}${step.group?button('adjust-amounts','Amounts'):''}
    </div></div>`;
  }

  function updateActions(){
    if(!active||!el('helpful')) return;
    const step=active.steps[active.index];
    const saved=preferences[step.photo];
    const dish=preferences[step.group?.[0].name];
    el('helpful').setAttribute('aria-pressed',Boolean(saved?.helpful));
    const hasFeedback=Boolean(saved?.note||saved?.tag||dish?.note||dish?.tag);
    el('feedback').classList.toggle('saved',hasFeedback);
    el('feedback').setAttribute('aria-label',hasFeedback?'Feedback, saved':'Feedback');
    el('adjust-amounts')?.classList.toggle('saved',Boolean(dish?.amounts||dish?.swaps));
  }

  function feedback(step,dish=step?.group?.[0],back){
    const scopes=[
      step&&{key:step.photo,title:step.title,tags:['Unclear','Too difficult','Took longer','Took less time','Worked well']},
      dish&&{key:dish.name,title:dish.name,tags:['Too much','Too little','Loved the taste','Not for me','Cook again','Swap or remove']}
    ].filter(Boolean);
    let drafts=scopes.map(({key})=>preferences[key]||{});
    const tabs=scopes.length===2?'<div class="feedback-tabs"><button>Step</button><button>Recipe</button></div>':'';
    sheetView('Feedback',`${tabs}<h3 id="feedback-subject"></h3><div class="feedback-tags"></div>
      <select aria-label="Portion or ingredient" id="feedback-target" hidden><option value="">Whole portion</option>${Object.keys(dish?.ingredients||{}).map(name=>`<option>${name}</option>`).join('')}</select>
      <label class="feedback-note">Note for next time<textarea maxlength="300" rows="2" placeholder="What would you change?"></textarea></label>
      <p>Saved in this browser. Notes don’t change quantities.</p>`, 'Save feedback',()=>{
      const changes=Object.fromEntries(scopes.map(({key},i)=>[key,drafts[i]]));
      keepMenu();
      const message=savePreferences(changes,'Feedback saved');
      adaptPlan();
      back?.(message);
    });
    if(back) el('close-detail').onclick=()=>back();
    const buttons=detail.querySelectorAll('.feedback-tabs button');
    const tags=detail.querySelector('.feedback-tags');
    const note=detail.querySelector('textarea');
    const target=el('feedback-target');
    function selectScope(index){
      const scope=scopes[index];
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
      el('feedback-subject').textContent=scope.title;
      note.value=typeof drafts[index].note==='string'?drafts[index].note:'';
      const update=change=>{drafts=drafts.with(index,{...drafts[index],...change})};
      note.oninput=()=>update({note:note.value});
      const showTarget=()=>{
        target.hidden=scope.key!==dish?.name||!['Too much','Too little','Swap or remove'].includes(drafts[index].tag);
        target.value=drafts[index].ingredient||'';
        if(target.selectedIndex<0) target.value='';
      };
      target.onchange=()=>update({ingredient:target.value});
      showTarget();
      tags.innerHTML=scope.tags.map(tag=>`<button aria-pressed="${drafts[index].tag===tag}">${tag}</button>`).join('');
      tags.querySelectorAll('button').forEach(button=>button.onclick=()=>{
        const tag=drafts[index].tag===button.textContent?'':button.textContent;
        update({tag});
        showTarget();
        tags.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===tag));
      });
    }
    buttons.forEach((button,i)=>button.onclick=()=>selectScope(i));
    selectScope(0);
  }

  function ingredientRow({name,choice,quantity}){
    const options=alternatives[name];
    const selector=options?`<select aria-label="Swap ${name}">${[name,...options].map(option=>`<option value="${option}" ${option===choice?'selected':''}>${option==='Remove'?`No ${name.toLowerCase()}`:option}</option>`).join('')}</select>`:name;
    const unit=units[name]||'g';

    return `<div class="qty amount-field">${selector}<input aria-label="${name} (${unit})" required type="number" min="1" max="9999" step="1" inputmode="numeric" value="${quantity}"><span>${unit}</span></div>`;
  }

  function adjustAmounts(recipe,back){
    const values=ingredientEdits(recipe);
    const hint=active?'Applies to your next prep and shopping list.':'Updates future portions and your shopping list.';
    sheetView('Amounts per portion',`<strong>${recipe.name}</strong><p>${hint}</p>
      ${values.map(ingredientRow).join('')}<p id="amount-error" role="alert" hidden>Use whole numbers from 1 to 9,999.</p><button id="reset-amounts">Reset amounts</button>`, 'Save for next time',()=>{
      const edits=fields.filter(({input,original})=>!input.disabled&&input.valueAsNumber!==original).map(({name,input})=>[name,input.valueAsNumber]);
      const replacements=fields.filter(({select,name})=>select&&select.value!==name).map(({name,select})=>[name,select.value]);
      const amounts=edits.length?Object.fromEntries(edits):null;
      const swaps=replacements.length?Object.fromEntries(replacements):null;
      keepMenu();
      const message=savePreferences({[recipe.name]:{...preferences[recipe.name],amounts,swaps}},amounts||swaps?'Saved for next time':'Original ingredients restored');
      adaptPlan();
      if(!active) refreshPlan();
      back?.(message);
    });
    if(back) el('close-detail').onclick=()=>back();
    const fields=Array.from(detail.querySelectorAll('.amount-field'),(row,i)=>({
      ...values[i],input:row.querySelector('input'),select:row.querySelector('select')
    }));
    const validate=()=>{
      fields.forEach(({input,select,name})=>{
        input.disabled=select?.value==='Remove';
        input.setAttribute('aria-label',`${select?.value||name} (${units[name]||'g'})`);
      });
      const valid=fields.every(({input})=>input.disabled||input.validity.valid);
      el('detail-action').disabled=!valid;
      el('amount-error').hidden=valid;
    };
    detail.querySelector('section').oninput=validate;
    el('reset-amounts').onclick=()=>{
      fields.forEach(({name,original,input,select})=>{
        if(select) select.value=name;
        input.value=original;
      });
      validate();
    };
    validate();
  }

  function stepContent(step){
    const {group,phase,title,text,timer}=step;
    const context=group?group[0].name:`Whole menu · ${boxes(active.pending.length)}`;
    const labels=phase==='Pack'||step.photo==='labels';
    const destination=phase==='Pack'?Array.from(new Set(group.map(m=>locationFor(m,active.rows[0].day)))).join(' + '):'';
    const badges=[...(group?.[0].dietTags||[]),...(step.splitTag?[step.splitTag]:[])];
    const badgeRow=badges.length?`<div class="track-badges">${badges.map(tag=>`<span class="track-pill${tag.startsWith('Kid')?' split-pill':''}">${escapeHtml(tag)}</span>`).join('')}</div>`:'';
    return `<img class="step-photo" src="${stepPhoto(step)}" alt="${title} · ${context}" draggable="false">
      <progress aria-label="Session progress" value="${active.index+1}" max="${active.steps.length}"></progress>
      <div class="step-tools"><button id="ingredients">Ingredients</button><div id="timers"></div></div>
      ${stepActions(step)}
      <div class="caption">
        ${badgeRow}
        <div class="step-context"><span id="phase">${phase}</span> · ${context}${group&&phase!=='Pack'?` · ${boxes(group.length)}`:''}</div>
        <h3 class="instruction">${title}</h3><p class="lead">${text}</p>
        ${timer?`<button id="timer">${timer} min timer</button>`:''}
        ${labels?`<button id="labels">${destination||'View labels'} ›</button>`:''}
        ${step.photo==='setup'?'<button id="safety">Storage tips ›</button>':''}
      </div>`;
  }

  function stepTools(step){
    const items=step.group||active.pending;
    const dish=step.group?.[0];
    updateActions();
    el('helpful').onclick=()=>{
      const saved=preferences[step.photo];
      const helpful=!saved?.helpful;
      savePreferences({[step.photo]:{...saved,helpful}},helpful?'Marked helpful':'Reaction removed');
    };
    el('feedback').onclick=()=>feedback(step);
    if(dish) el('adjust-amounts').onclick=()=>adjustAmounts(dish.recipe);
    const extra=dish&&items.length>1?'<p>Cook in rounds if crowded. Check each batch separately.</p>':'';
    const show=(title,body)=>sheetView(title,body,'Back to step',()=>{});
    const batch=dish?`Batch ${step.batch} of ${step.total} · ${dish.name}`:'Whole menu';
    el('ingredients').onclick=()=>show('Ingredients',`<p>${batch} · ${boxes(items.length)}</p>${quantityRows(totals(items))}${extra}`);
    if(el('safety')) el('safety').onclick=()=>show('Storage tips',`<p>${storageAdvice}</p>`);
    if(el('labels')) el('labels').onclick=()=>show('Storage labels',`${labelsFor(items)}<p>${storageAdvice}</p>${dish?`<h3>When serving</h3><p>${dish.serve}</p>`:''}`);
    if(step.timer) el('timer').onclick=()=>{
      active={...active,timers:{...active.timers,[active.index]:Date.now()+step.timer*60000}};
      renderTimers();
      el('timers').querySelector(`[value="${active.index}"]`).scrollIntoView({block:'nearest',inline:'nearest'});
    };
    renderTimers();
  }
  function finishBatch(group,simulated=false){
    const ids=group.map(m=>m.id);
    prepared=Array.from(new Set([...prepared,...ids]));
    packed={...packed,...Object.fromEntries(group.map(m=>[m.id,{meal:m,location:locationFor(m,active.rows[0].day)}]))};
    if(simulated) return;

    keepMenu();
    recordPrep(group);
  }
  function advance(){
    const step=active.steps[active.index];
    if(step.phase==='Pack'&&!prepared.includes(step.group[0].id)) finishBatch(step.group);
    active={...active,index:active.index+1};
    resume('forward');
  }
  function resume(direction){
    const {steps,index,pending}=active;
    const step=steps[index];
    if(!step){
      panel('Storage check','Pause',()=>dialog.close(),`<img class="dish" src="assets/steps/storage.webp" alt="Closed containers on a fridge shelf"><h3>${boxes(pending.length)} packed</h3><p>${storageAdvice} Keep fresh toppings separate. Thaw frozen cooked meals in the fridge and reheat once to 74°C.</p>${labelsFor(pending)}`,'Finish prep',()=>{
        active=null;
        dialog.close();
        refreshPlan();
      });
    }else{
      panel(`Step ${index+1} of ${steps.length}`,'Pause',()=>dialog.close(),stepContent(step),step.phase==='Pack'?'Packed & stored':'Next',advance);
      dialog.classList.add('reel');
      editor.dataset.direction=direction==='back'?'back':'forward';
      stepTools(step);
      if(steps[index+1]) new Image().src=stepPhoto(steps[index+1]);
    }
    el('prev').hidden=index===0;
    el('prev').onclick=()=>{active={...active,index:index-1};resume('back')};
  }

  let swipeStart;
  editor.addEventListener('pointerdown',event=>{
    swipeStart=null;
    if(!dialog.classList.contains('reel')||!event.isPrimary||event.target.closest('button')) return;
    if(editor.parentElement.scrollHeight>editor.parentElement.clientHeight+1) return;
    editor.setPointerCapture(event.pointerId);
    swipeStart=event;
  });
  editor.addEventListener('pointerup',event=>{
    if(swipeStart?.pointerId!==event.pointerId||!active) return;
    const dy=event.clientY-swipeStart.clientY;
    const dx=event.clientX-swipeStart.clientX;
    swipeStart=null;
    if(Math.abs(dy)<56||Math.abs(dx)>Math.abs(dy)) return;
    if(dy>0 && active.index>0) return el('prev').click();
    // Packing deducts groceries, so it needs an explicit tap.
    if(dy<0 && active.steps[active.index].phase!=='Pack') advance();
  });
  function renderTimers(){
    if(!active||!el('timers')) return;
    const timers=Object.entries(active.timers);
    if(el('timer')) el('timer').hidden=Boolean(active.timers[active.index]);
    el('timers').innerHTML=timers.map(([id,end])=>{
      const sec=Math.max(0,Math.ceil((end-Date.now())/1000));
      const time=sec?`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`:'Done';
      const title=active.steps[id].title;
      return `<button value="${id}" aria-label="Dismiss timer: ${title}, ${time}">${title} · ${time} ×</button>`;
    }).join('');
    Array.from(el('timers').children).forEach(button=>button.onclick=()=>{active={...active,timers:without(active.timers,button.value)};renderTimers()});
  }
  setInterval(()=>{if(active&&Object.keys(active.timers).length) renderTimers()},1000);
  dialog.addEventListener('close',refreshPlan);
  days.forEach((button,i)=>{
    const day=calendarDay(i);
    button.children[0].textContent=day.toLocaleDateString('en-GB',{weekday:'short'});
    button.children[1].textContent=day.getDate();
    button.dataset.day=date(i);
    button.setAttribute('aria-label',fullDate(i));
    button.addEventListener('click',()=>{selected=i;refreshPlan()});
  });
  el('open-prep').onclick=showTotals;
  Array.from(ranges.children).forEach(button=>button.onclick=()=>preview(Number(button.value)));
  function openFlow(){
    if(!preferences.trialStart) savePreferences({trialStart:Date.now()});
    const count=Number(params.get('days'));
    if([1,3,7].includes(count)) length=count;
    if(flow==='repeat' && length===1) length=3;

    if(['family','split','family-storage'].includes(flow)) household=Household.SAMPLE_FAMILY;
    spentChecks=recentChecks(spentChecks);
    saveStock();
    if(preferences.firstWeekday===undefined) updateMenu({});
    else adaptPlan();
    if(!shortcut) restorePrep();
    switchTab(['shopping','pantry','receipt','extras'].includes(flow)?'Shopping':'Plan');

    switch(flow){
      case 'family':
      case 'household':
        openProfile();
        return householdSheet();
      case 'split': return startGuide(session(length),'split');
      case 'family-storage': return startGuide(session(length),'storage');
      case 'trial':
        openProfile();
        return paywall();
      case 'paywall': return showTotals();
      case 'extras': return extraSheet();
      case 'receipt': return receiptSheet();
      case 'profile': return openProfile();
      case 'sample': return openProfile(true);
      case 'recipe': return showRecipe(meals(0)[1]);
      case 'menu': return openMenu();
      case 'swap':{
        const {pending}=session(length);
        if(!pending.length) return openMenu();

        return swap(pending.find(m=>m.slot==='Lunch')||pending[0]);
      }
      case 'repeat':
        openMenu();
        if(!el('repeat').hidden) el('repeat').click();
        return;
      case 'pantry':{
        const {pending}=session(length);
        const required=totals(pending);
        if(!pending.length) return shoppingRange();
        const name=required['Chicken breast']?'Chicken breast':Object.keys(required)[0];
        return breakdown(name,required[name],pending);
      }
      case 'totals': return showTotals();
      case 'feedback':
      case 'amounts':
        startGuide(session(length),'cook');
        return el(flow==='feedback'?'feedback':'adjust-amounts').click();
      case 'prep':
      case 'cook':
      case 'pack':
      case 'storage': return startGuide(session(length),flow);
    }
  }
  openFlow();
})();
