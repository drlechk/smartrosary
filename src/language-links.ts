// Only change page links. Downloads, third-party links and audio filters retain their URLs.
function localizeLinks() {
  const root = document.documentElement;
  const lang = root.lang.split('-')[0];
  if (!lang || !/^(de|en|pl|es|fr|pt|it|la)$/.test(lang)) return;
  for (const anchor of document.querySelectorAll<HTMLAnchorElement>('a[href]:not([download])')) {
    if (anchor.hreflang) {
      if (anchor.hreflang === lang) anchor.setAttribute('aria-current','page');
      else anchor.removeAttribute('aria-current');
      continue;
    }
    if (anchor.getAttribute('href')?.startsWith('#')) continue;
    const url = new URL(anchor.href, location.href);
    const app = url.pathname.match(/^\/(smartrosary-desktop-app|smartrosary-ha)\/(?:[a-z]{2}\.html)?$/);
    if (url.origin === 'https://drlechk.github.io' && app) {
      const language = lang === 'it' || lang === 'la' ? 'en' : lang;
      url.pathname = '/' + app[1] + '/' + language + '.html';
      url.searchParams.delete('lang');
      if (anchor.href !== url.href) anchor.href = url.href;
      continue;
    }
    const published = url.hostname === 'drlechk.github.io' &&
      /^\/smartrosary(?:-(?:dashboard|web-installer|howto|history-editor|intentions(?:-editor)?|audio))?\//.test(url.pathname);
    const local = root.dataset.site === 'landing-page' && url.origin === location.origin;
    if (!(published || local) || !/(?:\/|\.html)$/.test(url.pathname)) continue;
    const page = url.pathname.match(/^\/smartrosary\/(?:(app|privacy|about)(?:-[a-z]{2})?\.html|[a-z]{2}\.html)?$/);
    if (published && /\/smartrosary-howto\/howto\/(?:guide|companion|dashboard)-[a-z]{2}\.html$/.test(url.pathname)) {
      url.pathname = url.pathname.replace(/-[a-z]{2}\.html$/, '-'+lang+'.html');
      url.searchParams.delete('lang');
    } else if (published && page && root.dataset.locale) {
      url.pathname = '/smartrosary/' + (page[1] ? page[1]+'-' : '') + lang + '.html';
      url.searchParams.delete('lang');
    } else {
      url.searchParams.set(url.pathname.includes('/smartrosary-audio/') ? 'ui' : 'lang',lang);
    }
    if (anchor.href !== url.href) anchor.href = url.href;
  }
  const current = new URL(location.href);
  const parameter = root.dataset.site === 'audio' ? 'ui' : 'lang';
  if (root.dataset.locale) {
    const alt = document.querySelector<HTMLLinkElement>('link[hreflang="'+lang+'"]');
    if (alt) {
      current.pathname = current.pathname.replace(/[^/]+$/,new URL(alt.href).pathname.split('/').pop()!);
      current.searchParams.delete('lang');
      if (current.href !== location.href) {
        try { history.replaceState(history.state,'',current); } catch { /* Local file preview. */ }
      }
      const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (canonical) canonical.href = alt.href;
    }
  } else if (current.searchParams.has(parameter) && current.searchParams.get(parameter) !== lang) {
    current.searchParams.set(parameter,lang);
    try { history.replaceState(history.state,'',current); } catch { /* Local file preview. */ }
  }
}

// Let each page initialize its picker before updating incoming query parameters.
window.addEventListener('DOMContentLoaded',() => setTimeout(() => {
  new MutationObserver(localizeLinks).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  localizeLinks();
},0));
window.addEventListener('pageshow',localizeLinks);
export {};
