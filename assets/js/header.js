/* Header section behavior */
(() => {
const $ = window.Phonosell.$;
/* ---------- Header device search ---------- */
const all=[];Object.entries(window.Phonosell.DATA).forEach(([c,v])=>Object.keys(v.models).forEach(m=>all.push([c,m])));
const searchInput=$('#q'),suggestions=$('#sg');
function pick(c,m){
  if(!searchInput||!suggestions)return;
  if(window.Phonosell.selectQuote) window.Phonosell.selectQuote(c,m);
  suggestions.style.display='none';searchInput.value='';
}
if(searchInput&&suggestions){
  searchInput.oninput=e=>{
    const v=e.target.value.toLowerCase().trim();
    const r=v?all.filter(a=>a[1].toLowerCase().includes(v)).slice(0,6):[];
    suggestions.innerHTML='';suggestions.style.display=r.length?'block':'none';
    r.forEach(([c,m])=>{const b=document.createElement('button');b.textContent=`${m} · sell`;b.onclick=()=>pick(c,m);suggestions.append(b)});
  };
  document.addEventListener('click',e=>{if(!e.target.closest('.search'))suggestions.style.display='none'});
}

/* ---------- Light/dark theme toggle ---------- */
const themeRoot=document.documentElement,themeButton=$('#theme');
const savedTheme=localStorage.getItem('phonosell-theme');
themeRoot.dataset.theme=savedTheme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
function syncThemeButton(){
  const dark=themeRoot.dataset.theme==='dark';
  themeButton.textContent=dark?'☀':'☾';
  themeButton.setAttribute('aria-label',`Switch to ${dark?'light':'dark'} mode`);
  themeButton.title=`Switch to ${dark?'light':'dark'} mode`;
}
syncThemeButton();
themeButton.onclick=()=>{
  themeRoot.dataset.theme=themeRoot.dataset.theme==='dark'?'light':'dark';
  localStorage.setItem('phonosell-theme',themeRoot.dataset.theme);
  syncThemeButton();
};

/* ---------- Sign-in dialog ---------- */
const signinDialog=$('#signinDialog');
$('#signinBtn').onclick=()=>signinDialog.showModal();
$('#signinClose').onclick=()=>signinDialog.close();
signinDialog.addEventListener('click',e=>{
  if(e.target===signinDialog)signinDialog.close();
});
$('#signinForm').onsubmit=e=>{
  e.preventDefault();
  $('#signinNote').textContent='OTP sign-in is not connected yet. Please call or WhatsApp us at +91 77660 71191.';
};
})();
