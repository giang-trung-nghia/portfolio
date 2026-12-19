(() => {
  'use strict';
  const template = document.getElementById('media-dialog-template');
  if (!template) return;
  const base = new URL('../', document.querySelector('script[src$="gallery.js"]').src);
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-image], [data-video]');
    if (!trigger) return;
    document.querySelectorAll('video').forEach(video => video.pause());
    const dialog = template.content.querySelector('dialog').cloneNode(true);
    const image = trigger.dataset.image;
    const media = document.createElement(image ? 'img' : 'video');
    media.src = new URL(image || trigger.dataset.video, base);
    if (image) media.alt = trigger.querySelector('img')?.alt || template.dataset.imageAlt;
    else { media.controls = true; media.playsInline = true; }
    dialog.querySelector('[data-media-host]').append(media);
    document.body.append(dialog);
    dialog.showModal();
    if (!image) media.play().catch(() => {});
    dialog.querySelector('.close-media').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => { if (!image) media.pause(); dialog.remove(); });
  });
})();
