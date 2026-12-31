const entryLinks = [...document.querySelectorAll('[data-entry] a[hreflang]')];
let language = 'it';
try {
  if (localStorage.getItem('language') === 'en') language = 'en';
} catch {}

const destination = new URL(entryLinks.find(link => link.hreflang === language).href);
destination.search = location.search;
destination.hash = location.hash || destination.hash;
if (destination.pathname !== location.pathname) location.replace(destination);
