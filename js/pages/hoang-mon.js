/* Hoang Mon's approved six-page magazine and editorial image viewer. */
(() => {
  'use strict';

  const canvas = document.querySelector('.hoang-mon-canvas');
  if (!canvas) return;

  const spread = canvas.querySelector('#hm-spread');
  const previous = canvas.querySelector('#hm-prev');
  const next = canvas.querySelector('#hm-next');
  const count = canvas.querySelector('#hm-count');
  const zoom = canvas.querySelector('#hm-zoom');
  if (!spread || !previous || !next || !count || !zoom) return;

  const pages = [...document.getElementById('hm-magazine-pages').content.querySelectorAll('img')];
  let page = 0;

  function showPages() {
    const indices = page === 0 ? [0] : page === 5 ? [5] : [page, page + 1];
    const images = indices.map(index => pages[index].cloneNode(true));
    spread.replaceChildren(...images);
    count.textContent = `${indices.map(index => index + 1).join('–')} / 6`;
    previous.disabled = page === 0;
    next.disabled = page === 5;
    spread.classList.remove('hm-turn');
    void spread.offsetWidth;
    spread.classList.add('hm-turn');
  }

  next.addEventListener('click', () => {
    page = page === 0 ? 1 : Math.min(5, page + 2);
    showPages();
  });
  previous.addEventListener('click', () => {
    page = page === 1 ? 0 : Math.max(0, page - 2);
    showPages();
  });
  canvas.addEventListener('click', event => {
    const image = event.target.closest('.hm-gallery img, .hm-spread img');
    if (!image) return;
    zoom.querySelector('img').src = image.src;
    zoom.showModal();
  });
  zoom.querySelector('[data-hm-close]').addEventListener('click', () => zoom.close());
  document.addEventListener('keydown', event => {
    if (zoom.open) return;
    if (event.key === 'ArrowRight' && !next.disabled) next.click();
    if (event.key === 'ArrowLeft' && !previous.disabled) previous.click();
  });
  showPages();
})();
