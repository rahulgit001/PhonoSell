/* Newsletter section behavior */
(() => {
// Newsletter submission
(() => {
  const form = document.querySelector('#newsletterForm');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    window.Phonosell?.toast('Thanks! Newsletter updates are coming soon.');
    form.reset();
  });
})();
})();
