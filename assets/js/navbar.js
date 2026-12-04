/* Navbar section behavior */
(() => {
const $ = window.Phonosell.$;
/* ---------- Category bar with dropdown mega menu ---------- */
const MENU=[
 {n:' Mobiles',links:[
  ['Apple','#quote'],
  ['Samsung','#quote'],
  ['OnePlus','#quote'],
  ['Google','#quote'],
  ['Motorola','#quote'],
  ['Vivo','#quote']
 ]},
 {n:' Laptops',links:[
  ['Apple','#quote'],
  ['Samsung','#quote'],
  ['OnePlus','#quote'],
  ['Google','#quote'],
  ['Motorola','#quote'],
  ['Vivo','#quote']
 ]},
 {n:'Tablets',links:[
  ['Apple','#quote'],
  ['OnePlus','#quote'],
  ['Xiaomi','#quote'],
  ['Motorola','#quote'],
  ['Samsung','#quote']
 ]},
 {n:'Watches',links:[
  ['Apple Watch','#quote'],
  ['Samsung','#quote'],
  ['OnePlus','#quote']
 ]},
 {n:'Cameras & More',links:[
  ['Sony','#quote'],
  ['DJI','#quote'],
  ['Nikon','#quote'],
  ['Canon','#quote'],
  ['Fujifilm','#quote']
 ]},
 {n:'Tv',links:[
  ['Sony','#quote'],
  ['DJI','#quote'],
  ['Nikon','#quote'],
  ['Canon','#quote'],
  ['Fujifilm','#quote']
 ]},
 {n:'Gaming Consoles',links:[
  ['Sony PlayStation','#quote'],
  ['Microsoft','#quote']
 ]},
//  {n:'FAQ',href:'#faq'},
//  {n:'About',href:'#about'},
 {n:'Blog & Tips',href:'#how'},
 {n:'Contact',href:'tel:+917766071191'},
 {n:'Track Your Order',href:'#reviews'}
];
const menu=$('#menu');
const quoteTarget=document.getElementById('quote')?'#quote':'index.html#quote';
MENU.forEach(m=>{
  const li=document.createElement('li');
  if(m.links){
    li.innerHTML=`<button type="button" class="top" aria-expanded="false" aria-haspopup="true">${m.n}<i>⌄</i></button>
      <div class="mega"><div class="wrap mg"><ul>${m.links.map(([label,url])=>`<li><a class="l" href="${url==='#quote'?quoteTarget:url}">${label}</a></li>`).join('')}</ul></div></div>`;
  }else{
    li.innerHTML=`<a class="top nav-link" href="${m.href}">${m.n}</a>`;
  }
  menu.append(li)});
const dd=[...menu.children].filter(l=>l.querySelector('.mega'));
const closeAll=()=>dd.forEach(l=>{l.classList.remove('open');l.querySelector('.top').setAttribute('aria-expanded','false')});
const openDd=l=>{closeAll();l.classList.add('open');l.querySelector('.top').setAttribute('aria-expanded','true')};
/* Keep the narrow-screen category menu keyboard and touch accessible. */
const mobileNavToggle=$('#mobileNavToggle');
const setMobileNavOpen=open=>{
  $('#subnav').classList.toggle('open',open);
  mobileNavToggle.setAttribute('aria-expanded',String(open));
};
mobileNavToggle.onclick=()=>setMobileNavOpen(!$('#subnav').classList.contains('open'));
const canHover=matchMedia('(hover:hover) and (min-width:901px)').matches;
dd.forEach(l=>{
  l.querySelector('.top').onclick=()=>canHover?openDd(l):(l.classList.contains('open')?closeAll():openDd(l));
  if(canHover){l.onmouseenter=()=>openDd(l);l.onmouseleave=closeAll}
});
document.addEventListener('click',e=>{
  if(!e.target.closest('#subnav')){
    closeAll();
    setMobileNavOpen(false);
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    closeAll();
    setMobileNavOpen(false);
  }
});
$('#subnav').addEventListener('click',e=>{
  if(e.target.closest('.mega a')||e.target.closest('.nav-link')){
    closeAll();
    setMobileNavOpen(false);
  }
});
})();
