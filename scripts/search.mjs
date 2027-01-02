import { createHash } from 'node:crypto';
import { cpSync, readFileSync, writeFileSync } from 'node:fs';
import { JSDOM, VirtualConsole } from 'jsdom';

const base = 'https://drlechk.github.io/smartrosary/';
const languages = ['pl','en','de','fr','es','pt'];
const keywords = JSON.parse(readFileSync('src/keywords.json','utf8'));
const defaultKeywords = [...new Set(languages.flatMap(lang => keywords[lang].split(', ')))].join(', ');
const locales = { pl:'pl_PL', en:'en_US', de:'de_DE', fr:'fr_FR', es:'es_ES', pt:'pt_PT' };
const read = file => readFileSync(file, 'utf8');
const pageSource = file => 'pages/' + file;
const site = read('design/site.js');
const changelog = read(pageSource('app-changelog.js'));
// The normal build and forks never fetch or embed the author's personal story.
const storyRoot = process.argv[2] === '--story' && process.argv[3];
if (storyRoot && process.env.GITHUB_REPOSITORY && process.env.GITHUB_REPOSITORY !== 'drlechk/smartrosary') {
  throw Error('Personal stories are excluded from fork builds.');
}
// The author comes from the same public biography that the official build includes.
const authorName = storyRoot && JSON.parse(read(storyRoot+'/pl.json')).name.match(/<strong>([^<]+)<\/strong>/)[1];
const check = process.argv.includes('--check');
function save(file, content) {
  if (storyRoot) writeFileSync('dist/'+file,content);
  else if (!check) writeFileSync(pageSource(file), content);
  else if (read(pageSource(file)) !== content) throw Error('Run npm run compile to refresh ' + pageSource(file));
}

// The public site combines the story and product displays from two repos.
// Refresh both the screen URL and the referring stylesheet when a capture changes.
function versioned(file) {
  const digest = createHash('sha256').update(readFileSync('dist/design/'+file)).digest('hex');
  return file+'?v='+digest.slice(0,10);
}
function displayStylesheet(file) {
  const css = read('dist/design/'+file);
  const updated = css.replace(/url\("(displays\/[a-z-]+\.webp)(?:\?v=[a-f0-9]+)?"\)/g,
    (_,screen) => 'url("'+versioned(screen)+'")');
  writeFileSync('dist/design/'+file, updated);
  return 'design/'+versioned(file);
}
const landingStyle = storyRoot && displayStylesheet('landing.css');
let aboutStyle;

const localized = (page, lang) => (page === 'index' ? '' : page+'-') + lang+'.html';
const pageUrl = (page, lang) => base + (lang ? localized(page,lang) : page === 'index' ? '' : page+'.html');
const escape = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');

// Only run the project's own scripts, offline. Copy translated content into a clean
// template so the live page still initializes its gallery, header and menus once.
async function translated(html,page,lang) {
  const log = new VirtualConsole();
  const errors = [];
  log.on('jsdomError', e => errors.push(e));
  const live = new JSDOM(html, {url:pageUrl(page,lang), runScripts:'outside-only',virtualConsole:log});
  const w = live.window;
  const doc = w.document;
  doc.documentElement.dataset.locale = lang;
  w.matchMedia = () => ({matches:false,addEventListener(){}});
  try {
    if (page === 'app') w.eval(changelog);
    w.eval(doc.querySelector('body script:not([src])').textContent);
    w.eval(site);
    await new Promise(resolve => w.addEventListener('load',resolve,{once:true}));
    if (errors.length) throw errors[0];
    if (doc.documentElement.lang !== lang) throw Error('Missing translation: '+page+' '+lang);
    const copy = new JSDOM(html);
    const target = copy.window.document;
    target.documentElement.lang = lang;
    target.documentElement.dataset.locale = lang;
    target.querySelector('#lang option[value="'+lang+'"]').setAttribute('selected','');
    for (const selector of ['[data-i18n]','[data-product]','[data-history]','[data-welcome]','[data-hardware]',
      '#rosary-heading','#rosary-copy','#rosary-action','#dashboard-heading','#dashboard-copy','#dashboard-action','.sr-tour-caption',
      '#language-label','#app-heading','#app-description','#wallpaper-heading','.sr-wallpapers > div > p',
      '.sr-wallpapers > div > a','.sr-wallpapers > div > small','[data-style]','#browse-wallpapers span',
      '#share-title','[data-share-label]','.sr-wordmark span','#privacy-content']) {
      const sources = doc.querySelectorAll(selector);
      target.querySelectorAll(selector).forEach((el,i) => { el.innerHTML = sources[i].innerHTML; });
    }
    for (const selector of ['.sr-chapters','.sr-film-link','#smart-home','#smart-assistant','#travel-case','.sr-quick','.sr-tour-buttons','.sr-ai','.sr-prayer-guides','.sr-language-request','button[data-show-email]']) {
      const sources = doc.querySelectorAll(selector);
      target.querySelectorAll(selector).forEach((el,i) => { el.outerHTML = sources[i].outerHTML; });
    }
    for (const button of target.querySelectorAll('[data-hero]')) {
      const source = doc.querySelector('[data-hero="'+button.dataset.hero+'"]');
      if (source?.title) button.setAttribute('aria-label',source.title);
    }
    for (const selector of ['.sr-hand img','.sr-handed img','.sr-train','.sr-evening','.sr-exam','.sr-road img','.sr-display','.sr-phones img','.sr-dashboards img','.sr-rosaries img']) {
      const sources = doc.querySelectorAll(selector);
      target.querySelectorAll(selector).forEach((el,i) => {
        // The entire Home Assistant tour was copied above. Its index shifts
        // when the live Dashboard adds its offscreen slides.
        if (el.closest('#automation-tour')) return;
        el.alt = sources[i].alt;
        el.src = sources[i].getAttribute('src');
      });
    }
    for (const a of target.querySelectorAll('a[href]')) {
      if (a.hreflang) continue;
      const path = a.getAttribute('href').split('?')[0];
      if (a.closest('.sr-faq') || a.id==='rosary-action') {
        const url = new URL(a.href);
        url.pathname=url.pathname.replace(/(guide|companion|dashboard)\.html$/, '$1-'+lang+'.html');
        url.searchParams.delete('lang');
        a.href=url.href;
      }
      if (path.startsWith('https://drlechk.github.io/smartrosary-desktop-app/'))
        a.href='https://drlechk.github.io/smartrosary-desktop-app/'+lang+'.html';
      if (path === base || path === './') a.href = localized('index',lang);
      if (path === 'about.html') a.href = localized('about',lang);
      if (path === 'app.html') a.href = localized('app',lang);
      if (path === 'privacy.html') a.href = localized('privacy',lang);
      if (a.href.includes('010_onoff.html?lang=')) a.href = a.href.replace('lang=pl','lang='+lang);
    }
    const result = {
      html:copy.serialize().replace(/[ \t]+$/gm,''), title:doc.title, description:doc.querySelector('meta[name=description]').content,
      alt:doc.querySelector('.sr-hand img, .sr-phones [data-view=statistics]')?.alt
    };
    copy.window.close();
    return result;
  } finally { w.close(); }
}

function search(html, page, locale, {title,description,alt}) {
  const lang = locale || 'pl';
  const url = pageUrl(page,locale);
  const terms = ['index','app'].includes(page) ? (locale ? keywords[locale] : defaultKeywords) : null;
  const image = page === 'index' ? {url:base+'design/smartrosary-hand-pl.jpg',width:1200,height:800} :
    page === 'about' ? {url:base+'design/about/werkbank.webp',width:1536,height:1024} :
    page === 'app' ? {url:base+'design/companion/'+lang+'-light-statistics.webp',width:550,height:1143} : null;
  const data = {
    '@context':'https://schema.org','@type':'WebPage',url,name:title,description,
    inLanguage:locale || languages,
    ...(terms && {keywords:terms}),
    ...(storyRoot && ['index','about'].includes(page) && {author:{
      '@type':'Person', '@id':base+'about.html#author', name:authorName, url:pageUrl('about',locale)
    }}),
    isPartOf:{'@type':'WebSite','@id':base+'#website',url:base,name:'Smart Rosary'},
    ...(image && {primaryImageOfPage:{'@type':'ImageObject',...image,caption:alt},image:image.url})
  };
  const meta = (key,value) => '<meta '+(key.startsWith('og:')?'property':'name')+'="'+key+'" content="'+escape(String(value))+'">';
  const head = [
    '<title>'+escape(title)+'</title>',
    '<meta id="meta-description" name="description" content="'+escape(description)+'">',
    ...(terms ? [meta('keywords',terms)] : []),
    '<link rel="canonical" href="'+url+'">',
    ...[...languages,'x-default'].map(l => '<link rel="alternate" hreflang="'+l+'" href="'+pageUrl(page,l==='x-default'?null:l)+'">'),
    meta('robots','index,follow,max-image-preview:large'),
    meta('og:type','website'),meta('og:site_name','Smart Rosary'),meta('og:locale',locales[lang]),
    meta('og:url',url),meta('og:title',title),meta('og:description',description),
    ...(image ? [meta('og:image',image.url),meta('og:image:type',page==='index'?'image/jpeg':'image/webp'),
      meta('og:image:width',image.width),meta('og:image:height',image.height),meta('og:image:alt',alt),
      meta('twitter:card','summary_large_image'),meta('twitter:image',image.url),meta('twitter:image:alt',alt)] : []),
    '<script type="application/ld+json">\n'+JSON.stringify(data,null,2).replaceAll('<','\\u003c')+'\n  </script>'
  ];
  return html.replace(/<!-- search:start -->[\s\S]*?<!-- search:end -->/,() =>
    '<!-- search:start -->\n  '+head.join('\n  ')+'\n  <!-- search:end -->').trimEnd()+'\n';
}

function withStoryLinks(html) {
  const title = JSON.parse(read(storyRoot+'/pl.json')).about;
  const link = '<a href="about.html" data-i18n="about">'+escape(title)+'</a>';
  const philosophy = `<div class="sr-philosophy">
          <strong id="project-author">${escape(authorName)} · Smart Rosary</strong>
          <p data-i18n="philosophy">Chcę, by w codziennym życiu łatwiej było znaleźć chwilę na różaniec. Dlatego udostępniam Smart Rosary bezpłatnie.</p>
          <a data-i18n="philosophyLink" href="about.html">Więcej o nas i naszej filozofii</a>
        </div>`;
  const responsibility = '<a data-ai-responsibility href="about-pl.html#ki">Korzystaj ze sztucznej inteligencji odpowiedzialnie</a>';
  return html.replace('<!-- ai-responsibility -->',responsibility).replace('<!-- project-philosophy -->',philosophy).replace(/^( +)((?:<li>.*data-i18n="mobileApp"|<a id="desktop-page").*)$/gm, (_,indent,item) =>
    indent+item+'\n'+indent+(item.startsWith('<li>') ? '<li>'+link+'</li>' : link));
}

// The personal page and its footer links stay out of fork builds.
function storyFooter(html,page,lang) {
  const code=lang || 'pl';
  const names = {pl:'Polski',en:'English',de:'Deutsch',fr:'Français',es:'Español',pt:'Português'};
  const links = languages.map(key=>'<a lang="'+key+'" hreflang="'+key+'" href="'+localized(page,key)+'"'+
    (key===code?' aria-current="page"':'')+'>'+names[key]+'</a>').join('');
  if (page==='index' && lang) html=html.replace('</footer>','<div class="sr-foot-languages">'+links+'</div></footer>');
  if (!storyRoot) return html;
  const label=JSON.parse(read(storyRoot+'/'+code+'.json')).about;
  const home=page==='index'?'':'<a data-story-home href="'+code+'.html">Smart Rosary</a>';
  return html.replace('</footer>',home+'<a data-story-about href="about-'+code+'.html">'+escape(label)+'</a></footer>');
}

// Content release dates across the published translations. Update only the
// affected pages, including About when its pinned story or images change.
const modified = {
  index: '2027-01-01',
  app: '2027-01-01',
  privacy: '2026-12-16',
  about: '2026-12-31'
};
const entry = (page,lang) => '  <url><loc>'+pageUrl(page,lang)+'</loc><lastmod>'+modified[page]+'</lastmod>';
const entries = [];
for (const page of ['index','app','privacy']) {
  const file = page+'.html';
  const source = read(pageSource(file));
  const html = storyRoot && page === 'index' ? withStoryLinks(source)
    .replace(/design\/landing\.css(?:\?[^"]*)?"/, landingStyle+'"') : source;
  for (const lang of languages) {
    const rendered = await translated(html,page,lang);
    if (lang==='pl') save(file,search(storyFooter(html,page,null),page,null,rendered));
    save(localized(page,lang),search(storyFooter(rendered.html,page,lang),page,lang,rendered));
  }
  for (const lang of [null,...languages]) {
    const images = page === 'index' ? ['smartrosary-hand-pl.jpg','waveshare-hand.webp','waveshare-train.webp','waveshare-evening.webp'] :
      page === 'app' ? ['statistics','home'].map(view => 'companion/'+(lang||'pl')+'-light-'+view+'.webp') : [];
    entries.push(entry(page,lang)+
      images.map(path => '<image:image><image:loc>'+base+'design/'+path+'</image:loc></image:image>').join('')+'</url>');
  }
}
function calendarData(lang,ui) {
  const catalog=JSON.parse(read(process.argv[4] || '../smartrosary-intentions/intentions-data.json'));
  const adoption=lang==='pl'?'duchowa-adopcja':'duchowa-adopcja-'+lang;
  const editions=new RegExp('^papal-\\d{4}-'+lang+'$');
  const items=catalog.items.filter(({id})=>id===adoption || editions.test(id))
    .map(({id,label,months,entries,sourceUrl})=>({id,label,months,entries,sourceUrl}));
  if (!items.some(i=>i.id===adoption && i.entries.length===1 && i.entries[0].title))
    throw Error('Missing adoption prayer for '+lang);
  // Only this reviewed 2026 calendar follows the papal intentions.
  // Never infer that other parish calendars are papal editions.
  const {papalLabel2026, papal2026, ...labels}=ui;
  const id='papal-2026-'+lang;
  if (!items.some(item=>item.id===id)) {
    const source=catalog.items.find(item=>item.id==='pmkdus-2026');
    const prayers=lang==='pl' ? source?.entries.map(entry=>entry.desc) : papal2026;
    if (source?.months?.length!==12 || prayers?.length!==12 ||
        !prayers.every(text=>typeof text==='string' && text.trim()) ||
        !source.months.every((key,index)=>key==='2026-'+String(index+1).padStart(2,'0')))
      throw Error('Incomplete 2026 prayer calendar for '+lang);
    const format=new Intl.DateTimeFormat(lang,{month:'long',year:'numeric'});
    const entries=prayers.map((desc,index)=>{
      const month=format.format(new Date(2026,index,1));
      return {title:month[0].toLocaleUpperCase(lang)+month.slice(1),desc};
    });
    items.push({id,label:papalLabel2026,months:source.months,entries});
  }
  return JSON.stringify({ui:labels,items}).replaceAll('<','\\u003c');
}

function about(locale) {
  const lang = locale || 'pl';
  const copy = JSON.parse(read(storyRoot+'/'+lang+'.json'));
  const options = languages.map(code =>
    '<option value="'+code+'"'+(lang===code?' selected':'')+'>'+code.toUpperCase()+'</option>').join('');
  const screens = ['statistics','history'].map(view => {
    const caption = view==='history' ? copy.week : copy.stats;
    const photo = mode => '<img loading="lazy" src="design/companion/'+lang+'-'+mode+'-'+view+
      '.webp" width="550" height="1143" class="'+(mode==='light'?'hell':'dunkel')+'" alt="'+escape(caption)+'">';
    return '<figure>'+photo('light')+photo('dark')+'<figcaption>'+caption+'</figcaption></figure>';
  }).join('\n');
  const prayers = copy.prayers.map(([title,text],i) =>
    '<div aria-hidden="'+(i!==0)+'"><h3>'+escape(title)+'</h3><p>'+escape(text)+'</p></div>'
  ).join('\n');
  const home = new JSDOM(read(pageSource('index.html')));
  const examImage = home.window.document.querySelector('.sr-photo--exam img').getAttribute('src');
  const baseCss = home.window.document.querySelector('link[href^="design/base.css"]').getAttribute('href');
  home.window.close();
  const fields = {lang,options,screens,prayers,examImage,
    calendarData:calendarData(lang,copy.calendar), calendarScript:read(storyRoot+'/calendar.js'),
    prayerCount:copy.prayers.length,locale:locale?' data-locale="'+lang+'"':''};
  const html = read(storyRoot+'/template.html')
    .replace('design/about/pmk.png','design/'+versioned('about/pmk.png'))
    .replace('design/about.css',aboutStyle)
    .replace(/design\/base\.css(?:\?[^"]*)?"/,baseCss+'"').replace(/{{([\w.]+)}}/g, (_,key) => {
    const text = key.startsWith('copy.') ? key.split('.').slice(1).reduce((obj,k)=>obj?.[k],copy) : fields[key];
    if (text == null) throw Error('Missing about translation '+key+' in '+lang);
    return text;
  });
  const title = authorName+' · Smart Rosary · '+copy.about;
  const description = copy.name.replace(/<[^>]*>/g,'');
  return search(html,'about',locale,{title,description,alt:copy.desk});
}

if (storyRoot) {
  cpSync(storyRoot+'/images','dist/design/about',{
    recursive:true,filter:path=>!/\/(auswahl|dezember|duchowa|monatstext)([-.]|$)/.test(path)
  });
  cpSync(storyRoot+'/about.css','dist/design/about.css');
  aboutStyle = displayStylesheet('about.css');
  for (const lang of [null,...languages]) {
    save(lang ? localized('about',lang) : 'about.html',about(lang));
    entries.push(entry('about',lang)+
      ['werkbank.webp','flug.webp'].map(file => '<image:image><image:loc>'+base+'design/about/'+file+'</image:loc></image:image>').join('')+'</url>');
  }
}
save('sitemap.xml', ['<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ...entries,'</urlset>',''].join('\n'));
