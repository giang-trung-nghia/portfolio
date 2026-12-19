(() => {
  'use strict';
  const dialog = document.getElementById('cg-dialog');
  if (!dialog) return;
  document.querySelectorAll('[data-cg-zoom]').forEach(image => {
    const open = () => { dialog.querySelector('img').src = image.src; dialog.showModal(); };
    image.addEventListener('click', open);
    image.addEventListener('keydown', event => { if (event.key === 'Enter') open(); });
  });
  dialog.querySelector('[data-dialog-close]')?.addEventListener('click', () => dialog.close());
})();
