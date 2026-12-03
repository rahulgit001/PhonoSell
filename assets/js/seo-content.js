/* Seo-Content section behavior */
(() => {
/* ---------- Blog article filters ---------- */
const blogFilters=[...document.querySelectorAll('.blog-section .tab')];
const blogCards=[...document.querySelectorAll('.blog-card')];
const blogStatus=$('#blogStatus');
const blogEmpty=$('#blogEmpty');
if(blogFilters.length&&blogStatus){
  blogFilters.forEach(button=>button.addEventListener('click',()=>{
    const category=button.dataset.f;
    let visible=0;
    blogFilters.forEach(filter=>filter.setAttribute('aria-pressed',String(filter===button)));
    blogCards.forEach(card=>{
      card.hidden=category!=='all'&&card.dataset.category!==category;
      if(!card.hidden)visible++;
    });
    blogStatus.textContent=`Showing ${visible} ${visible===1?'article':'articles'}`;
    if(blogEmpty){
      blogEmpty.hidden=visible!==0;
      blogEmpty.textContent=category==='news'?'No news articles yet.':'No articles in this topic yet.';
    }
  }));
}
})();
