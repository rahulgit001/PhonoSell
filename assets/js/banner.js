/* Banner section behavior */
(() => {
const $ = window.Phonosell.$;
/* ---------- Banner slider ---------- */
const quoteTarget = document.getElementById('quote') ? '#quote' : 'index.html#quote';
const SL=[
  {image:'assets/images/banners/banner_1.jpeg',alt:'Turn your old devices into instant cash with instant payouts at the best price.',cta:['Get an instant quote',quoteTarget]},
  {image:'assets/images/banners/banner_1.jpeg',alt:'Turn your old devices into instant cash with instant payouts at the best price.',cta:['Get an instant quote',quoteTarget]},
  {image:'assets/images/banners/banner_1.jpeg',alt:'',cta:['Get an instant quote',quoteTarget]},
  {image:'assets/images/banners/banner_1.jpeg',alt:'',cta:['Get an instant quote',quoteTarget]}
];
$('#track').innerHTML=SL.map((s,i)=>s.image
  ?`<div class="slide image-slide" role="group" aria-roledescription="slide" aria-label="${i+1} of ${SL.length}"><a class="banner-image-link" href="${s.cta[1]}" aria-label="${s.cta[0]}"><img src="${s.image}" alt="${s.alt}" width="2400" height="800" fetchpriority="high"></a></div>`
  :`<div class="slide" style="background:${s.bg}" role="group" aria-roledescription="slide" aria-label="${i+1} of ${SL.length}"><div class="wrap sg"><div><h2>${s.t}</h2><p>${s.s}</p><a class="btn" href="${s.cta[1]}">${s.cta[0]}</a><ul class="bd">${s.b.map(x=>`<li>✔ ${x}</li>`).join('')}</ul></div><div class="art" aria-hidden="true">${s.art}</div></div></div>`).join('');
SL.forEach((_,i)=>{const d=document.createElement('button');d.setAttribute('aria-label',`Go to slide ${i+1}`);d.onclick=()=>{go(i);play()};$('#dots').append(d)});
let si=0,timer;
function go(i){
  si=(i+SL.length)%SL.length;
  const activeSlide=$('#track').children[si];
  $('#slider').classList.toggle('image-active',!!activeSlide.querySelector('img'));
  $('#track').style.transform=`translateX(-${si*100}%)`;
  // Match the track height to the active slide and the image-banner CSS height.
  $('#track').style.height=`${activeSlide.offsetHeight}px`;
  [...$('#dots').children].forEach((d,j)=>d.classList.toggle('on',j===si));
  [...$('#track').children].forEach((el,j)=>el.inert=j!==si);
}
function play(){clearInterval(timer);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>go(si+1),5000)}
$('#prev').onclick=()=>{go(si-1);play()};
$('#next').onclick=()=>{go(si+1);play()};
window.addEventListener('resize',()=>go(si));
const sl=$('#slider');
sl.onmouseenter=()=>clearInterval(timer);sl.onmouseleave=play;
sl.addEventListener('focusin',()=>clearInterval(timer));sl.addEventListener('focusout',play);
let x0=null;
sl.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
sl.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50){go(si+(dx<0?1:-1));play()}x0=null});
go(0);play();
})();
