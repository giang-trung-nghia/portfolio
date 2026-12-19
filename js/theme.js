(() => {
  'use strict';
  const button = document.getElementById('theme');
  const apply = dark => {
    document.body.classList.toggle('dark', dark);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    button?.setAttribute('aria-pressed', String(dark));
  };
  apply(Portfolio.preferences.get('thao-theme') === 'dark');
  button?.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark');
    Portfolio.preferences.set('thao-theme', dark ? 'dark' : 'light');
    apply(dark);
  });
})();
