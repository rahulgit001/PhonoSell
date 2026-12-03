/* Hero section behavior */
(() => {
/* Animate trust statistics once they enter the viewport. */
const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (!entry.isIntersecting) return;
  io.unobserve(entry.target);
  const element = entry.target;
  const value = Number(element.dataset.n);
  const decimals = Number(element.dataset.d) || 0;
  const start = performance.now();
  (function animate(now) {
    const progress = Math.min(1, (now - start) / 1200);
    element.textContent =
      (element.dataset.p || '') +
      (value * progress).toFixed(decimals) +
      (element.dataset.s || '');
    if (progress < 1) requestAnimationFrame(animate);
  })(start);
}));
document.querySelectorAll('[data-n]').forEach((element) => io.observe(element));

/* ---------- Hero quote form and model selection ---------- */
const $ = window.Phonosell.$;
const money = window.Phonosell.money;
const toast = window.Phonosell.toast;
const DATA = window.Phonosell.DATA;
const st = window.Phonosell.state;
const quoteParams = new URLSearchParams(location.search);
const requestedCategory = quoteParams.get('category');
const requestedModel = quoteParams.get('model');
const hasRequestedModel = Boolean(
  requestedCategory &&
  requestedModel &&
  Object.prototype.hasOwnProperty.call(DATA, requestedCategory) &&
  Object.prototype.hasOwnProperty.call(DATA[requestedCategory].models, requestedModel)
);
if (hasRequestedModel) st.cat = requestedCategory;
const cats=$('#cats');
const modelSelect=$('#model'),storageSelect=$('#storage'),priceValue=$('#pv');
const quoteModelSearch=$('#modelSearchQuote'),quoteModelSuggestions=$('#modelQuoteSuggestions');
const quoteReady=Boolean(cats&&modelSelect&&storageSelect&&priceValue);
if(quoteReady)Object.entries(DATA).forEach(([k,v])=>{
  const b=document.createElement('button');b.type='button';b.className='cat';b.setAttribute('role','radio');
  b.innerHTML=`<span>${v.icon}</span>${k}`;b.onclick=()=>{st.cat=k;st.extra=0;fillModels();paint()};cats.append(b)});

function fillModels(sel){
  if(!quoteReady)return;
  const m=DATA[st.cat].models;
  modelSelect.innerHTML=Object.keys(m).map(n=>`<option>${n}</option>`).join('');
  if(sel)modelSelect.value=sel;
  fillStorage();
  if(quoteModelSearch)quoteModelSearch.value=modelSelect.value;
}
function fillStorage(){
  if(!quoteReady)return;
  const m=DATA[st.cat].models[modelSelect.value];
  if(!m)return;
  storageSelect.innerHTML=m.st.map(s=>`<option value="${s}">${s?(s>=512?(s/1000>=1&&s!==512?s+' GB':s+' GB'):s+' GB'):'Standard'}</option>`).join('');
}
function price(){
  if(!quoteReady)return 0;
  const m=DATA[st.cat].models[modelSelect.value]; if(!m)return 0;
  const idx=m.st.indexOf(+storageSelect.value);
  const raw=m.base*(1+.08*Math.max(idx,0))+st.extra;
  return Math.round(raw/10)*10;
}
function paint(){
  if(!quoteReady)return;
  [...cats.children].forEach((b,i)=>{const on=Object.keys(DATA)[i]===st.cat;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});
  animate(priceValue,price());
}
let cur=0;
function animate(el,to){
  if(!el)return;
  const from=cur,t0=performance.now();cur=to;
  (function f(t){const p=Math.min(1,(t-t0)/400);el.textContent=money(Math.round(from+(to-from)*p));if(p<1)requestAnimationFrame(f)})(t0);
}
if(quoteReady){
  modelSelect.onchange=()=>{
    fillStorage();
    if(quoteModelSearch)quoteModelSearch.value=modelSelect.value;
    paint();
  };
  storageSelect.onchange=paint;
  if(quoteModelSearch&&quoteModelSuggestions){
    let activeModelIndex=-1;
    const renderQuoteModels=()=>{
      const query=quoteModelSearch.value.trim().toLowerCase();
      const models=Object.keys(DATA[st.cat].models).filter(name=>name.toLowerCase().includes(query)).slice(0,8);
      quoteModelSuggestions.replaceChildren();
      activeModelIndex=-1;
      if(!query){
        quoteModelSuggestions.hidden=true;
        quoteModelSearch.setAttribute('aria-expanded','false');
        return;
      }
      if(!models.length){
        quoteModelSuggestions.hidden=false;
        quoteModelSearch.setAttribute('aria-expanded','true');
        quoteModelSuggestions.innerHTML='<button class="model-quote-option" type="button" disabled>No matching model</button>';
        return;
      }
      models.forEach((name,index)=>{
        const option=document.createElement('button');
        option.type='button';
        option.className='model-quote-option';
        option.setAttribute('role','option');
        option.textContent=name;
        option.onclick=()=>{
          modelSelect.value=name;
          quoteModelSearch.value=name;
          quoteModelSuggestions.hidden=true;
          quoteModelSearch.setAttribute('aria-expanded','false');
          fillStorage();
          paint();
        };
        option.dataset.index=String(index);
        quoteModelSuggestions.append(option);
      });
      quoteModelSuggestions.hidden=false;
      quoteModelSearch.setAttribute('aria-expanded','true');
    };
    quoteModelSearch.oninput=renderQuoteModels;
    quoteModelSearch.onkeydown=e=>{
      const options=[...quoteModelSuggestions.querySelectorAll('.model-quote-option:not(:disabled)')];
      if(e.key==='ArrowDown'&&options.length){
        e.preventDefault();
        activeModelIndex=(activeModelIndex+1)%options.length;
      }else if(e.key==='ArrowUp'&&options.length){
        e.preventDefault();
        activeModelIndex=(activeModelIndex-1+options.length)%options.length;
      }else if(e.key==='Enter'&&options.length){
        e.preventDefault();
        options[activeModelIndex>=0?activeModelIndex:0].click();
        return;
      }else if(e.key==='Escape'){
        quoteModelSuggestions.hidden=true;
        quoteModelSearch.setAttribute('aria-expanded','false');
        return;
      }else return;
      options.forEach((option,index)=>option.classList.toggle('is-active',index===activeModelIndex));
    };
    quoteModelSearch.onfocus=()=>{
      if(quoteModelSearch.value)renderQuoteModels();
    };
    document.addEventListener('click',e=>{
      if(!e.target.closest('.model-select-wrap')){
        quoteModelSuggestions.hidden=true;
        quoteModelSearch.setAttribute('aria-expanded','false');
      }
    });
  }
  const sellButton=$('#sellGo');
  if(sellButton)sellButton.onclick=()=>toast(`Pickup request started for ${modelSelect.value} at ${priceValue.textContent}`);
  fillModels(hasRequestedModel?requestedModel:undefined);paint();
}

/* ---------- Device and brand selections ---------- */
document.querySelectorAll('.device-item[data-category]').forEach(item=>{
  item.addEventListener('click',()=>{
    if(!quoteReady)return;
    st.cat=item.dataset.category;
    st.extra=0;
    fillModels();
    paint();
  });
});
document.querySelectorAll('.phonosell_brand_logo img').forEach(image=>{
  const fallback=image.nextElementSibling;
  const showFallback=()=>{
    image.hidden=true;
    fallback.classList.add('is-visible');
  };
  image.addEventListener('error',showFallback,{once:true});
  image.addEventListener('load',()=>{
    image.hidden=false;
    fallback.classList.remove('is-visible');
  },{once:true});
  if(image.complete&&!image.naturalWidth)showFallback();
});
document.querySelectorAll('.brand-card img').forEach(image=>{
  const hideImage=()=>{image.hidden=true};
  image.addEventListener('error',hideImage,{once:true});
  if(image.complete&&!image.naturalWidth)hideImage();
});

/* ---------- Missing image fallback ---------- */
document.querySelectorAll('img').forEach(image=>{
  const showFallback=()=>{
    image.classList.add('is-broken');
    image.hidden=true;
  };
  image.addEventListener('error',showFallback,{once:true});
  if(image.complete&&!image.naturalWidth)showFallback();
});

document.querySelectorAll('.device-item[data-category], .brand-card').forEach(item=>{
  item.addEventListener('click',()=>{
    if(!quoteReady)return;
    st.cat=item.dataset.category||'Smartphone';
    st.extra=0;
    fillModels();
    paint();
  });
});
document.querySelectorAll('.brand-card[data-category], .quote-model[data-category], .popular-brand-tile[data-category], .brand-directory-card a[data-category], .phonosell_brand_card[data-category]').forEach(item=>{
  item.addEventListener('click',()=>{
    if(!quoteReady)return;
    st.cat=item.dataset.category;
    st.extra=0;
    fillModels(item.dataset.model);
    paint();
  });
});

window.Phonosell.selectQuote = (category, model) => {
  if (!quoteReady || !DATA[category]?.models?.[model]) return;
  st.cat = category;
  st.extra = 0;
  fillModels(model);
  paint();
  $('#quote')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
};
})();
