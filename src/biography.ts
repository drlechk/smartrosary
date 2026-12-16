const labels:Record<string, readonly [string,string]> = {
  de: ["Mehr erfahren", "Über diese Gruppe"],
  en: ["Learn more", "About this group"],
  pl: ["Dowiedz się więcej", "O tej grupie"],
  fr: ["En savoir plus", "À propos de ce groupe"],
  es: ["Más información", "Sobre este grupo"],
  pt: ["Saber mais", "Sobre este grupo"],
  it: ["Scopri di più", "Su questo gruppo"],
};

export type Biography = {infoUrl?:string, infoGroup?:boolean};

// Never prefetch or embed external pages. Only allow public articles on these hosts.
export function officialArticle(url:unknown) {
  if (typeof url !== 'string' || !/^https:\/\/(?:www\.causesanti\.va\/it\/santi-e-beati\/[a-z0-9-]+|www\.vaticannews\.va\/(?:it|en|de|es|fr|pt|pl)\/[a-z0-9\/-]+|www\.vatican\.va\/news_services\/liturgy\/saints\/[a-z0-9_-]+)\.html$/.test(url)) return;
  const source = url.startsWith('https://www.vaticannews.va/') ? 'Vatican News' :
    url.startsWith('https://www.causesanti.va/') ? 'causesanti.va' : 'vatican.va';
  const lang = source === 'vatican.va' ? 'es' : url.split('/')[3]!;
  return {url, source, lang};
}

export function showBiography(img:HTMLImageElement, link:HTMLAnchorElement, entry:Biography|undefined, lang:string) {
  const article = officialArticle(entry?.infoUrl);
  link.hidden = !article;
  img.classList.toggle('sr-linked-picture',!!article);
  img.onclick = null;
  link.removeAttribute('href');
  link.textContent = '';
  if (!article) return;
  const text = labels[lang] ?? labels.en!;
  link.href = article.url;
  link.hreflang = article.lang;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = (entry?.infoGroup ? text[1] : text[0])+' · '+article.source+' ('+article.lang.toUpperCase()+') ↗';
  link.setAttribute('aria-label',img.alt+' · '+link.textContent);
  img.onclick = () => link.click();
}
