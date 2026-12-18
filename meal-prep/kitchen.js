const Kitchen=(()=>{
  const aliases={
    'Chicken breast':['chicken breasts','chicken breast fillets','kuracie prsia'],
    'Rolled oats':['oats','oat flakes','ovsené vločky'], 'Basmati rice':['rice basmati','basmati'],
    'Greek yogurt':['greek yoghurt','grécky jogurt'], 'Plain yogurt':['plain yoghurt'],
    'Oat milk':['oat drink'], 'Milk':['whole milk','skimmed milk','mlieko'],
    'Chickpeas, drained':['drained chickpeas'], Avocado:['avocados'], Eggs:['egg','vajcia'],
    Banana:['bananas'], Onion:['onions'], Carrot:['carrots'], Tortilla:['tortillas'],
    Lemon:['lemons'], Lime:['limes'], Cucumber:['cucumbers'], 'Bell pepper':['bell peppers']
  };
  const SPACE_REGEX=/\s+/g;
  const ACCENT_REGEX=/\p{M}/gu;
  const MEASURE_REGEX=/(?<![\d.,])(?:(\d+)\s*[x×*]\s*)?(\d+(?:[.,]\d+)?)\s*(kg|g|ml|cl|l|litres?|liters?|pcs?|pieces?|pack|ct|ks|slices?)\b/g;
  const COUNT_REGEX=/^(\d{1,2})\s*(?:x\s*)?$/;
  const PACKS_REGEX=/^(\d{1,2})\s*[x×*]\s+|\s+[x×*]\s*(\d{1,2})$/;
  const BAD_LINE_REGEX=/[-−]\s*\d|\b(?:return|refund|discount|coupon|total|sauce mix|powdered|chocolate|flavour|flavor)\b|\d\s*\/\s*(kg|g|l)\b/;
  const EXTRA_WORDS_REGEX=/\b(?:organic|fresh|large|small|medium|free range|frozen|natural|raw|boneless|skinless|extra virgin|uht|low fat|unsalted|dried|bio)\b/g;
  const PRICE_REGEX=/\s+[€$£]?\d+[.,]\d{2}\s*[€$£]?\s*(?:eur|usd|gbp|[a-z])?$/;
  const clean=text=>text.normalize('NFD').replace(ACCENT_REGEX,'').toLowerCase().replace(SPACE_REGEX,' ').trim();

  function parseLine(raw,catalog){
    const line=clean(raw);
    if(!line||BAD_LINE_REGEX.test(line)) return;

    const measures=Array.from(line.matchAll(MEASURE_REGEX));
    if(measures.length>1) return;

    const product=clean(line.replace(MEASURE_REGEX,' ').replace(PRICE_REGEX,'').replace(EXTRA_WORDS_REGEX,' '));
    const multiplier=measures.length?product.match(PACKS_REGEX):null;
    if(multiplier&&measures[0][1]) return;

    const label=multiplier?product.replace(PACKS_REGEX,''):product;
    const match=catalog.find(([alias])=>label===alias||label.endsWith(' '+alias)&&COUNT_REGEX.test(label.slice(0,-alias.length)));
    if(!match) return;

    const [alias,name,unit]=match;
    const prefix=label.slice(0,-alias.length).match(COUNT_REGEX);
    if(prefix&&measures.length) return;

    const [,packs=multiplier?.[1]||multiplier?.[2]||'1',size=prefix?.[1],measure='pcs']=measures[0]||[];
    const scale={g:{kg:1000,g:1},ml:{ml:1,cl:10,l:1000,litre:1000,litres:1000,liter:1000,liters:1000},pcs:{pcs:1,pc:1,piece:1,pieces:1,pack:1,ct:1,ks:1},slices:{slice:1,slices:1}};
    const n=Number(packs)*Number(size?.replace(',','.'))*scale[unit]?.[measure];
    const limit=unit==='pcs'||unit==='slices'?100:25000;
    if(!Number.isInteger(n)||n<=0||n>limit) return;

    return [name,n];
  }

  function parseReceipt(text,units){
    const catalog=Object.entries(units).flatMap(([name,unit])=>[name,...aliases[name]||[]].map(alias=>[clean(alias),name,unit]));
    const matches=text.split('\n').map(line=>parseLine(line,catalog)).filter(Boolean);
    const items=matches.reduce((all,[name,n])=>({...all,[name]:(all[name]||0)+n}),{});

    return {items};
  }

  function combinePurchases(bought,checked,items,spent={}){
    const additions=Object.entries(items).map(([name,n])=>{
      const previous=Math.max(0,(bought[name]||0)-(checked[name]||0));

      return [name,previous+Math.max(0,n-(spent[name]||0))];
    });

    return {
      bought:{...bought,...Object.fromEntries(additions)},
      checked:Object.fromEntries(Object.entries(checked).filter(([name])=>!items[name]))
    };
  }

  const positive=entries=>Object.fromEntries(entries.filter(([,n])=>n>0));
  function spendChecked(checked,bought){
    const remaining=positive(Object.entries(checked).map(([name,n])=>[name,Math.min(n,bought[name]||0)]));
    const used=positive(Object.entries(checked).map(([name,n])=>[name,n-(remaining[name]||0)]));

    return {remaining,used};
  }

  function consume(home,bought,required){
    const take=(stock,other)=>positive(Object.entries(stock).map(([name,n])=>[name,Math.min(n,(required[name]||0)-(other[name]||0))]));
    const used={home:take(home,{}),bought:take(bought,home)};
    const left=(stock,spent)=>positive(Object.entries(stock).map(([name,n])=>[name,n-(spent[name]||0)]));

    return {home:left(home,used.home),bought:left(bought,used.bought),used};
  }

  // Confidence in the quantity, not a food safety or use-by date.
  function windowDays(name){
    if(['Chicken breast','Beef strips','Peeled shrimp'].includes(name)) return 2;
    if(['Spinach','Lettuce','Avocado','Blueberries','Cream','Milk','Oat milk','Coconut milk','Bread'].includes(name)) return 4;
    if(['Basmati rice','Pasta','Noodles','Rolled oats','Olive oil','Soy sauce','Protein powder','Cumin','Curry powder','Peanut butter','Garam masala','Biryani spice'].includes(name)) return 45;

    return 7;
  }

  function availableStock(stock,dates,now=Date.now()){
    return positive(Object.entries(stock).filter(([name,n])=>Number.isSafeInteger(n)&&now-dates[name]<windowDays(name)*86400000));
  }

  function rankMeals(options,stock,preferences,history){
    const score=({name,ingredients})=>{
      const tag=preferences[name]?.tag;
      if(tag==='Not for me') return -100;

      const affinity=['Cook again','Loved the taste'].includes(tag)?1:0;
      const familiar=Math.min(4,Math.max(0,(history[name]||0)-1))*0.15;
      const coverage=Object.entries(ingredients).reduce((sum,[key,n])=>{
        const weight=windowDays(key)<=4?2:1;

        return sum+weight*Math.min(1,(stock[key]||0)/n);
      },0);

      return affinity+familiar+coverage;
    };

    return options.map(meal=>({meal,value:score(meal)})).sort((a,b)=>b.value-a.value).map(({meal})=>meal);
  }

  return {parseReceipt,combinePurchases,consume,spendChecked,availableStock,rankMeals};
})();

if(typeof module!=='undefined') module.exports=Kitchen;
