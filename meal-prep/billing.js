const Billing=(()=>{
  const TRIAL_DAYS=14;
  const DAY=86400000;
  // Sample prices for the prototype, not a pricing decision.
  const PLANS={
    yearly:{name:'Yearly',price:'€39.99 a year',detail:'€3.33 a month for the whole family'},
    monthly:{name:'Monthly',price:'€5.99 a month',detail:'For the whole family · cancel anytime'}
  };

  function status({trialStart,plan},now=Date.now()){
    if(PLANS[plan]) return {state:'active',plan};

    const daysLeft=Math.ceil((trialStart+TRIAL_DAYS*DAY-now)/DAY);

    return daysLeft>0?{state:'trial',daysLeft:Math.min(daysLeft,TRIAL_DAYS)}:{state:'expired'};
  }

  return {TRIAL_DAYS,PLANS,status};
})();

if(typeof module!=='undefined') module.exports=Billing;
