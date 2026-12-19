/* Play the timeline highlight once, when the experience column first enters view. */
(() => {
  'use strict';
  const experience = document.querySelector('#about .about-experience');
  if (!experience || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      experience.classList.add('is-revealed');
      observer.disconnect();
    }
  }, { threshold: 0.15 });
  observer.observe(experience);
})();
