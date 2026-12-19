/* Navigation uses ordinary relative links, so history and refresh stay native. */
(() => {
  'use strict';
  document.querySelectorAll('header a').forEach(link => {
    if (link.href === location.href) link.setAttribute('aria-current', 'page');
  });
})();
