(() => {
  'use strict';
  document.addEventListener('play', event => {
    if (!(event.target instanceof HTMLVideoElement)) return;
    document.querySelectorAll('video').forEach(video => { if (video !== event.target) video.pause(); });
  }, true);
})();
