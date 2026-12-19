/* Storage can be unavailable under file URLs or privacy settings. */
(() => {
  'use strict';
  const memory = Object.create(null);
  const preferences = {
    get(key, fallback = null) {
      try { return localStorage.getItem(key) ?? memory[key] ?? fallback; }
      catch { return memory[key] ?? fallback; }
    },
    set(key, value) {
      memory[key] = String(value);
      try { localStorage.setItem(key, String(value)); } catch { /* Use memory. */ }
    }
  };
  window.Portfolio = { preferences };
  document.documentElement.dataset.theme = preferences.get('thao-theme', 'light');
})();
