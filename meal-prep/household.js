const Household=(()=>{
  // Portion size relative to the recipe base (a man building muscle). Placeholder ratios until a nutritionist sets them.
  const FACTORS={man:{lose:0.75,maintain:0.85,build:1},woman:{lose:0.6,maintain:0.7,build:0.85}};
  const CHILD_FACTORS={kid:0.55,toddler:0.35};
  const AGE_GROUPS={adult:'Adult',kid:'Kid (4–10)',toddler:'Toddler (1–3)'};
  const DIETARY_LIMITS={lf:'Lactose-free',gf:'Gluten-free'};
  const GOALS={lose:'Lose weight',maintain:'Stay in shape',build:'Build muscle'};
  const SEXES={man:'Man',woman:'Woman'};
  const MAX_MEMBERS=6;
  const DEFAULT=[{name:'You',ageGroup:'adult',sex:'man',goal:'build',limits:[]}];
  const SAMPLE_FAMILY=[
    {name:'Marco',ageGroup:'adult',sex:'man',goal:'build',limits:['lf']},
    {name:'Jana',ageGroup:'adult',sex:'woman',goal:'lose',limits:[]},
    {name:'Matias',ageGroup:'toddler',limits:[]}
  ];
  // Whole-household swaps avoid parallel pans when texture and taste stay close.
  const DIET_SWAPS={
    lf:{
      Milk:'Lactose-free milk',
      'Greek yogurt':'Lactose-free Greek yogurt',
      Cream:'Lactose-free cream',
      Butter:'Lactose-free butter'
    },
    gf:{
      Pasta:'Gluten-free pasta',
      Noodles:'Rice noodles',
      Bread:'Gluten-free bread',
      Tortilla:'Corn tortilla',
      'Soy sauce':'Tamari (GF)',
      'Rolled oats':'GF rolled oats'
    }
  };
  const LOW_LACTOSE_ITEMS=['Parmesan','Pecorino','Cheddar'];
  const SEASONED_ITEMS=['Soy sauce','Teriyaki sauce','Green curry paste','Enchilada sauce','Biryani spice','Garam masala','Curry powder','Cumin','Protein powder'];
  const CUT_ITEMS=['Noodles','Pasta','Broccoli','Carrot','Bell pepper','Cucumber','Chicken breast','Beef strips'];
  const SEPARATE_ITEMS=['Cucumber','Lemon','Lime','Lettuce','Greek yogurt','Lactose-free Greek yogurt','Hummus','Bread','Gluten-free bread','Tortilla','Corn tortilla','Blueberries','Parmesan','Pecorino'];

  const isChild=({ageGroup})=>ageGroup==='kid'||ageGroup==='toddler';
  const isToddler=({ageGroup})=>ageGroup==='toddler';
  const hasKid=people=>people.some(isChild);
  const hasToddler=people=>people.some(isToddler);
  const hasLimit=(people,limit)=>people.some(person=>person.limits?.includes(limit));
  const factor=person=>CHILD_FACTORS[person.ageGroup]??FACTORS[person.sex]?.[person.goal]??1;

  function members(saved){
    if(!Array.isArray(saved)) return DEFAULT;

    const valid=saved.filter(m=>{
      if(!m) return false;
      if(m.ageGroup==='kid'||m.ageGroup==='toddler') return true;
      return Boolean(SEXES[m.sex]&&GOALS[m.goal]);
    }).slice(0,MAX_MEMBERS).map((m,i)=>{
      const ageGroup=AGE_GROUPS[m.ageGroup]?m.ageGroup:'adult';
      const limits=Array.isArray(m.limits)?Array.from(new Set(m.limits.filter(l=>DIETARY_LIMITS[l]))):[];
      const name=String(m.name||'').trim().slice(0,20)||`Person ${i+1}`;

      if(ageGroup!=='adult') return {name,ageGroup,limits};
      return {name,ageGroup,sex:m.sex,goal:m.goal,limits};
    });

    return valid.length?valid:DEFAULT;
  }

  function describe(person){
    const parts=isChild(person)
      ?[AGE_GROUPS[person.ageGroup],...(isToddler(person)?['No salt, spice or sweeteners']:[])]
      :[GOALS[person.goal]];
    const limitLabels=(person.limits||[]).map(limit=>DIETARY_LIMITS[limit]);

    return [...parts,...limitLabels].join(' · ');
  }

  function memberTags(person,shortKidWindow=false){
    const tags=(person.limits||[]).map(l=>l.toUpperCase());
    if(isToddler(person)) tags.push('Kid · unsalted');
    else if(isChild(person)) tags.push('Kid');
    if(shortKidWindow&&isChild(person)) tags.push('48–72 h');

    return tags;
  }

  function applyDietary(ingredients,people){
    const activeLimits=Object.keys(DIETARY_LIMITS).filter(limit=>hasLimit(people,limit));
    const swapMap=activeLimits.reduce((map,limit)=>({...map,...DIET_SWAPS[limit]}),{});
    const swaps=[];
    const next=Object.fromEntries(Object.entries(ingredients).map(([name,qty])=>{
      const target=swapMap[name];
      if(!target) return [name,qty];
      swaps.push({from:name,to:target});
      return [target,qty];
    }));
    const tags=activeLimits.map(l=>l.toUpperCase());
    const notes=[];
    const hasLowLactose=activeLimits.includes('lf')&&LOW_LACTOSE_ITEMS.some(item=>ingredients[item]);
    if(hasLowLactose) notes.push('Aged hard cheese kept — naturally low lactose.');
    if(swaps.length) notes.push(`Adapted for everyone: ${swaps.map(s=>`${s.from} → ${s.to}`).join(', ')}.`);

    return {ingredients:next,swaps,tags,notes};
  }

  function splitCheckpointFor(recipe,people){
    if(!hasKid(people)||!recipe||recipe.kind==='fruit') return null;

    const toddler=hasToddler(people);
    const kids=people.filter(isChild).map(p=>p.name).join(' & ');
    const triggers=SEASONED_ITEMS.filter(item=>recipe.ingredients?.[item]);
    if(!toddler&&!triggers.length) return null;

    const cutNeeded=CUT_ITEMS.some(item=>recipe.ingredients?.[item]);
    const reason=triggers.length?`before adding ${triggers.map(t=>t.toLowerCase()).join(', ')}`:'before adding salt or pepper';
    const cutText=cutNeeded?' Cut long or firm pieces to 2–3 cm.':'';
    const text=toddler
      ?`Set aside ${kids}’s portion ${reason}.${cutText} Then finish the adult batch.`
      :`Set aside ${kids}’s portion with milder seasoning${cutText?' and cut pieces to 2–3 cm':''}.`;

    return {
      title:toddler?`Pull out ${kids}’s portion first`:`Set aside ${kids}’s milder portion`,
      text,
      tag:toddler?'Kid split · unsalted':'Kid split · mild'
    };
  }

  function separateNoteFor(recipe){
    if(!recipe?.ingredients) return '';
    const items=SEPARATE_ITEMS.filter(name=>recipe.ingredients[name]);
    return items.length?`Pack separately: ${items.join(', ')}. Combine right before eating.`:'';
  }

  const round=n=>Math.max(1,Math.round(n));
  const scale=(ingredients,share)=>Object.fromEntries(Object.entries(ingredients).map(([name,n])=>[name,round(n*share)]));
  const total=people=>people.reduce((sum,person)=>sum+factor(person),0);

  return {
    GOALS,SEXES,AGE_GROUPS,DIETARY_LIMITS,MAX_MEMBERS,SAMPLE_FAMILY,
    isChild,isToddler,hasKid,hasToddler,hasLimit,factor,members,describe,memberTags,
    applyDietary,splitCheckpointFor,separateNoteFor,
    scale:(ingredients,people)=>scale(ingredients,total(people)),
    shares:(ingredients,people)=>people.map(person=>({person,ingredients:scale(ingredients,factor(person))}))
  };
})();

if(typeof module!=='undefined') module.exports=Household;
