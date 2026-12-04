/* Footer section behavior */
(() => {
if(document.getElementById('quote'))return;
document.querySelectorAll('footer a[href="#quote"]').forEach(link=>{
  link.href='index.html#quote';
});
})();
