/* Brands section behavior */
(() => {
const $ = window.Phonosell.$;
/* ---------- Popular brand carousel controls ---------- */
const brandsScroll=$('#brandsScroll');
if(brandsScroll&&$('#brandsLeft')&&$('#brandsRight')){
  const scrollBrands=direction=>brandsScroll.scrollBy({
    left:direction*brandsScroll.clientWidth*.75,
    behavior:'smooth'
  });
  $('#brandsLeft').onclick=()=>scrollBrands(-1);
  $('#brandsRight').onclick=()=>scrollBrands(1);
}
})();
