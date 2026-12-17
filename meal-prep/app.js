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
  const week = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  const aisles={
    'Meat & seafood':['Chicken breast','Beef strips','Peeled shrimp'],
    'Produce':['Broccoli','Blueberries','Banana','Pineapple','Spinach','Potatoes','Bell pepper','Onion','Carrot','Cucumber','Lemon','Lime','Radishes','Lettuce'],
    'Dairy & eggs':['Greek yogurt','Milk','Eggs','Parmesan','Pecorino','Cream','Butter','Cheddar','Gouda'],
    'Bakery':['Bread','Tortilla'],
    'Cupboard':['Basmati rice','Rolled oats','Protein powder','Pasta','Noodles','Chickpeas, drained','Chopped tomatoes','Olive oil','Soy sauce','Green curry paste','Coconut milk','Pesto','Cumin','Biryani spice','Enchilada sauce','Teriyaki sauce','Garam masala','Curry powder','Peanut butter'],
    'Chilled':['Falafel','Hummus','Oat milk','Plain yogurt']
  };
  const units={Milk:'ml','Oat milk':'ml','Olive oil':'ml','Soy sauce':'ml','Coconut milk':'ml',Cream:'ml','Teriyaki sauce':'ml',Bread:'slices',Tortilla:'pcs',Eggs:'pcs'};
  const amount=(name,n)=>`${n.toLocaleString('en-US')} ${name==='Bread'&&n===1?'slice':units[name]||'g'}`;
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

  function ingredientEdits(recipe){
    const saved=preferences[recipe.name];

    return Object.entries(recipe.ingredients).map(([name,original])=>{
      const value=saved?.amounts?.[name];
      const swap=saved?.swaps?.[name];
      const quantity=Number.isInteger(value)&&value>0&&value<=9999?value:original;
      const choice=alternatives[name]?.includes(swap)?swap:name;

      return {name,original,quantity,choice};
    });
  }

  function personalized(recipe){
    const saved=preferences[recipe.name];
    if(!saved?.amounts&&!saved?.swaps) return recipe;

    const edits=ingredientEdits(recipe).filter(edit=>edit.choice!=='Remove');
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
  let usual = 3;
  let selected = 0;
  let length = usual;
  let prepared = [];
  let active=null;
  let bought={};
  let home={};
  let packed={};
  let currentTab='Plan';
  const date = i => `${days[i%7].dataset.day.split(' ')[0]} ${14+i}`;
  const savedChoices=Object.entries(preferences.menu||{}).map(([id,name])=>[id,recipes.find(r=>r.name===name)]);
  let choices=Object.fromEntries(savedChoices.filter(([,recipe])=>recipe));

  function updateMenu(updates,message){
    choices={...choices,...updates};
    const names=Object.fromEntries(Object.entries(choices).map(([id,recipe])=>[id,recipe.name]));

    return savePreferences({menu:names},message);
  }

  const meals = day => slots.map((slot,i)=>{
    const id=`${day}-${slot}`;
    const original=menu[i][day%7];
    const recipe=choices[id] || original;
    const current=packed[id]?.meal||active?.pending.find(m=>m.id===id);
    return {...(current||personalized(recipe)),recipe,original,slot,day,id,at:times[i],done:prepared.includes(id)};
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
    el('usual').textContent=frequency[usual];
    const {pending,label}=session(length);
    const progress=active&&active.index<active.steps.length?`Step ${active.index+1}/${active.steps.length}`:'Storage check';
    el('prep-summary').textContent=active?`${active.label} · ${progress}`:`${label} · ${pending.length?portions(pending.length):'All prepared'}`;
    el('open-prep').textContent=menuAction();
    planHeader.querySelector('button').textContent=active?'Session options':'Edit menu';
    meals(selected).forEach((item,i)=>{
      const row=mealRows[i];
      const image=row.querySelector('img');
      image.src=item.photo;
      image.alt=item.name;
      row.querySelector('p').textContent=`${item.at} · ${item.slot}`;
      row.querySelector('h2').textContent=item.name;
      row.querySelector('p:last-child').textContent=item.done?`Prepared · ${packed[item.id]?.location||'View meal'}`:`View recipe · ${item.time} min`;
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
          prepared=done?prepared.filter(id=>id!==item.id):[...prepared,item.id];
          packed=done?without(packed,item.id):{...packed,[item.id]:{meal:item}};
          refreshPlan();
          closeSheet();
        };
      };
    });
    if(currentTab==='Today') renderToday();
    if(currentTab==='Shopping') renderShopping();
  }
  function grouped(rows,render) {
    return rows.map(({day,items})=>`<div><h4 id="day-${day}">${week[day%7]} ${day+14} Dec</h4>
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
    el('estimate').textContent=pending.length ? `${portions(pending.length)} · ~${duration(minutes)}` : 'All meals prepared';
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
  const tabNames=['Today','Plan','Shopping'];
  const android=Boolean(nav[1].querySelector('div'));
  nav.forEach(link=>{
    link.className=nav[0].className;
    const icon=link.querySelector('.material-symbols-outlined');
    if(link.querySelector('div')) link.firstElementChild.replaceWith(icon);
    icon.classList.remove('text-on-secondary-container');
    if(android) link.classList.add('material-tab');
  });
  const without=(obj,key)=>Object.fromEntries(Object.entries(obj).filter(([k])=>k!==key));
  const duration=n=>n<60?`${n} min`:[`${Math.floor(n/60)} hr`,n%60?`${n%60} min`:''].join(' ').trim();
  const settings=`<button class="settings" aria-label="Cooking settings"><svg width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><path d="M10 3h4l.6 2.6 2.2 1.3 2.6-.8 2 3.5-2 1.9v2.3l2 1.8-2 3.5-2.6-.8-2.2 1.2L14 22h-4l-.6-2.5-2.2-1.2-2.6.8-2-3.5 2-1.8v-2.3l-2-1.9 2-3.5 2.6.8 2.2-1.3Z"/><circle cx="12" cy="12.5" r="3.5"/></svg></button>`;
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
    el('today').hidden=name!=='Today';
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
  function showRecipe(source,message=''){
    const item=source.id?source:personalized(source);
    const snackOnly=item.kind==='snack';
    const editable=!item.done && item.id && !active;
    const steps=[item.prep,...item.cook.map(step=>step[1]),item.pack,item.serve];
    const scheduled=item.id||snackOnly;
    const context=scheduled?`${item.slot} · ${item.at} · `:'';
    const photo=snackOnly?item.photo:feedPhoto(item);
    const body=`<img class="dish" alt="${item.name}" src="${photo}"><div class="between"><p>${context}${item.time} min · 1 portion</p>${editable?'<button id="swap">Swap meal</button>':''}</div>
      ${item.done?`<h3>Prepared · ${packed[item.id]?.location||'Ready'}</h3><p>${item.serve}</p>`:''}
      ${snackOnly?'':'<div class="recipe-actions"><button id="recipe-feedback">Feedback</button><button id="recipe-amounts">Edit ingredients</button></div><p role="status" id="recipe-status"></p>'}
      <h3>Ingredients</h3>${quantityRows(item.ingredients)}
      <h3>How to make it</h3><ol>${steps.map(step=>`<li>${step}</li>`).join('')}</ol>`;
    if(snackOnly) return sheetView(item.name,body,'Done');

    if(scheduled) sheetView(item.name,body,menuAction(),showTotals);
    else sheetView(item.name,body,'Add to menu',()=>pickMeal(source));
    const back=status=>showRecipe(item.id?meals(item.day).find(m=>m.id===item.id):source,status);
    el('recipe-status').textContent=message;
    el('recipe-feedback').onclick=()=>feedback(null,item,back);
    el('recipe-amounts').onclick=()=>adjustAmounts(item.recipe||source,back);
    if(editable) el('swap').onclick=()=>{detail.close();swap(item)};
  }
  function menuAction(){
    if(active) return 'Resume prep';
    return session(length).pending.length?'Prep whole menu':'View menu';
  }
  function library(){
    sheetView('Browse recipes',`<input type="search" id="search" aria-label="Search recipes" placeholder="Search recipes"><div class="library">${recipes.map(r=>`<button><img alt="" src="${r.photo}">${r.name}<small>${r.time} min</small></button>`).join('')}</div>`);
    const cards=Array.from(detail.querySelectorAll('.library button'));
    cards.forEach((card,i)=>card.onclick=()=>showRecipe(recipes[i]));
    el('search').oninput=e=>cards.forEach(card=>card.hidden=!card.textContent.toLowerCase().includes(e.target.value.toLowerCase().trim()));
  }
  function cookingFrequency(){
    sheetView('Cooking frequency',`<p>Set the usual interval between prep sessions.</p>${[1,3,7].map(count=>`<button class="choice" value="${count}" aria-pressed="${count===usual}">${frequency[count]}</button>`).join('')}`);
    detail.querySelectorAll('.choice').forEach(button=>button.onclick=()=>{usual=Number(button.value);detail.close();refreshPlan()});
  }
  const today=el('today');
  let savedOnly=false;
  let forYouIndex=0;
  let noticeTimeout;

  function feedNotice(message,day){
    const notice=el('feed-notice');
    clearTimeout(noticeTimeout);
    notice.textContent=message;
    if(day!==undefined){
      const link=document.createElement('button');
      link.textContent='View plan';
      link.onclick=()=>{switchTab('Plan');days[day].click();notice.replaceChildren()};
      notice.append(link);
    }
    noticeTimeout=setTimeout(()=>notice.replaceChildren(),5000);
  }

  function pickMeal(recipe){
    const locked=m=>m.done||active?.pending.some(item=>item.id===m.id);
    const available=m=>!locked(m)&&m.recipe!==recipe;
    const future=days.slice(1).map((_,i)=>meals(i+1));
    const preferred=menu.findIndex(group=>group.includes(recipe));
    let target=future.map(row=>row[preferred]).find(available)||future.flat().find(available);
    if(!target) return sheetView('Menu full','<p>Every remaining meal this week is prepared, in progress or already this recipe. Save it for later or edit your plan.</p>');

    const dates=future.map(row=>{
      const day=row[0].day;

      return `<button value="${day}" ${row.some(available)?'':'disabled'}>${date(day).replace(' ','<br>')}</button>`;
    });
    sheetView('Add to menu',`<div class="picked-recipe"><img alt="" src="${feedPhoto(recipe)}">${recipe.name}</div>
      <h3>Which day?</h3><div class="menu-days">${dates.join('')}</div>
      <h3>Which meal?</h3><div class="menu-slots"></div>
      <p id="replacement" role="status"></p>`, 'Add to menu',()=>{
      const message=updateMenu({[target.id]:recipe},`Added to ${date(target.day)} · ${target.slot}`);
      refreshPlan();
      feedNotice(message,target.day);
    });

    function selectMeal(item){
      target=item;
      detail.querySelectorAll('.menu-slots button').forEach(b=>b.setAttribute('aria-pressed',b.value===item.slot));
      el('replacement').textContent=`Replaces ${item.name}`;
      el('detail-action').textContent=`Add to ${date(item.day)} · ${item.slot}`;
    }

    function selectDay(day){
      const row=future[day-1];
      detail.querySelectorAll('.menu-days button').forEach(b=>b.setAttribute('aria-pressed',Number(b.value)===day));
      const container=detail.querySelector('.menu-slots');
      container.innerHTML=row.map(m=>{
        let label=m.name;
        if(m.recipe===recipe) label='Already on menu';
        if(locked(m)) label=m.done?'Prepared':'In prep';

        return `<button value="${m.slot}" ${available(m)?'':'disabled'}><span>${m.slot} · ${m.at}<small>${label}</small></span></button>`;
      }).join('');
      Array.from(container.children).forEach((b,i)=>b.onclick=()=>selectMeal(row[i]));
      selectMeal(row.find(m=>m.slot===target.slot&&available(m))||row.find(available));
    }

    detail.querySelectorAll('.menu-days button').forEach(b=>b.onclick=()=>selectDay(Number(b.value)));
    selectDay(target.day);
  }

  // Use the last cooking photo instead of enlarging the tiny plan thumbnails.
  const feedPhoto=r=>r.photo.endsWith('.webp')?r.photo:`assets/steps/${visuals[r.name].at(-2)}.webp`;
  const isSaved=r=>preferences[r.name]?.saved===true;
  const feedRank=r=>{
    const tag=preferences[r.name]?.tag;
    if(tag==='Not for me') return 1;
    if(isSaved(r)||tag==='Loved the taste'||tag==='Cook again') return -1;

    return 0;
  };
  const discovery=week.flatMap((_,i)=>[menu[2].at(-1-i),menu[1][(i+2)%7],menu[0][(i+2)%7]])
    .toSorted((a,b)=>feedRank(a)-feedRank(b));

  function feedMeta(recipe){
    return `${recipe.time} min · ${Object.keys(personalized(recipe).ingredients).length} ingredients`;
  }

  function feedCard(recipe,index,count){
    const {name}=recipe;
    const saved=isSaved(recipe);
    const hint=index===0&&count>1?'<span class="swipe-hint">↑ Swipe for more</span>':'';

    return `<section class="feed-recipe" data-recipe="${name}" aria-label="${name}, ${index+1} of ${count}">
      <img alt="" src="${feedPhoto(recipe)}" ${index>1?'loading="lazy"':''}>
      <div class="feed-caption"><div><h2>${name}</h2><p>${feedMeta(recipe)}</p></div>
        <button class="save-recipe" aria-label="Save ${name}" aria-pressed="${saved}"><svg width="30" height="30" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5Z"/></svg><span>${saved?'Saved':'Save'}</span></button>
      </div>
      <div class="feed-buttons"><button class="add-menu">＋ Add to menu</button><button class="view-recipe">View recipe ›</button></div>${hint}
    </section>`;
  }

  function renderFeed(index=0){
    const feed=el('recipe-feed');
    const items=savedOnly?discovery.filter(isSaved):discovery;
    el('for-you').setAttribute('aria-pressed',!savedOnly);
    el('saved-feed').setAttribute('aria-pressed',savedOnly);
    if(!items.length){
      feed.innerHTML='<div class="empty-feed"><h2>No saved recipes yet</h2><p>Tap Save on a recipe to keep it here.</p><button class="prep-btn">Explore recipes</button></div>';
      feed.querySelector('button').onclick=()=>el('for-you').click();
      return;
    }

    feed.innerHTML=items.map((r,i)=>feedCard(r,i,items.length)).join('');
    feed.scrollTop=index*feed.clientHeight;
    Array.from(feed.children).forEach((card,i)=>{
      const recipe=items[i];
      card.querySelector('.view-recipe').onclick=()=>showRecipe(recipe);
      card.querySelector('.add-menu').onclick=()=>pickMeal(recipe);
      const save=card.querySelector('.save-recipe');
      save.onclick=()=>{
        const saved=!isSaved(recipe);
        const message=savePreferences({[recipe.name]:{...preferences[recipe.name],saved}},'');
        save.setAttribute('aria-pressed',saved);
        save.querySelector('span').textContent=saved?'Saved':'Save';
        if(savedOnly) renderFeed(i);
        if(message) feedNotice(message);
      };
    });
  }

  function initToday(){
    today.innerHTML=`<header><h1>Today</h1><button id="today-prep"></button><button id="adjust" aria-label="Edit menu">•••</button></header>
      <div class="slots" role="group" aria-label="Today’s meals"></div>
      <div class="discovery"><div class="feed-tabs"><button id="for-you">For You</button><button id="saved-feed">Saved</button>
        <button id="browse" aria-label="Search recipes"><svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></button></div>
        <div id="recipe-feed" tabindex="0" role="region" aria-label="Recipes"></div><div id="feed-notice" role="status"></div>
      </div>`;

    const feed=el('recipe-feed');
    el('saved-feed').onclick=()=>{
      if(!savedOnly) forYouIndex=Math.round(feed.scrollTop/feed.clientHeight);
      savedOnly=true;
      renderFeed();
    };
    el('for-you').onclick=()=>{
      const index=savedOnly?forYouIndex:0;
      savedOnly=false;
      renderFeed(index);
    };
    el('today-prep').onclick=showTotals;
    el('browse').onclick=library;
    el('adjust').onclick=sessionOptions;
    renderFeed();
  }

  function renderToday(){
    if(!el('recipe-feed')) initToday();

    const list=[...meals(0),snack];
    el('today-prep').textContent=menuAction();
    el('adjust').setAttribute('aria-label',active?'Session options':'Edit menu');
    const stories=today.querySelector('.slots');
    stories.innerHTML=list.map(m=>`<button aria-label="${m.slot} at ${m.at}: ${m.name}"><img src="${m.photo}" alt="">${m.slot}</button>`).join('');
    Array.from(stories.children).forEach((b,i)=>b.onclick=()=>showRecipe(list[i]));
  }
  const snackRow=document.querySelectorAll('article')[3];
  snackRow.querySelector('a').onclick=e=>{e.preventDefault();showRecipe(snack)};
  snackRow.querySelector('button').remove();
  snackRow.querySelector('p:last-child').textContent='Make fresh · Outside prep';
  function sessionOptions(){
    if(!active) return openMenu();
    const done=active.pending.filter(m=>prepared.includes(m.id)).length;
    sheetView('Session options',`<p>${done} of ${active.pending.length} portions packed. Ending this session keeps packed meals and clears the current step and timers.</p><button class="choice" id="end-session">End session & edit menu</button>`,'Resume prep',resume);
    el('end-session').onclick=()=>{active=null;detail.close();openMenu()};
  }
  planHeader.querySelector('button').onclick=sessionOptions;
  function shoppingRange(){
    sheetView('Shopping period',`<p>Shopping and prep use the same menu.</p>${[1,3,7].map((n,i)=>`<button class="choice" value="${n}" aria-pressed="${length===n}">${['1 day','3 days','Whole week'][i]} · ${session(n).label}</button>`).join('')}`);
    detail.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{length=Number(b.value);detail.close();refreshPlan()});
  }
  const remaining=(name,n)=>Math.max(0,n-(home[name]||0)-(bought[name]||0));
  function breakdown(name,n,items){
    const used=items.filter(m=>m.ingredients[name]);
    const extra=Math.max(0,(home[name]||0)+(bought[name]||0)-n);
    const row=(label,num)=>`<div class="qty"><span>${label}</span><b>${amount(name,num)}</b></div>`;
    sheetView(name,`${row('Needed for prep',n)}<label class="qty">Already at home<input id="at-home" type="number" min="0" step="1" inputmode="numeric" value="${home[name]||0}"> ${units[name]||'g'}</label>
      ${row('Bought',bought[name]||0)}<div class="qty"><strong>Still to buy</strong><b id="needed">${amount(name,remaining(name,n))}</b></div>
      ${extra?row('Left over',extra):''}${used.length?'<h3>Used in</h3>':'<p>Not needed for this menu.</p>'}${used.map(m=>row(`${date(m.day)} · ${m.name}`,m.ingredients[name])).join('')}`,'Save',()=>{
        home={...home,[name]:Number(el('at-home').value)};
        renderShopping();
      });
    el('at-home').oninput=e=>{
      el('detail-action').disabled=!e.target.validity.valid;
      el('needed').textContent=amount(name,Math.max(0,n-(bought[name]||0)-Number(e.target.value)));
    };
  }
  function renderShopping(){
    const {pending,label}=active||session(length);
    const items=pending.filter(m=>!prepared.includes(m.id));
    const required=totals(items);
    const list=Object.entries(aisles).map(([category,names])=>{
      const rows=names.filter(name=>required[name]).map(name=>shoppingRow(name,required[name]));
      return rows.length?`<h2>${category}</h2>${rows.join('')}`:'';
    }).join('');
    const saved=Object.keys(bought).filter(name=>bought[name]&&!required[name]);
    const left=Object.entries(required).filter(([key,n])=>remaining(key,n)>0).length;
    el('shopping').innerHTML=`<header><h1>Shopping</h1><button id="period">${label} ⌄</button>${settings}</header>
      <div class="between shopping-summary"><span>${left?`${left} items left`:'List complete'} · ${portions(items.length)}</span><button class="prep-btn" id="shop-prep">${menuAction()}</button></div>
      ${list||'<p>All meals prepared. Choose another period to shop.</p>'}
      ${saved.length?`<h2>Bought · outside this menu</h2>${saved.map(name=>shoppingRow(name,0)).join('')}`:''}`;
    el('period').onclick=active?sessionOptions:shoppingRange;
    el('shop-prep').onclick=showTotals;
    el('shopping').querySelector('.settings').onclick=cookingFrequency;
    el('shopping').querySelectorAll('.grocery').forEach(row=>{
      const name=row.dataset.name;
      const n=required[name]||0;
      row.querySelector('button').onclick=()=>breakdown(name,n,items);
      row.querySelector('input').onchange=e=>{
        bought=e.target.checked?{...bought,[name]:Math.max(0,n-(home[name]||0))}:without(bought,name);
        renderShopping();
        el('shopping').querySelector(`[data-name="${name}"] input`)?.focus({preventScroll:true});
      };
    });
  }
  function shoppingRow(name,n){
    const need=remaining(name,n);
    const complete=need===0;
    const stock=(home[name]||0)>=n && !bought[name];
    const hint=stock?'At home':(need&&bought[name]?`${amount(name,bought[name])} bought`:'');
    return `<div class="grocery" data-name="${name}"><label><input type="checkbox" aria-label="${name}" ${complete?'checked':''} ${stock?'disabled':''}></label><button><span><span>${name}</span>${hint?`<small>${hint}</small>`:''}</span><b>${amount(name,need||bought[name]||n)}</b>›</button></div>`;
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
    const data=session(length);
    const {pending,label,minutes}=data;
    if(!pending.length) return openMenu();
    const ingredients=totals(pending);
    const groups=batches(pending);
    panel('Whole menu','Menu',openMenu,`<p>${label} · ${portions(pending.length)} · ~${duration(minutes)}</p>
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
      cook:steps.findIndex(step=>step.timer),
      pack:steps.findIndex(step=>step.phase==='Pack' && step.group[0].kind==='rice'),
      storage:steps.length
    };
    const index=Math.max(0,targets[flow]);
    active={...data,index,steps,timers:{}};
    // A deep link should resume with the same packed meals as a full walkthrough.
    steps.slice(0,index).filter(step=>step.phase==='Pack').forEach(step=>finishBatch(step.group));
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
      const cook=item.cook.map(([title,text,timer])=>({phase:'Cook',title,text,timer}));
      const store={phase:'Pack',title:`Pack ${portions(group.length)}`,text:item.pack};
      return [prep,...cook,store].map((step,j)=>({...step,photo:photos[j],group,batch:i+1,total:groups.length}));
    });
    return [setup,labels,...steps];
  }
  function labelsFor(items){
    return items.map(m=>`<div class="stored"><div>${date(m.day)} · ${m.at} ${m.slot}<strong>${m.name}</strong></div><b>${locationFor(m,active.rows[0].day)}</b></div>`).join('');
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
      const message=savePreferences(changes,'Feedback saved');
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
      const message=savePreferences({[recipe.name]:{...preferences[recipe.name],amounts,swaps}},amounts||swaps?'Saved for next time':'Original ingredients restored');
      const meta=today.querySelector(`[data-recipe="${recipe.name}"] .feed-caption p`);
      if(meta) meta.textContent=feedMeta(recipe);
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
    const context=group?group[0].name:`Whole menu · ${portions(active.pending.length)}`;
    const labels=phase==='Pack'||step.photo==='labels';
    const destination=phase==='Pack'?Array.from(new Set(group.map(m=>locationFor(m,active.rows[0].day)))).join(' + '):'';
    return `<img class="step-photo" src="${stepPhoto(step)}" alt="${title} · ${context}" draggable="false">
      <progress aria-label="Session progress" value="${active.index+1}" max="${active.steps.length}"></progress>
      <div class="step-tools"><button id="ingredients">Ingredients</button><div id="timers"></div></div>
      ${stepActions(step)}
      <div class="caption">
        <div class="step-context"><span id="phase">${phase}</span> · ${context}${group&&phase!=='Pack'?` · ${portions(group.length)}`:''}</div>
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
    el('ingredients').onclick=()=>show('Ingredients',`<p>${batch} · ${portions(items.length)}</p>${quantityRows(totals(items))}${extra}`);
    if(el('safety')) el('safety').onclick=()=>show('Storage tips',`<p>${storageAdvice}</p>`);
    if(el('labels')) el('labels').onclick=()=>show('Storage labels',`${labelsFor(items)}<p>${storageAdvice}</p>${dish?`<h3>When serving</h3><p>${dish.serve}</p>`:''}`);
    if(step.timer) el('timer').onclick=()=>{
      active={...active,timers:{...active.timers,[active.index]:Date.now()+step.timer*60000}};
      renderTimers();
      el('timers').querySelector(`[value="${active.index}"]`).scrollIntoView({block:'nearest',inline:'nearest'});
    };
    renderTimers();
  }
  function finishBatch(group){
    const ids=group.map(m=>m.id);
    prepared=Array.from(new Set([...prepared,...ids]));
    packed={...packed,...Object.fromEntries(group.map(m=>[m.id,{meal:m,location:locationFor(m,active.rows[0].day)}]))};
    const used=totals(group);
    const deduct=(stock,other)=>Object.fromEntries(Object.entries(stock).map(([key,n])=>[key,Math.max(0,n-Math.max(0,(used[key]||0)-(other[key]||0)))]));
    bought=deduct(bought,home);
    home=deduct(home,{});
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
      panel('Storage check','Pause',()=>dialog.close(),`<img class="dish" src="assets/steps/storage.webp" alt="Closed containers on a fridge shelf"><h3>${portions(pending.length)} packed</h3><p>${storageAdvice} Keep fresh toppings separate. Thaw frozen cooked meals in the fridge and reheat once to 74°C.</p>${labelsFor(pending)}`,'Finish prep',()=>{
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
  days.forEach((button,i)=>button.addEventListener('click',()=>{selected=i;refreshPlan()}));
  el('frequency').onclick=()=>{
    openSheet('frequency-sheet');
    Array.from(sheetBody.children).forEach((button,i)=>{
      const count=[1,3,7][i];
      button.classList.toggle('font-medium',count===usual);
      button.setAttribute('aria-pressed',count===usual);
      button.onclick=()=>{usual=count;if(!active)length=count;refreshPlan();closeSheet()};
    });
  };
  el('open-prep').onclick=showTotals;
  Array.from(ranges.children).forEach(button=>button.onclick=()=>preview(Number(button.value)));
  function openFlow(){
    const params=new URLSearchParams(location.search);
    const flow=params.get('flow');
    const count=Number(params.get('days'));
    if([1,3,7].includes(count)) length=count;
    if(flow==='repeat' && length===1) length=3;

    const todayFlows=['today','library','recipe','saved','add'];
    const shopping=['shopping','pantry'];
    if(todayFlows.includes(flow)) switchTab('Today');
    else if(shopping.includes(flow)) switchTab('Shopping');
    else switchTab('Plan');

    switch(flow){
      case 'saved': return el('saved-feed').click();
      case 'add': return pickMeal(discovery[0]);
      case 'recipe': return showRecipe(meals(0)[1]);
      case 'library': return library();
      case 'menu': return openMenu();
      case 'swap': return swap(meals(0)[1]);
      case 'repeat':
        openMenu();
        return el('repeat').click();
      case 'pantry':{
        const {pending}=session(length);
        const required=totals(pending);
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
