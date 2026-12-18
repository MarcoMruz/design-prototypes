const Household=(()=>{
  // Portion size relative to the recipe base (a man building muscle). Placeholder ratios until a nutritionist sets them.
  const FACTORS={man:{lose:0.75,maintain:0.85,build:1},woman:{lose:0.6,maintain:0.7,build:0.85}};
  const GOALS={lose:'Lose weight',maintain:'Stay in shape',build:'Build muscle'};
  const SEXES={man:'Man',woman:'Woman'};
  const MAX_MEMBERS=6;
  const DEFAULT=[{name:'You',sex:'man',goal:'build'}];

  const factor=({sex,goal})=>FACTORS[sex]?.[goal]??1;

  function members(saved){
    if(!Array.isArray(saved)) return DEFAULT;

    const valid=saved.filter(m=>m&&SEXES[m.sex]&&GOALS[m.goal]).slice(0,MAX_MEMBERS)
      .map((m,i)=>({name:String(m.name||'').trim().slice(0,20)||`Person ${i+1}`,sex:m.sex,goal:m.goal}));

    return valid.length?valid:DEFAULT;
  }

  const round=n=>Math.max(1,Math.round(n));
  const scale=(ingredients,share)=>Object.fromEntries(Object.entries(ingredients).map(([name,n])=>[name,round(n*share)]));
  const total=people=>people.reduce((sum,person)=>sum+factor(person),0);

  return {
    GOALS,SEXES,MAX_MEMBERS,factor,members,
    scale:(ingredients,people)=>scale(ingredients,total(people)),
    shares:(ingredients,people)=>people.map(person=>({person,ingredients:scale(ingredients,factor(person))}))
  };
})();

if(typeof module!=='undefined') module.exports=Household;
