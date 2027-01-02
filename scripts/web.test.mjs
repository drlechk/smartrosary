import { createHash } from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { basename, dirname, join, normalize } from 'node:path';
import { Script } from 'node:vm';

test('case preview links directly to the matching guide', () => {
  for (const code of ['de','en','pl','es','fr','pt','index']) {
    const lang = code === 'index' ? 'pl' : code;
    const page = readFileSync('dist/'+code+'.html','utf8');
    assert.ok(page.includes('https://drlechk.github.io/smartrosary-case/'+lang+'.html'));
    assert.ok(page.includes('design/travel-case.png'));
    assert.match(page, /id="dashboard-tour"(?:(?!<\/section>)[\s\S])*<\/section>\s*<section id="travel-case"(?:(?!<\/section>)[\s\S])*<\/section>\s*<section id="smart-assistant"/);
    const ai = page.split('id="smart-assistant"')[1].split('</section>')[0];
    for (const label of ['WebMCP','ChatGPT','Claude','Google Gemini','II','2027','dashboard-'+lang+'.html#webmcp-skill'])
      assert.ok(ai.includes(label),lang+' '+label);
    for(const view of ['list','chat','claude','gemini'])for(const mode of ['light','dark']){
      const path='design/skill/'+lang+'-'+view+'-'+mode+'.png';
      assert.ok(ai.includes(path));
      const image=readFileSync('dist/'+path);
      assert.equal(image.readUInt32BE(16),960);
      assert.equal(image.readUInt32BE(20),432);
    }
    assert.match(ai,/data-assistant="heading">[^<]*Skill/);
    assert.ok(ai.includes('href="https://github.com/drlechk/smartrosary-mcp/releases/latest/download/smartrosary-webmcp.zip" download="smartrosary-webmcp.zip"'));
    assert.equal(page.split('id="travel-case"').length, 2);
    assert.equal(ai.includes('href="about-'+lang+'.html#ki"'),process.env.SMARTROSARY_OFFICIAL==='1');
    if(process.env.SMARTROSARY_OFFICIAL==='1')assert.ok(readFileSync('dist/about-'+lang+'.html','utf8').includes('id="ki"'));
  }
  assert.ok(existsSync('dist/design/travel-case.png'));
  assert.ok(existsSync('dist/design/travel-case-open.png'));
  assert.ok(existsSync('dist/design/case-motion.webp'));
});

function pageLanguages(html) {
  const selector = html.split('id="lang"')[1].split('</select>')[0];
  return [...selector.matchAll(/<option value="([a-z]{2})"/g)].map(match => match[1]);
}

const official = process.env.SMARTROSARY_OFFICIAL === '1';

test('static pages live under pages and publish at the original URLs', () => {
  assert.deepEqual(readdirSync('.').filter(file => file.endsWith('.html')), []);
  assert.ok(!existsSync('dist/pages'));
  for (const file of readdirSync('pages').filter(file => file.endsWith('.html'))) {
    assert.ok(existsSync(join('dist', file)), file);
  }
  for (const file of ['favicon.svg', 'app-changelog.js']) {
    assert.deepEqual(readFileSync(join('dist', file)), readFileSync(join('pages', file)));
  }
});

test('personal pages, assets and links are only included on the official site', () => {
  for (const dir of ['design/about','design/about.css','about.html']) {
    assert.equal(existsSync('dist/'+dir),official,dir);
  }
  for (const lang of ['pl','de','fr','es','pt','en']) {
    const file = 'about-'+lang+'.html';
    assert.equal(existsSync('dist/'+file),official,file);
    const home = readFileSync('dist/'+lang+'.html','utf8');
    assert.equal(home.split('href="'+file+'"').length-1,official?4:0);
    if (official) {
      const story = readFileSync('dist/'+file,'utf8');
      const exam = home.match(/src="(design\/waveshare-exam\.webp\?v=[a-f0-9]+)"/)[1];
      assert.ok(story.includes('sr-photo--exam"><img src="'+exam+'"'),lang);
    }
    for(const prefix of ['app-', 'privacy-']) {
      const page = readFileSync('dist/'+prefix+lang+'.html','utf8');
      assert.equal(page.includes('data-story-about href="'+file+'"'),official);
    }
  }
});

test('release includes the theme, license, local dependencies and all entry points', () => {
  new Script(readFileSync('dist/design/site.js','utf8'));
  for (const name of ['LICENSE','README-LICENSES.md','design/base.css']) assert.ok(existsSync('dist/'+name),name);
  for (const name of ["index.html", "app.html", "privacy.html", ...(official?['about.html']:[])]) {
    const file = join('dist',name);
    const html = readFileSync(file,'utf8');
    assert.match(html,/design\/site\.js/);
    assert.match(html,/id="sr-mode"/);
    assert.ok(html.includes('sr-home" href="https://drlechk.github.io/smartrosary/" aria-label="Smart Rosary"'),name);
    for(const [,url] of html.matchAll(/<(?:script|img|link)\b[^>]*?\s(?:src|href)="([^"]+)"/g)) {
      if (/^(?:https?:|data:|\/\/|#|\$)/.test(url)) continue;
      const path = normalize(join(dirname(file),url.split('?')[0]));
      assert.ok(path.startsWith('dist/') && existsSync(path),path);
    }
  }
});

test('share links keep each language, its public card and its destination together', () => {
  const base = 'https://drlechk.github.io/smartrosary/';
  const home = readFileSync('dist/index.html', 'utf8');
  const locales = pageLanguages(home);
  assert.ok(locales.includes('pl'));
  for (const lang of new Set([...locales, 'it'])) {
    const path = 'wa/' + lang + '/';
    const html = readFileSync('dist/' + path + 'index.html', 'utf8');
    assert.ok(html.includes('<html lang="' + lang + '">'));
    assert.ok(html.includes('property="og:url" content="' + base + path + '"'));
    const url = html.match(/property="og:image" content="([^"]+)"/)[1];
    assert.ok(url.startsWith(base + path));
    const image = readFileSync('dist/' + path + basename(url));
    const hash = createHash('sha256').update(image).digest('hex').slice(0, 10);
    assert.equal(basename(url), 'smartrosary-' + lang + '-' + hash + '.jpg');
    assert.equal(image.readUInt16BE(), 0xffd8);
    if (lang === 'it') {
      assert.match(html, /guide\.html\?lang=it/);
    } else {
      const target = base + '?lang=' + lang;
      assert.ok(html.includes('location.replace("' + target + '")'));
      assert.ok(html.includes('href="' + target + '"'));
    }
  }
});

import { build } from 'esbuild';
import { runInNewContext } from 'node:vm';

async function themeHarness({ systemDark = false, saved, blocked = false } = {}) {
  const bundle = await build({
    entryPoints: ['src/theme.ts'], write: false, format: 'iife', globalName: 'theme'
  });
  const button = new EventTarget();
  button.setAttribute = (name, value) => { button[name] = value; };
  const preference = new EventTarget();
  preference.matches = systemDark;
  const root = { lang: 'de-DE', dataset: {}, classList: { toggle() {} } };
  let render;
  const context = {
    document: {
      documentElement: root, body: { classList: root.classList },
      querySelector: id => id === '#sr-mode' ? button : null, dispatchEvent() {}
    },
    matchMedia: () => preference, CustomEvent,
    MutationObserver: class {
      constructor(fn) { render = fn; }
      observe() {}
    },
    localStorage: {
      getItem() { if (blocked) throw Error('blocked'); return saved; },
      setItem(key, value) { if (blocked) throw Error('blocked'); saved = value; }
    }
  };
  runInNewContext(bundle.outputFiles[0].text, context);
  context.theme.enableTheme();
  return { button, preference, root, render, saved: () => saved };
}

test('system changes apply until the user chooses a theme, even with storage blocked', async () => {
  const { root, button, preference } = await themeHarness({ blocked: true });
  assert.equal(root.dataset.srTheme, 'light');
  preference.matches = true;
  preference.dispatchEvent(new Event('change'));
  assert.equal(root.dataset.srTheme, 'dark');
  button.dispatchEvent(new Event('click'));
  preference.dispatchEvent(new Event('change'));
  assert.equal(root.dataset.srTheme, 'light');
});

test('saved choice wins over system settings and translated labels track the next action', async () => {
  const { root, button, render, saved } = await themeHarness({ saved: 'dark' });
  assert.equal(button['aria-label'], 'Heller Modus');
  button.dispatchEvent(new Event('click'));
  assert.equal(saved(), 'light');
  assert.equal(button.title, 'Dunkler Modus');
  const translations = new Set();
  for (const lang of ['en','pl','de','fr','pt','it','la','es']) {
    root.lang = lang;
    render();
    translations.add(button['aria-label']);
    assert.equal(button.title, button['aria-label']);
  }
  assert.equal(translations.size, 8);
  root.lang = 'unknown';
  render();
  assert.equal(button.title, 'Dark mode');
});

test('the gallery ships every localised light and dark App view', () => {
  for (const file of ['app.html','index.html']) {
    const html = readFileSync('dist/'+file,'utf8');
    assert.ok(html.includes('href="https://drlechk.github.io/smartrosary-howto/howto/companion.html"'));
    assert.equal(html.split('appGuide: ').length-1,6);
    assert.equal(html.split('data-view="').length-1,3);
  }
  for (const language of ['de','en','pl','fr','es','pt']) {
    for (const mode of ['light','dark']) {
      for (const view of ['home','device','history','statistics']) {
        const image = readFileSync(`dist/design/companion/${language}-${mode}-${view}.webp`);
        assert.equal(image.toString('ascii',8,12),'WEBP');
      }
    }
  }
});

test('only the Waveshare dialog shows the battery option, both views explain our independence', () => {
  const page = readFileSync('dist/index.html','utf8');
  assert.match(page, /<h3>Waveshare [^<]+<\/h3>\s*<p data-hardware="independence">[^<]+Waveshare[^<]+<\/p>/);
  const dialog = page.match(/<dialog id="sr-purchase"[\s\S]*?<\/dialog>/)[0];
  assert.ok(dialog.includes('id="purchase-battery"'));
  assert.ok(dialog.includes('aria-describedby="purchase-battery"'));
  for (const shop of ['details', 'purchaseShop']) {
    assert.match(page, new RegExp('data-hardware="'+shop+'"[^>]*>[^<]*</a>\\s*<a data-hardware="assembly"'));
  }
  assert.doesNotMatch(page.replace(dialog,''), /waveshare-battery|data-hardware="battery"|Lithium battery/);
  assert.ok(dialog.includes('data-hardware="battery"'));
  assert.ok(dialog.includes('lang="en">3.7V MX1.25 Lithium battery <b>→ Included</b>'));
  assert.ok(dialog.includes('data-hardware="independence"'));
  assert.match(page, /data-hardware="details" href="https:\/\/www\.waveshare\.com\//);
});

test('coffee links explain where the money goes in each language', async () => {
  const {JSDOM} = await import('jsdom');
  const recipients = {
    pl:'Polskiej Misji Katolickiej w Düsseldorfie', en:'Polish Catholic Mission in Düsseldorf',
    de:'Polnischen Katholischen Mission Düsseldorf', fr:'Mission catholique polonaise de Düsseldorf',
    es:'Misión Católica Polaca de Düsseldorf', pt:'Missão Católica Polaca de Düsseldorf'
  };
  for (const [lang, parish] of Object.entries(recipients)) {
    for (const prefix of official ? ['', 'about-'] : ['']) {
      const file = prefix + lang + '.html';
      const {window} = new JSDOM(readFileSync('dist/' + file, 'utf8'));
      const section = window.document.querySelector(prefix ? '#danke' : '.sr-coffee');
      if (prefix) {
        const card = window.document.querySelector('.community');
        assert.doesNotMatch(window.document.querySelector('.prayer-pages').textContent,/(?<!\p{L})(Anna|Annie|Anne|Ana|Annę)(?!\p{L})/iu);
        const example = window.document.querySelector('.folge');
        assert.equal(example.querySelectorAll('.example-screen').length,3);
        const display = window.document.querySelector('#motiv img');
        const bead = {de:'weiß',en:'white',es:'blanca',fr:'blanche',pl:'biały',pt:'branca'};
        assert.ok(display.alt.toLocaleLowerCase(lang).includes(bead[lang]),lang);
        assert.doesNotMatch(display.alt,/microSD|Bluetooth/);
        const {parishName} = await featureExports('parish');
        assert.equal(card.querySelector('h3[lang="pl"]').textContent,parishName.pl);
        assert.equal(card.querySelector('.parish-translation').textContent,'('+parishName[lang]+')');
        assert.equal(window.document.querySelector('#motiv .over').textContent,parishName[lang]);
      }
      const coffee = section.querySelector('a[href="https://buymeacoffee.com/drlechk"]');
      assert.ok(coffee, file);
      if (!prefix) {
        const story = section.querySelector('.sr-philosophy');
        assert.equal(!!story, official);
        if (official) {
          assert.equal(story.querySelector('a').getAttribute('href'), 'about-'+lang+'.html');
          assert.match(story.querySelector('p').textContent, /Smart Rosary/);
          assert.equal(story.previousElementSibling,coffee);
        }
      }
      assert.ok(section.querySelector(prefix ? 'p:has(a)' : 'p').textContent.includes(parish), file);
      window.close();
    }
  }
});

test('hardware and contribution links work without a browser gate', () => {
  const html = readFileSync('dist/index.html','utf8');
  assert.doesNotMatch(html,/compat-notice|navigator\.userAgent/i);
  const outsideTour = html.replace(/<section class="sr-story sr-companion sr-dashboard"[\s\S]*?<\/section>/, '');
  assert.doesNotMatch(outsideTour,/Chrome|Bluefy/i);
  assert.match(html,/esp32-s3-touch-amoled-1\.8\.htm/);
  assert.match(html,/data-hardware="github" href="https:\/\/github.com\/drlechk\/smartrosary"/);
  assert.ok(html.includes('href="https://buymeacoffee.com/drlechk" target="_blank" rel="noopener noreferrer"'));
  assert.ok(html.includes('Buy me a coffee'));
  assert.equal(html.split('          coffeeInvite: ').length - 1, 6);
  assert.doesNotMatch(html,/waveshare-amoled-18\.jpg/);
  for (const file of ['waveshare-case', 'rosary-portrait', 'waveshare-car', 'waveshare-hand', 'waveshare-exam', 'waveshare-train', 'waveshare-evening', 'waveshare-hands']) {
    const bytes = readFileSync('dist/design/' + file + '.webp');
    const version = file !== 'waveshare-case' ? '?v=' + createHash('sha256').update(bytes).digest('hex').slice(0, 10) : '';
    assert.ok(html.includes('src="design/' + file + '.webp' + version + '"'), file);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    if (file === 'waveshare-case') {
      const kind = bytes.toString('ascii', 12, 16);
      const alpha = kind === 'VP8X' ? bytes[20] & 0x10 : kind === 'VP8L' && bytes[24] & 0x10;
      assert.ok(alpha, 'The case must have a transparent background');
    }
  }
});

test('device language names and local flags cover menu and prayer audio packs', () => {
  const page = readFileSync('dist/index.html','utf8');
  const section = page.match(/<section class="sr-languages"[^>]*>([\s\S]*?)<\/section>/)[1];
  const flags = [...section.matchAll(/<li lang="(\w+)"><img src="design\/flags\/(\w+)\.svg"[^>]*alt="">([^<]+)<\/li>/g)];
  assert.deepEqual(flags.map(([,lang,flag]) => [lang,flag]), [
    ['de','de'], ['en','gb'], ['es','es'], ['fr','fr'],
    ['it','it'], ['la','va'], ['pl','pl'], ['pt','pt']
  ]);
  for (const [,lang,flag,label] of flags) {
    assert.ok(label.trim(), lang);
    assert.ok(existsSync('dist/design/flags/'+flag+'.svg'),flag);
  }
  assert.ok(existsSync('dist/design/flags/LICENSE.txt'));
});

test('the hands-free section previews both voices and links to the audio-capable guide', () => {
  const page = readFileSync('dist/index.html','utf8');
  const start = page.indexOf('id="voices"');
  assert.ok(start > page.indexOf('id="languages-title"') && start < page.indexOf('id="train-title"'));
  const section = page.slice(start,page.indexOf('</section>',start));
  assert.match(section,/guide\.html\?device=esp32-s3-touch-amoled-1-8-portrait#voice/);
  assert.match(section,/id="sample-language"/);
  assert.deepEqual([...section.matchAll(/data-speaker="([a-z]+)"/g)].map(m=>m[1]),['seraphina','florian']);
  for (const key of ['handsFree','voiceChoice','autoplay','voiceSample','femaleVoice','maleVoice','sampleError']) {
    assert.ok(section.includes('data-hardware="'+key+'"'),key);
  }
});

test('each website language supplies localized highlights, motto, mission and captions', async () => {
  const bundle = await build({entryPoints:['src/hardware.ts'],bundle:true,write:false,format:'iife',globalName:'ui'});
  const languageTitles = {
    de:'Mehrsprachig', en:'Multilingual', pl:'Wiele języków',
    es:'Multilingüe', fr:'Multilingue', pt:'Multilingue'
  };
  const nodes = ['requirements','independence','battery','ready','languagesTitle','languagesText','handsFree','voiceChoice','autoplay','voiceSample','femaleVoice','maleVoice','sampleError','motto','mission','credit','road','mount','peace','spoken','voice','safety','example','handTitle','handText','handAlt','examTitle','examText','examAlt','trainTitle','trainText','trainAlt','eveningTitle','eveningText','eveningAlt'].map(hardware => ({dataset:{hardware}}));
  const screen = {};
  const images = {'#travel-case button':{dataset:{}}, '#travel-case img':{getAttribute:()=>null}, '.sr-hand img': {}, '.sr-exam': {}, '.sr-train': {}, '.sr-evening': {}, '.sr-road img': {}};
  const context = {document:{querySelectorAll:() => nodes, querySelector:selector => images[selector] ?? screen}};
  runInNewContext(bundle.outputFiles[0].text,context);
  const seen = new Set();
  for (const lang of ['de','en','pl','es','fr','pt']) {
    for (const node of nodes) node.textContent = '';
    screen.alt = '';
    context.ui.hardware(lang);
    for (const [selector,key] of [['.sr-hand img','handAlt'],['.sr-exam','examAlt'],['.sr-train','trainAlt'],['.sr-evening','eveningAlt'],['.sr-road img','example']]) {
      assert.equal(images[selector].alt, nodes.find(node => node.dataset.hardware === key).textContent);
    }
    assert.ok(screen.alt.includes('Fátima') || screen.alt.includes('Fatimskiej'));
    for (const node of nodes) {
      assert.ok(node.textContent.trim());
      if (node.dataset.hardware === 'peace') {
        assert.match(node.textContent,/Međugorje|Medziugoria/);
        assert.match(node.textContent,/sieben Dreiergruppen|seven groups of three|siedem grup po trzy|sept groupes de trois|siete grupos de tres|sete grupos de três/);
      }
      if (node.dataset.hardware === 'independence') {
        assert.match(node.textContent, /Waveshare.*Shenzhen.*Chin/);
        assert.match(node.textContent, /verkaufen dieses Gerät nicht|do not sell|nie sprzedajemy|ne vendons pas|no vendemos|não vendemos/i);
      }
      if (node.dataset.hardware === 'battery') assert.ok(node.textContent.includes('Included'));
      if (node.dataset.hardware === 'ready') assert.match(node.textContent,/V2.*Android/);
      if (node.dataset.hardware === 'maleVoice' && ['es','pt'].includes(lang)) {
        assert.equal(node.textContent,'Voz masculina');
        continue;
      }
      if (node.dataset.hardware === 'languagesTitle') {
        assert.equal(node.textContent,languageTitles[lang]);
        continue;
      }
      assert.ok(!seen.has(node.textContent));
      seen.add(node.textContent);
    }
  }
});

test('the public landing page and sitemap use one canonical project address', () => {
  const page = readFileSync('dist/index.html','utf8');
  const url = 'https://drlechk.github.io/smartrosary/';
  const site = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(site.url,url);
  assert.ok(page.includes('rel="canonical" href="'+url+'"'));
  const sitemap = readFileSync('dist/sitemap.xml','utf8');
  for(const name of ['', 'app.html', 'privacy.html'])assert.ok(sitemap.includes('<loc>'+url+name+'</loc>'));
  assert.ok(page.includes('esp32-s3-touch-amoled-1-8-portrait#installation'));
});

test('the published site preserves the Google Search Console verification file', () => {
  const name = 'google9a3c2cd464231675.html';
  const expected = 'google-site-verification: ' + name;
  assert.equal(readFileSync(join('pages', name), 'utf8'), expected);
  assert.equal(readFileSync(join('dist', name), 'utf8'), expected);
});

test('the APK download, both binaries and all release notes describe the same release', () => {
  const { SmartRosaryAppVersion: version, SmartRosaryAppBuild: buildNumber,
    SmartRosaryAppApk: apk, SmartRosaryAppChangelog: changes } = releaseData();
  const html = readFileSync('dist/app.html','utf8');
  assert.match(buildNumber, /^\d+$/);
  assert.equal(changes[0].version,version);
  assert.equal(changes[0].date,apk.buildDate);
  assert.equal(apk.versioned, 'downloads/smartrosary-companion-' + version + '.apk');
  assert.ok(html.includes('id="apkDownload" href="' + apk.versioned + '"'));
  assert.ok(html.includes('app-changelog.js?v=' + version.slice(1)));
  for (const [id, value] of Object.entries({appVersion:version,apkSize:apk.size,apkBuildDate:apk.buildDate,apkSha:apk.sha256})) {
    assert.ok(html.includes('id="' + id + '">' + value + '<'), id);
  }
  for (const file of [apk.versioned,apk.latest]) {
    const bytes = readFileSync(join('dist', file));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),apk.sha256);
    assert.equal((bytes.length/1048576).toFixed(1)+' MiB',apk.size);
  }
  for (const change of changes[0].changes) {
    for (const lang of ['en','pl','de','fr','es','pt']) {
      const row = lang === 'en' ? change : change.translations[lang];
      assert.ok(row.type.trim() && row.text.trim(), lang);
    }
  }
});

function releaseData() {
  const window = {};
  runInNewContext(readFileSync('dist/app-changelog.js','utf8'), {window});
  return window;
}

test('Pages includes the active downloads and limits the number of historical APKs', () => {
  const config = readFileSync('_config.yml','utf8');
  const published = readdirSync('downloads').filter(file =>
    file.endsWith('.apk') && !config.split('\n').includes('  - downloads/' + file));
  const apk = releaseData().SmartRosaryAppApk;
  assert.deepEqual(readdirSync('dist/downloads').sort(),published.sort());
  assert.ok(published.length <= 3);
  assert.ok(published.includes(basename(apk.latest)));
  assert.ok(published.includes(basename(apk.versioned)));
});

test('new visitors can see the rosary and find the required hardware before the features', () => {
  const page = readFileSync('dist/index.html','utf8');
  assert.match(page, /<a href="#hardware-title" data-hardware="requirements">[^<]+<\/a>/);
  const headings = [...page.matchAll(/<h2\b[^>]*?(?:id|data-product)="([^"]+)"/g)];
  assert.deepEqual(headings.map(match => match[1]), [
    'hand-title', 'hardware-title', 'purchase-title', 'product-heading', 'voices-title', 'train-title', 'evening-title', 'exam-title',
    'road-title', 'wallpaper-heading', 'rosary-heading', 'app-heading', 'dashboard-heading', 'case-title', 'assistant-heading', 'handed-title', 'home-title', 'setup', 'faq-heading', 'quick-title', 'motto-title', 'share-title', 'contribute-title', 'sitemap-title'
  ]);
  const intro = page.slice(0, headings[0].index);
  for (const link of ['href="#hardware-title"', 'id="dashboard"', 'id="companion-app"']) {
    assert.ok(intro.includes(link), link);
  }
});

test('the four daily prayer scenes precede the parked-car example', () => {
  const page = readFileSync('dist/index.html','utf8');
  const car = page.indexOf('src="design/waveshare-car.webp?v=');
  for(const name of ['hand', 'train', 'evening', 'exam']) {
    const pos = page.indexOf('src="design/waveshare-' + name + '.webp?v=');
    assert.ok(pos > 0 && pos < car);
  }
  assert.ok(page.indexOf('id="mount-note"') > car);
  assert.match(page.slice(car,page.indexOf('</section>',car)),/data-hardware="peace"/);
});

test('the header links the story, companion app and three tools and the editor tile remains available', () => {
  const page = readFileSync('dist/index.html','utf8');
  const nav = page.match(/<nav class="sr-nav">([\s\S]*?)<\/nav>/)[1];
  assert.equal((nav.match(/<a\s/g) ?? []).length,official?6:5);
  assert.equal(nav.includes('href="about.html"'),official);
  assert.ok(nav.includes('href="app.html"'));
  assert.ok(page.includes("QyjqcGFo9sU"));
  assert.deepEqual([...nav.matchAll(/data-destination="([^"]+)"/g)].map(m=>m[1]),
    ['dashboard','installer','howto']);
  assert.match(page,/id="history-editor" href="https:\/\/drlechk\.github\.io\/smartrosary-dashboard\/#historyEditorTitle"/);
  assert.match(page,/id="intentions-editor" href="https:\/\/drlechk\.github\.io\/smartrosary-dashboard\/#intentionsEditorTitle"/);
});

test('visible project directory precedes the legal footer and offers localized deep links', () => {
  const page = readFileSync('dist/index.html','utf8');
  const start = page.indexOf('<nav class="sr-sitemap"');
  const end = page.indexOf('</nav>', start);
  assert.ok(start > page.indexOf('</main>') && end > start);
  const map = page.slice(start,end);
  const links = [...map.matchAll(/href="([^"]+)"/g)].map(match=>match[1]);
  assert.equal(new Set(links).size,official?20:19);
  assert.doesNotMatch(page, /smartrosary-intentions\//);
  for(const path of ['smartrosary-desktop-app/pl.html','app.html',...(official?['about.html']:[]),'companion.html','dashboard/#historyEditorTitle','web-installer/#otaAudioBox',
    'guide.html#installation','010_onoff.html','011_charging.html','020_nav.html','030_praying.html',
    'dashboard/#intentionsTitle','dashboard/#intentionsEditorTitle','audio/','#voice']){
    assert.ok(links.some(link=>link.endsWith(path)),path);
  }
  for(const [,key] of map.matchAll(/data-i18n="([^"]+)"/g)){
    assert.equal(page.split('          '+key+': ').length-1,6,key);
  }
});

test('cached landing markup still resolves real screenshots and accessible labels', async () => {
  const bundle = await build({
    entryPoints: ['src/companion.ts'], bundle: true, write: false, format: 'iife', globalName: 'gallery'
  });
  const views = ['device','history','statistics'];
  const images = views.map(() => ({
    dataset: {}, parentElement: {}, getAttribute(name) { return this[name]; }
  }));
  const root = { lang:'de', dataset:{} };
  const dialog = { querySelector: () => ({ setAttribute() {} }) };
  let refresh;
  const context = {
    document: {
      documentElement: root,
      querySelector: id => id === '#app-preview' ? dialog : null,
      querySelectorAll: () => images,
      addEventListener(name, fn) { if (name === 'sr-theme') refresh = fn; }
    },
    MutationObserver: class { observe() {} }
  };
  runInNewContext(bundle.outputFiles[0].text,context);
  context.gallery.companion();
  for (const mode of ['light','dark']) {
    assert.deepEqual(images.map(image => image.src), views.map(view => `design/companion/de-${mode}-${view}.webp`));
    assert.ok(images.every(image => image.alt && image.alt !== 'undefined'));
    root.dataset.srTheme = 'dark';
    refresh();
  }
});

function displayAsset(file) {
  const digest = createHash('sha256').update(readFileSync('dist/design/'+file)).digest('hex');
  return file+'?v='+digest.slice(0,10);
}

test('official About and landing pages load the current device renders', {skip:!official}, () => {
  const css = readFileSync('dist/design/about.css','utf8');
  for (const lang of ['pl','de','en','fr','pt','es','']) {
    const home = readFileSync('dist/'+(lang || 'index')+'.html','utf8');
    const about = readFileSync('dist/about'+(lang ? '-'+lang : '')+'.html','utf8');
    assert.ok(home.includes('href="design/'+displayAsset('landing.css')+'"'));
    assert.ok(about.includes('href="design/'+displayAsset('about.css')+'"'));
    assert.ok(about.includes('src="design/'+displayAsset('about/pmk.png')+'"'));
    assert.ok(css.includes('url("'+displayAsset('displays/exam-'+(lang||'pl')+'.webp')+'")'));
  }
});

test('each photo has a separate localized device screen for every page language', () => {
  const css = readFileSync('dist/design/landing.css','utf8');
  const html = readFileSync('dist/index.html','utf8');
  const languages = pageLanguages(html);
  assert.ok(languages.length >= 6);
  for (const language of languages) {
    const rules = css.split('html:lang(' + language + ') {')[1].split('}')[0];
    const screens = ['hand','train','evening','exam','car'].map(scene => {
      const file = 'displays/' + scene + '-' + language + '.webp';
      assert.ok(rules.includes('--sr-' + scene + ':url("' + (official ? displayAsset(file) : file) + '")'));
      assert.ok(css.includes('--sr-display:var(--sr-' + scene + ')'));
      return createHash('sha256').update(readFileSync('dist/design/'+file)).digest('hex');
    });
    assert.equal(new Set(screens).size,5);
  }
});

async function featureExports(entry, globals = {}) {
  const bundle = await build({entryPoints:['src/'+entry+'.ts'],bundle:true,format:'iife',globalName:'feature',write:false});
  return runInNewContext(bundle.outputFiles[0].text+'\nfeature', {URL, URLSearchParams, ...globals});
}

test('hero covers every local image with one distinct prayer per subject in each language',async()=>{
  const { motifs, headings, heroTitle } = await featureExports('hero-prayers');
  const page = readFileSync('dist/index.html','utf8');
  const languages = pageLanguages(page).sort();
  assert.deepEqual(Object.keys(headings).sort(), languages);
  const parish = motifs.filter(entry=>entry.id==='pmkdus');
  assert.equal(parish.length,1);
  assert.equal(parish[0].place,'PMK Düsseldorf');
  assert.match(parish[0].text.pl[1],/Królowo Polonii Zagranicznej/);
  const chiara = motifs.find(entry => entry.id === 'chiara');
  assert.equal(heroTitle(chiara,'pl')[0], 'Módl się z');
  assert.equal(heroTitle(chiara,'de').join(' '), 'Beten mit der sel.\u00a0Chiara Luce Badano');
  const assets = [...motifs].map(({id})=>id+'.webp');
  assert.ok(assets.every(name=>!name.endsWith('-graphic.webp')));
  assert.deepEqual(assets.sort(),readdirSync('dist/design/hero').sort());
  for (const lang of languages) {
    const prayers = motifs.map(s=>s.text[lang][1]);
    assert.ok(prayers.every(line=>line.trim().length>0));
    assert.ok(motifs.every(s=>s.text[lang][0].trim() && headings[lang][s.category]));
    for (const motif of motifs) {
      const [opening,word] = heroTitle(motif,lang);
      if (motif.category !== 'saints') {
        assert.equal(word,motif.text[lang][0]);
        continue;
      }
      const female = motif.gender === 'f';
      const prefix = ['chiara','popiel','sopocko'].includes(motif.id)
        ? {de:'sel.',pl:'bł.',en:'Bl.',fr:female?'Bse':'Bx',es:female?'Bta.':'Bto.',pt:'B.'}[lang]
        : {de:'hl.',pl:'św.',en:'St.',fr:female?'Ste':'St',es:female?'Sta.':'S.',pt:female?'Sta.':'S.'}[lang];
      assert.equal(word,prefix+'\u00a0'+motif.text[lang][0]);
      if(lang==='de') assert.equal(opening,female?'Beten mit der':'Beten mit dem');
      if(lang==='pl') assert.doesNotMatch(motif.text.pl[0],/^ze? /);
    }
    assert.equal(new Set(prayers).size, motifs.length);
  }
  for(const name of assets) assert.equal(readFileSync('dist/design/hero/'+name).toString('ascii',8,12),'WEBP');
});

test('Christ headings name Jesus once and use a personal title for the risen Christ',async()=>{
  const {motifs,heroTitle,headings}=await featureExports('hero-prayers');
  const images=motifs.filter(m=>m.category==='jesus');
  const title=(id,lang)=>heroTitle(images.find(m=>m.id===id),lang).join(' ');
  const risen={
    de:'Jesus Christus, der Auferstandene', pl:'Jezus Chrystus Zmartwychwstały',
    en:'Jesus Christ, the Risen Lord', fr:'Jésus-Christ ressuscité',
    es:'Jesucristo resucitado', pt:'Jesus Cristo ressuscitado'
  };
  for(const [lang,expected] of Object.entries(risen)){
    assert.equal(title('risen',lang),expected);
    for (const image of images) {
      const [opening,word]=heroTitle(image,lang);
      assert.equal(opening.replace(/,$/,''),headings[lang].jesus);
      assert.doesNotMatch(word,/^(?:Jezus|Jesus|Jésus|Christus|Chrystus|Christ|Cristo|Jesucristo)\b/i);
    }
  }
  assert.equal(title('teacher','pl'),'Jezus Chrystus Nauczyciel');
  assert.equal(title('shepherd','pl'),'Jezus Chrystus Dobry Pasterz');
  assert.equal(title('king','pl'),'Jezus Chrystus Król');
});

test('hero controls have translated labels and navigate a reversible loop from either end',async()=>{
  const { stepIndex, controlLabels } = await featureExports('hero');
  const { headings, motifs } = await featureExports('hero-prayers');
  const total = motifs.length;
  assert.deepEqual(Object.keys(controlLabels).sort(),Object.keys(headings).sort());
  for (const labels of Object.values(controlLabels)) assert.equal(new Set(labels).size,5);
  assert.equal(stepIndex(-1,1,total),0);
  assert.equal(stepIndex(-1,-1,total),total-1);
  for(let i=0;i<total;i++) {
    const forward = stepIndex(i,1,total);
    assert.equal(forward,(i+1)%total);
    assert.equal(stepIndex(forward,-1,total),i);
  }
});

test('reload skips the previous opening category', async () => {
  // Put the shorter Christ pool first, followed by saints and then Mary.
  let draws = [];
  const math = Object.assign(Object.create(Math), {random: () => draws.shift() ?? 0.999});
  const {itinerary} = await featureExports('hero', {Math:math});
  const first = previous => {
    draws = [0, 0.999];
    return itinerary(previous)[0].group[0];
  };
  const initial = first('');
  assert.notEqual(first(initial.id).category, initial.category);
});

test('shuffled rounds cover the catalog with Marian trios and single Jesus images',async()=>{
  const { itinerary } = await featureExports('hero');
  const { motifs } = await featureExports('hero-prayers');
  let first = '';
  for(let trial=0; trial<20; trial++){
    const visits = itinerary(first);
    const seen = new Set();
    const drawn = new Map();
    assert.notEqual(visits[0].group[0].id,first);
    first = visits[0].group[0].id;
    for (const [i,{group,position}] of visits.entries()) {
      const {category,id} = group[position];
      assert.ok(group.every(entry=>entry.category===category));
      if(category==='saints') assert.ok(group.length>=3 && group.length<=4);
      if(category==='mary') assert.equal(group.length,3);
      if(category==='jesus') assert.equal(group.length,1);
      assert.equal(new Set(group).size,group.length);
      const ids = drawn.get(category) ?? [];
      ids.push(id);
      drawn.set(category,ids);
      if(position) assert.equal(group,visits[i-1].group);
      else if(i) assert.notEqual(category,visits[i-1].group[0].category);
      seen.add(id);
    }
    assert.equal(seen.size,motifs.length);
    for(const [category, ids] of drawn){
      const size=motifs.filter(m=>m.category===category).length;
      assert.equal(new Set(ids.slice(0,size)).size,size);
    }
  }
});

test('welcome returns between complete groups without skipping portraits or shortening the final stretch',async()=>{
  const {itinerary,withWelcome,stepIndex}=await featureExports('hero');
  for(let trial=0;trial<40;trial++){
    const visits=itinerary();
    const order=withWelcome(visits);
    assert.equal(order[0],null);
    assert.deepEqual(order.filter(Boolean), visits);
    let length=0;
    for(let i=1;i<=order.length;i++){
      const current=i%order.length;
      if(order[current]){length++;continue;}
      assert.ok(length>=12 && length<=18);
      length=0;
      const next=stepIndex(current,1,order.length);
      assert.equal(order[next].position,0);
      assert.equal(stepIndex(next,-1,order.length),current);
    }
  }
});

test('sharing uses localized destinations, captions and the published artwork', async () => {
  const { shareLinks } = await featureExports('share');
  const { cards } = await featureExports('share-cards');
  const page = readFileSync('dist/index.html','utf8');
  assert.match(page, /<section id="share"[\s\S]*?<\/section>\s*<section class="sr-story sr-contribute"/);
  const icons = page.split('<div class="sr-networks">')[1].split('</div>')[0];
  const controls = [...icons.matchAll(/<(?:a|button) ([^>]+)>(.*?)<\/(?:a|button)>/g)];
  assert.equal(controls.length,13);
  for (const [,attributes,body] of controls) {
    assert.match(attributes,/aria-label="[^"]+"|data-icon-label="[^"]+"/);
    assert.equal(body.replace(/<[^>]+>/g,''),'');
  }
  const platforms = Array.from(page.matchAll(/data-social="(\w+)"/g),m=>m[1]);
  const languages = pageLanguages(page);
  assert.deepEqual(Object.keys(cards).sort(),languages.sort());
  for (const lang of languages) {
    const card = cards[lang];
    const share = shareLinks(lang);
    const target = 'https://drlechk.github.io/smartrosary/wa/'+lang+'/';
    const html = readFileSync('dist/wa/'+lang+'/index.html','utf8');
    assert.deepEqual(Object.keys(share).sort(), [...platforms].sort());
    for (const href of Object.values(share)) assert.ok(decodeURIComponent(href).includes(target));
    for (const property of ['og:image','twitter:image']) assert.ok(html.includes('="'+property+'" content="'+target+card.image+'"'));
    assert.ok(!('whatsapp' in share));
    assert.equal(new URL(share.facebook).searchParams.get('u'),target);
    assert.equal(new URL(share.pinterest).searchParams.get('media'),'https://drlechk.github.io/smartrosary/design/share/pin-'+lang+'.jpg');
    for (const format of ['pin','post','story']) {
      const file = readFileSync('dist/design/share/'+format+'-'+lang+'.jpg');
      assert.equal(file.readUInt16BE(),0xffd8);
    }
  }
});

test('browse-only gallery joins sizes without dropping single-format images and searches across languages',async()=>{
  const { collectImages,describe }=await featureExports('gallery');
  const base='https://raw.githubusercontent.com/drlechk/smartrosary-wallpaper/main/';
  const row=(id,size)=>({id,label:id,url:'img-'+size+'-png/'+id+'.png'});
  const entries=collectImages({
    '240':[row('jp2','240'),row('zywyrozaniec','240'),{...row('akita','240'),category:'mary',name:'Akita'},{id:'bad',label:'',url:'https://example.org/a.png'}],
    '368x448':[row('jp2','368x448'),row('czestochowa-graphic','368x448')]
  },base);
  assert.equal(entries.length,3);
  assert.equal(Object.keys(entries[0].sources).length,2);
  assert.equal(describe(entries[0],'de').title,'Hl. Johannes Paul II.');
  assert.match(describe(entries[0],'en').keywords,/jan pawel ii/);
  assert.equal(describe(entries[2],'fr').category,1);
  for(const suffix of ['', '-graphic']) {
    const [place]=collectImages({'240':[row('sheshan'+suffix,'240')],
      '466':[{...row('sheshan'+suffix,'466'),category:'mary'}]},base);
    assert.equal(describe(place,'de').category,1);
    assert.equal(describe(row('unknown'+suffix,'466'),'de').category,0);
    assert.equal(describe(row('jp2'+suffix,'466'),'de').category,4);
  }
  assert.equal(describe({...entries[2],id:'frassati',category:'saints',names:{de:'Hl. Pier Giorgio Frassati'}},'de').title,'Hl. Pier Giorgio Frassati');
  assert.equal(describe(entries[1],'fr').style,2);
  assert.match(describe(entries[1],'de').keywords,/czestochowa/);
  assert.equal(describe(entries[2],'pl').title,'Akita');
  assert.match(readFileSync('dist/index.html','utf8'),/id="browse-wallpapers"/);
});

test('mobile wallpaper pickers track new categories, desktop buttons and filtered counts',async()=>{
  const {JSDOM}=await import('jsdom');
  const {window}=new JSDOM('<html lang="de"><body><button id="browse-wallpapers"><span></span></button></body></html>');
  const {document,MutationObserver,Option,Event}=window;
  window.HTMLDialogElement.prototype.showModal=function(){ this.open=true };
  const manifest={'240':['fatima','fatima-graphic'].map(id=>({id,label:id,category:'mary',url:id+'.png'}))};
  const groups={version:1,categories:[
    {id:'mary',names:{en:'Mary',de:'Maria'}},
    {id:'extra',names:{en:'Extra'},include:['fatima']}
  ]};
  const api=await featureExports('gallery',{
    document,MutationObserver,Option,AbortSignal,
    fetch:async url=>({ok:true,json:async()=>url.endsWith('categories.json')?groups:manifest})
  });
  const el=sel=>document.querySelector(sel);
  try {
    api.initGallery();
    await api.getCatalog();
    const picker=el('.sr-counts select');
    assert.deepEqual(Array.from(picker.options,o=>o.textContent),['Alle (2)','Maria (2)','Extra (2)']);
    picker.value='2';
    el('.sr-open-category').click();
    await api.getCatalog();
    const category=el('.sr-filters .sr-category-picker');
    assert.equal(category.value,'2');
    const style=el('.sr-filters select:last-child');
    style.value='1';
    style.dispatchEvent(new Event('change'));
    assert.equal(category.selectedOptions[0].textContent,'Extra (1)');
    el('.sr-categories button').click();
    assert.equal(category.value,'0');
    category.value='1';
    category.dispatchEvent(new Event('change'));
    assert.equal(el('.sr-categories button[aria-pressed=true]').textContent,'Maria(1)');
    el('.sr-wall-search input').value='missing';
    el('.sr-wall-search input').dispatchEvent(new Event('input'));
    assert.equal(category.selectedOptions[0].textContent,'Maria (0)');
    el('.sr-notice button').click();
    assert.equal(category.selectedOptions[0].textContent,'Alle (2)');
    el('.sr-wall-grid button').click();
    assert.equal(el('.sr-view-bottom output').textContent,'1 / 2');
    assert.doesNotMatch(el('.sr-view-bottom span').textContent,/\d+ \/ \d+/);
    el('.sr-stage button:last-child').click();
    assert.equal(el('.sr-view-bottom output').textContent,'2 / 2');
    el('.sr-stage button:last-child').click();
    assert.equal(el('.sr-view-bottom output').textContent,'1 / 2');
  } finally { window.close() }
});

test('mystery wallpaper captions stand on their own in both styles',async()=>{
  const {describe}=await featureExports('gallery');
  const polish={joyful:'Tajemnice radosne',luminous:'Tajemnice światła',sorrowful:'Tajemnice bolesne',glorious:'Tajemnice chwalebne'};
  for(const [id,title] of Object.entries(polish)) {
    for(const suffix of ['', '-graphic']) {
      const row={id:id+suffix,category:'mysteries',label:title};
      assert.equal(describe(row,'pl').title,title);
      for(const [lang,noun] of Object.entries({de:'Geheimnisse',en:'Mysteries',fr:'Mystères',es:'Misterios',pt:'Mistérios'})) {
        assert.ok(describe(row,lang).title.split(' ').includes(noun));
      }
    }
  }
});

test('wallpaper preview draws six distinct subjects across categories, ignoring variant duplicates',async()=>{
  const {sampleMotifs}=await featureExports('wallpapers');
  const pictures=[1,2,3,4,5,1,2,3,4].flatMap((category,i)=>
    ['','-graphic'].map(suffix=>({category,id:'id'+i+suffix,sources:{'368x448':'img.png'}})));
  const ids=sampleMotifs([...pictures,{id:'missing',category:6,sources:{}}],6);
  assert.equal(new Set(ids).size,6);
  assert.ok(ids.every(id=>!id.endsWith('-graphic')));
  assert.equal(new Set(ids.map(id=>pictures.find(pic=>pic.id===id).category)).size,5);
  assert.equal(sampleMotifs(pictures.slice(0,4),6).length,2);
});

test('additional filters from the catalog match both versions of a saint',async()=>{
  const {categoryRows,describe}=await featureExports('gallery');
  const groups=categoryRows({version:1,categories:[
    {id:'saints',names:{en:'Saints'}},
    {id:'example',names:{en:'Example'},include:['peter']}
  ]});
  for (const id of ['peter','peter-graphic']) {
    assert.deepEqual([...describe({id,label:id,category:'saints'},'en',groups).memberships],[1,2]);
  }
});

test('every Marian caption includes a localized country and other prayers keep their own labels',async()=>{
  const {motifs,headings,heroPlace}=await featureExports('hero-prayers');
  for(const item of motifs) {
    for(const lang of Object.keys(headings)) {
      const label=heroPlace(item,lang);
      if(item.category!=='mary') {
        assert.equal(label,'');
        continue;
      }
      assert.match(item.country,/^[A-Z]{2}$/);
      if(item.id!=='pmkdus') assert.ok(label.startsWith(item.place+' · '));
      assert.notEqual(label.split(' · ').at(-1),item.country);
    }
  }
  const caption=(id,lang)=>heroPlace(motifs.find(item=>item.id===id),lang);
  assert.equal(caption('fatima','de'),'Fátima · Portugal');
  assert.equal(caption('czestochowa','pl'),'Częstochowa · Polska');
  assert.equal(caption('pmkdus','pl'),'Polska Misja Katolicka w Düsseldorfie · Niemcy');
  assert.equal(caption('pmkdus','de'),'Polnische Katholische Mission Düsseldorf · Deutschland');
  assert.equal(caption('guadalupe','es'),'Guadalupe · México');
  assert.equal(caption('akita','fr'),'Akita · Japon');
  assert.equal(caption('lourdes','pt'),'Lourdes · França');
  assert.match(caption('medjugorje','en'),/^Međugorje · Bosnia (and|&) Herzegovina$/);
});

test('search pages are localized before JavaScript, point back to each other and use existing images', async () => {
  const {JSDOM} = await import('jsdom');
  const root = 'https://drlechk.github.io/smartrosary/';
  const xml = readFileSync('dist/sitemap.xml','utf8');
  const languages = ['de','en','es','fr','pl','pt'];
  const locations = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), m => m[1]);
  assert.equal(locations.length,official?28:21);
  for (const [,entry] of xml.matchAll(/<url>(.*?)<\/url>/gs)) {
    const dates = [...entry.matchAll(/<lastmod>(.*?)<\/lastmod>/g)];
    assert.equal(dates.length, 1);
    const date = dates[0][1];
    assert.equal(new Date(date).toISOString().slice(0,10), date);
    assert.ok(Date.parse(date) <= Date.now());
  }
  assert.equal(new Set(locations).size,locations.length);
  assert.equal(locations.includes(root+'about.html'),official);
  if (official) {
    const story = new JSDOM(readFileSync('dist/about.html','utf8')).window.document;
    assert.equal(story.querySelector('link[rel=canonical]').href,root+'about.html');
    assert.equal(story.querySelectorAll('.rosary-glass > :is(img,.example-screen)').length,5);
    for (const id of ['gemeinde','anliegen','motiv','mitmachen','hinweise']) assert.ok(story.getElementById(id));
    assert.equal(story.querySelectorAll('details').length,0);
    story.defaultView.close();
  }
  for (const [,uri] of xml.matchAll(/<image:loc>(.*?)<\/image:loc>/g)) {
    assert.ok(uri.startsWith(root+'design/') && existsSync('dist/'+uri.slice(root.length)),uri);
  }
  for (const prefix of ['', 'app-', 'privacy-', ...(official?['about-']:[])]) {
    const fallback = root+(prefix ? prefix.slice(0,-1)+'.html' : '');
    const headings = new Set();
    for (const lang of languages) {
      const file = prefix+lang+'.html';
      assert.ok(locations.includes(root+file));
      const dom = new JSDOM(readFileSync('dist/'+file,'utf8'));
      const doc = dom.window.document;
      const meta = JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent);
      assert.doesNotMatch(dom.serialize(), /[\w.+-]+@gmail\.com|mailto:[^"'?\s]+@/i);
      if (prefix === '' || prefix === 'about-') {
        const short = {de:'KI', pl:'AI', en:'AI', fr:'IA', es:'IA', pt:'IA'}[lang];
        for (const badge of doc.querySelectorAll('.sr-ai')) {
          assert.equal(badge.textContent,short);
          assert.equal(badge.title,badge.getAttribute('aria-label'));
          assert.ok(badge.title.length > 10);
        }
        assert.equal(doc.querySelectorAll('.sr-phones .sr-ai, .app-views .sr-ai').length,0);
      }
      if (!prefix) {
        const term = {de:'elektronischer rosenkranz',en:'electronic rosary',pl:'różaniec elektroniczny',
          fr:'chapelet électronique',es:'rosario electrónico',pt:'terço eletrónico'}[lang];
        assert.ok(doc.title.toLowerCase().includes(term),lang);
        assert.ok(doc.querySelector('#product-heading').textContent.toLowerCase().includes(term),lang);
        assert.ok(meta.description.toLowerCase().includes(lang === 'de' ? 'elektrischer rosenkranz' : term), lang);
        if (lang === 'de') {
          assert.match(doc.querySelector('.sr-faq').textContent, /elektronischer Rosary/);
        }
        assert.equal(doc.querySelector('meta[property="og:title"]').content,doc.title);
        assert.equal(doc.querySelector('meta[name=description]').content,meta.description);
        assert.equal(doc.querySelector('meta[property="og:description"]').content,meta.description);
        assert.equal(doc.querySelectorAll('.sr-photo .sr-ai').length,6);
        assert.ok(doc.querySelector('.sr-waveshare > .sr-ai'));
        assert.equal(doc.querySelector('.sr-hardware figcaption .sr-ai'),null);
        assert.equal(doc.querySelectorAll('.sr-foot-languages a[hreflang]').length,6);
        assert.equal(doc.querySelectorAll('.sr-faq details a[href*="-'+lang+'.html"]').length,3);
        assert.ok(doc.querySelector('.sr-rosaries img').src.includes('/'+lang+'-'));
        assert.equal(!!meta.author,official);
        if(official) {
          assert.ok(doc.querySelector('#project-author').textContent.includes(meta.author.name));
          assert.equal(meta.author.url,root+'about-'+lang+'.html');
        }
        const guide = 'https://drlechk.github.io/smartrosary-ha/'+lang+'.html';
        assert.equal(doc.querySelector('#smart-home .sr-home-guide').href,guide);
        assert.equal(doc.querySelector('#automation-link').href,guide+'#light');
        assert.equal(doc.querySelector('a[href^="https://github.com/drlechk/smartrosary-ha"]'),null);
        const handed = doc.querySelector('.sr-dashboard + #travel-case + #smart-assistant + .sr-handed');
        assert.match(handed.querySelector('[data-hardware=handedIntro]').textContent,/180°/);
        const rotation = new URL(handed.querySelector('a').href);
        assert.equal(rotation.hash, '#rotation');
        assert.equal(rotation.searchParams.get('lang'),lang);
        assert.ok(handed.querySelector('img').alt.length > 30);
        assert.ok(doc.querySelector('[data-hardware=credit]').textContent.endsWith(doc.querySelector('.sr-hardware h3').textContent));
        const request=doc.querySelector('#wallpapers .sr-saint-request a');
        assert.equal(request.href.split('?')[0],'https://github.com/drlechk/smartrosary-wallpaper/issues/new');
        assert.ok(request.textContent.includes('GitHub'));
        for (const block of ['.sr-hardware','.sr-wallpapers','.sr-hero']) assert.ok(doc.querySelector(block+' .sr-ai'));
        const issue = doc.querySelector('.sr-language-request a');
        assert.equal(issue.getAttribute('href'),'https://github.com/drlechk/smartrosary-language/issues/new');
        assert.match(issue.textContent,/GitHub/);
        assert.equal(doc.querySelector('.sr-languages button[data-show-email]'),null);
      }
      assert.equal(doc.querySelector('meta[name=referrer]').content,'no-referrer');
      if (prefix === 'privacy-') {
        assert.ok(doc.querySelector('.contact button[data-show-email]').textContent);
        const policy=doc.querySelector('#privacy-content').textContent;
        for(const term of ['Lech Kolonko','Gmail','GitHub Issues','TDDDG','raw.githubusercontent.com']) assert.ok(policy.includes(term));
      }
      if(prefix==='about-') assert.ok(doc.title.includes(meta.author.name));
      assert.equal(meta.inLanguage,lang);
      assert.equal(doc.documentElement.lang,lang);
      assert.equal(doc.querySelector('#lang').value,lang);
      assert.equal(meta.name,doc.title);
      assert.equal(meta.url,root+file);
      assert.equal(doc.querySelector('link[rel=canonical]').href,meta.url);
      assert.equal(doc.querySelector('link[hreflang=x-default]').href,fallback);
      for (const code of languages) assert.equal(doc.querySelector('link[hreflang='+code+']').href,root+prefix+code+'.html');
      assert.ok(doc.querySelector('meta[name=robots]').content.includes('max-image-preview:large'));
      headings.add(doc.querySelector('[data-product="0"],.lead,#privacy-content h1,#intro h1').textContent);
      if (prefix === 'about-') {
        assert.ok(doc.querySelector('header.sr-mast .sr-home img'));
        assert.ok(doc.querySelector('header .sr-tools select.sr-language'));
        assert.equal(doc.querySelector('header nav, header .sr-burger'),null);
        assert.ok(doc.querySelector('#intro a[href="#ki"]'));
        const ai = doc.querySelector('#ki');
        assert.ok(ai.querySelector('blockquote').textContent.trim());
        const source = new URL(ai.querySelector('figcaption > a').href);
        assert.equal(source.protocol,'https:');
        assert.equal(source.hostname, {
          de: 'www.erzbistum-koeln.de', en: 'www.humandevelopment.va', pl: 'www.ekai.pl',
          es: 'www.conferenciaepiscopal.es', fr: 'dioceseparis.fr', pt: 'www.cnbb.org.br'
        }[lang]);
        assert.ok(ai.querySelector('img[alt]').alt);
        assert.ok(ai.querySelector('figcaption small').textContent.trim());
        assert.ok(ai.querySelector('cite').textContent.includes('Magnifica humanitas'));
        assert.equal(doc.querySelectorAll('.prayer-pages > div').length,5);
        assert.equal(doc.querySelectorAll('.prayer-pages > div[aria-hidden=false]').length,1);
        assert.equal(doc.querySelectorAll('.prayer-controls button[aria-label]').length,3);
        assert.ok(doc.querySelector('footer a[href="privacy-'+lang+'.html"]'));
        assert.match(doc.querySelector('#intention a').href, /#intentionsEditorTitle$/);
        assert.equal(doc.querySelectorAll('#statistik .app-views img').length,4);
        const home = doc.querySelector('#statistik #home-assistant');
        assert.equal(home.querySelector('a').href,'https://drlechk.github.io/smartrosary-ha/'+lang+'.html');
        for(const mode of ['light','dark']){
          const file='design/about/card-'+lang+'-'+mode+'.webp';
          assert.ok(home.querySelector('img[src="'+file+'"]').alt && existsSync('dist/'+file));
        }
        const device = doc.querySelector('#statistik .rosary-glass img');
        assert.equal(device.getAttribute('src'),'design/about/history-'+lang+'.webp');
        assert.ok(device.alt && device.closest('[data-shape="landscape"]'));
        assert.ok(doc.querySelector('.signature').textContent.trim());
        assert.ok(doc.querySelector('#kontakt + p').textContent.length > 100);
        assert.ok(doc.querySelector('#hinweise button[data-show-email]'));
        assert.equal(doc.querySelectorAll('.photo .sr-ai').length,3);
        const examples = doc.querySelectorAll('#anliegen .prayer-art');
        assert.equal(examples.length, 2);
        for (const [i, file] of ['dziecko','zywy'].entries()) {
          const image = examples[i].querySelector('img');
          assert.equal(image.getAttribute('src'), 'design/about/'+file+'.webp');
          assert.ok(image.alt && examples[i].querySelector('.sr-ai'));
        }
        assert.ok(examples[0].querySelector('a[href="https://adoptujzycie.pl/"]'));
        assert.doesNotMatch(doc.querySelector('#hinweise').textContent,/Vertrag|contract|contrat|umow/i);
        assert.doesNotMatch(doc.body.textContent,/technische[rn] Support|pomoc techniczn|technical support|{{/i);
        for (const img of doc.images) assert.ok(existsSync('dist/'+img.getAttribute('src').split('?')[0]));
      }
      if (prefix !== 'privacy-') {
        assert.equal(meta.primaryImageOfPage.url,doc.querySelector('meta[property="og:image"]').content);
        assert.equal(meta.image,root+'design/'+(prefix==='about-' ? 'about/werkbank.webp' : prefix ? 'companion/'+lang+'-light-statistics.webp' : 'smartrosary-hand-pl.jpg'));
        assert.ok(xml.includes('<image:loc>'+meta.image+'</image:loc>'));
      }
      dom.window.close();
    }
    assert.equal(headings.size,6);
  }
});

test('the header consumes new subjects and multilingual prayers from the gallery request',async()=>{
  const {collectImages,repository}=await featureExports('gallery');
  const {catalogMotifs}=await featureExports('hero-catalog');
  const {heroTitle,heroPlace}=await featureExports('hero-prayers');
  const row=(id,category,hero)=>({id,category,label:id,url:'img-466-png/'+id+'.png',hero});
  const catalog=collectImages({
    '368x448':[row('new','martyrs')],
    '466':[
      row('new-graphic','martyrs'),
      row('new','martyrs',{memorial:true,image:'hero/new.webp?v=03',text:{de:['Neuer Name','Ein kurzes Gebet.']}}),
      row('future','apostles',{image:'https://example.org/foreign.webp'}),
      row('place','mary',{place:'Ort',country:'DE'}),
      row('pmkdus','community'),row('other','community'),row('skip','mary',false),
      row('cross-graphic','jesus'),row('glorious','mysteries')
    ]},repository);
  const items=catalogMotifs(catalog);
  assert.deepEqual([...items].map(x=>x.category),['saints','saints','mary','mary','jesus']);
  const [martyr,apostle,place]=items;
  assert.equal(martyr.image,repository+'hero/new.webp?v=03');
  assert.equal(martyr.text.de[1],'Ein kurzes Gebet.');
  assert.equal(heroTitle(martyr,'de').join(' '),'In Erinnerung an Neuer Name');
  assert.ok(martyr.text.es[1]);
  assert.equal(apostle.image,repository+'img-466-png/future.png');
  assert.equal(heroPlace(place,'de'),'Ort · Deutschland');
});

test('manifest mysteries use distinct trios, localized titles and full-size images',async()=>{
  const {catalogMotifs}=await featureExports('hero-catalog');
  const {itinerary}=await featureExports('hero');
  const {heroTitle}=await featureExports('hero-prayers');
  const entries=Array.from({length:20},(_,i)=>({
    id:'part'+i,label:'Part '+i,category:'mysteries',sources:{466:'small.png'},
    hero:{image:'hero/part'+i+'.webp?v=123a',text:{pl:['różańca świętego','Tajemnica '+i]}}
  }));
  const items=catalogMotifs(entries);
  assert.equal(items.length,20);
  assert.equal(heroTitle(items[0],'pl').join(' '),'Rozważanie tajemnic różańca świętego');
  assert.match(items[0].image,/hero\/part0\.webp/);
  const [reflection]=catalogMotifs([{...entries[0],hero:{
    mysterySet:'joyful',reflections:{pl:['Maryja rusza','w drogę','Maryjo, do kogo mogę dziś pójść?']}
  }}]);
  assert.equal(reflection.mysterySet,'joyful');
  assert.equal(heroTitle(reflection,'pl').join(' '),'Maryja rusza w drogę');
  assert.equal(reflection.text.pl[1],'Maryjo, do kogo mogę dziś pójść?');
  const [invalid]=catalogMotifs([{...entries[0],hero:{mysterySet:'unknown',reflections:{pl:['','x']}}}]);
  assert.equal(invalid.mysterySet,undefined);
  assert.equal(invalid.text.pl[0],'Part 0');
  const saints=Array.from({length:32},(_,i)=>({category:'saints',id:'s'+i}));
  const visits=itinerary('',[...items,...saints]).filter(v=>v.group[0].category==='mysteries');
  assert.equal(new Set(visits.map(v=>v.group[v.position].id)).size,20);
  for(const {group} of visits) assert.equal(new Set(group).size,3);
});

test('mystery caption uses the catalog order and the active language',async()=>{
  const {mysteryCaption}=await featureExports('hero-prayers');
  const item={mysterySet:'luminous',names:{pl:'III. Głoszenie',de:'III. Verkündigung',pt:'III. O anúncio'}};
  assert.equal(mysteryCaption(item,'pl'),'III tajemnica światła');
  assert.equal(mysteryCaption(item,'de'),'3. lichtreiches Geheimnis');
  assert.equal(mysteryCaption(item,'pt'),'Terceiro mistério luminoso');
  assert.equal(mysteryCaption(item,'en'),'Luminous Mystery');
  assert.equal(mysteryCaption({},'en'),'');
});

test('front-facing devices share one case ratio and account for the button side', () => {
  const css = readFileSync('dist/design/base.css', 'utf8');
  const landing = readFileSync('dist/design/landing.css','utf8');
  assert.match(css,/--scene-h:calc\(1024 \* var\(--body-w\) \* 1220 \/ var\(--body-h\) \/ 990\)/);
  const scenes = [...css.matchAll(/\.sr-photo--(\w+) \{--body-w:(\d+); --body-h:(\d+)\}/g)];
  assert.deepEqual(scenes.map(m => m[1]), ['hand', 'exam', 'car', 'pair']);
  for (const [,name,width,height] of scenes) {
    const sceneHeight = 1024 * width * 1220 / height / 990;
    assert.ok(sceneHeight > 850 && sceneHeight < 1200, name);
    assert.ok((css + landing).includes('.sr-photo--'+name+'::before'));
  }
  assert.ok(css.includes('--face-w:calc(var(--body-w) * .92)'));
  assert.ok(css.includes('--face-h:var(--body-h)'));
  assert.match(landing,/\.sr-photo--hand::before \{[^}]+--upright:-1/);
  assert.match(css,/\.sr-photo--exam::before \{[^}]+--upright:-1/);
  assert.match(landing,/\.sr-other-screen \{--face-x:\d+; --upright:-1; --sr-display:var\(--sr-train\)/);
  assert.match(css,/aspect-ratio:1536 \/ var\(--scene-h\)/);
  assert.match(css,/\.sr-photo--car::before \{\s+box-shadow:inset [^,;]+;/);
});

test('each visible USB-C port gets the same recessed finish in both themes', () => {
  const base = readFileSync('dist/design/base.css', 'utf8');
  const landing = readFileSync('dist/design/landing.css', 'utf8');
  const styles = base + landing;
  assert.match(base, /\.sr-photo,\s*\.photo\.sr-photo--exam\s*\{[^}]*--socket-ink:/);
  const ports = [...styles.matchAll(/\.sr-photo--(\w+)\s*\{[^{}]*--socket-shade:([^;]+);/g)];
  const counts = Object.fromEntries(ports.map(([,scene,shade]) =>
    [scene, (shade.match(/var\(--socket-ink\)/g) || []).length]));
  assert.deepEqual(counts, {hand:1, exam:1, car:1, train:1, pair:2});
  // A missing focus invalidates the entire background, including both ports.
  const overlays = [...landing.matchAll(/\.sr-photo::after\s*\{[^}]*background:([^;]+);/g)];
  assert.equal(overlays.length, 2);
  for (const [,background] of overlays) {
    assert.match(background, /var\(--socket-shade,/);
    assert.match(background, /var\(--sr-focus,\s*50% 50%\)/);
  }
  assert.match(base, /\.photo\.sr-photo--exam::after\s*\{\s*background:var\(--socket-shade\)/);
});

test('the device tour uses the installer version without rounding or accepting invalid data', async () => {
  const {JSDOM} = await import('jsdom');
  const bundle = await build({entryPoints:['src/rosary-tour.ts'],bundle:true,write:false,format:'iife',globalName:'ui'});
  const {window:w} = new JSDOM(readFileSync('dist/index.html','utf8'),{runScripts:'outside-only'});
  try {
    const api = w.eval(bundle.outputFiles[0].text+'\nui');
    const label = w.document.querySelector('#rosary-preview #rosary-version').textContent;
    assert.match(label,/^\d+\.\d{2}$/);
    for(const lang of Object.keys(api.rosaryCopy)) {
      assert.ok(readFileSync('dist/'+lang+'.html','utf8').includes('id="rosary-version">'+label+'</span>'));
    }
    for (const version of ['v2.01','v2.20','v2.99','v3.00','v2.2.0','v2.2','2.1','<script>',null]) {
      let request;
      w.fetch = async (url,options) => {
        request=[url,options.cache];
        return {ok:true,json:async()=>({version})};
      };
      const actual=await api.publishedVersion();
      assert.deepEqual(request,['/smartrosary-web-installer/manifest.json','no-cache']);
      assert.equal(actual,['v2.01','v2.20','v2.99','v3.00'].includes(version)?version.slice(1):undefined);
    }
    w.fetch = async () => { throw Error('offline'); };
    assert.equal(await api.publishedVersion(),undefined);
    w.fetch = async () => ({ok:false,json:async()=>({version:'v9.99'})});
    assert.equal(await api.publishedVersion(),undefined);
  } finally {w.close();}
});

test('device, app and dashboard tours keep localized captions, working controls and light and dark screenshots', async () => {
  const {JSDOM} = await import('jsdom');
  const {build} = await import('esbuild');
  const bundle = await build({entryPoints:['src/companion.ts'],bundle:true,write:false,format:'iife',globalName:'ui'});
  for (const lang of ['de','en','fr','pl','es','pt']) {
    const {window:w} = new JSDOM(readFileSync('dist/'+lang+'.html','utf8'),{runScripts:'outside-only'});
    const doc = w.document;
    try {
      assert.match(doc.querySelector('#app-heading').textContent,/Smart Rosary/);
      assert.match(doc.querySelector('#app-description').textContent,/Bluetooth.*(?:Wi-Fi|WLAN).*(?:USB.*Android|Android.*USB)/);
      assert.match(doc.querySelector('#dashboard-copy').textContent,/Bluetooth.*Chrome.*Bluefy/);
      assert.match(doc.querySelector('#dashboard-action').href,/smartrosary-dashboard/);
      const desktop = doc.querySelector('#dashboard + #companion-app + #desktop-app');
      assert.equal(desktop.href,'https://drlechk.github.io/smartrosary-desktop-app/'+lang+'.html');
      assert.equal(doc.querySelector('#desktop-page').href,desktop.href);
      assert.equal(doc.querySelector('#desktop-action').textContent,desktop.textContent);
      assert.equal(doc.querySelectorAll('a[href="'+desktop.href+'"]').length,4);
      assert.equal(doc.querySelector('#dashboard-action + #desktop-action').href,desktop.href);
      assert.equal(doc.querySelector('.sr-sitemap [data-i18n="desktopApp"]').href,desktop.href);
      assert.ok(desktop.textContent.trim());
      assert.equal(doc.querySelector('#desktop-action span').textContent,desktop.textContent);
      const skill=()=>Array.from(doc.querySelectorAll('#smart-assistant > div:first-child [data-assistant]'),
        el=>[el.textContent,el.getAttribute('href')]);
      const staticSkill=skill();
      w.eval(bundle.outputFiles[0].text+'\nui.companion();');
      assert.deepEqual(skill(),staticSkill);
      const chats=doc.querySelector('#assistant-tour');
      const active=()=>chats.querySelector('.sr-chat-slide[aria-hidden=false]');
      const captions=new Set();
      for(let i=0;i<7;i++) {
        assert.equal(chats.querySelectorAll('.sr-chat-slide[aria-hidden=false]').length,1);
        assert.equal(chats.querySelector('output').textContent,(i+1)+' / 7');
        for (const slot of ['left','center','right'])
          assert.equal(chats.querySelectorAll('.sr-chat-slide[data-slot='+slot+']').length,1);
        assert.equal(chats.querySelectorAll('.sr-chat-slide[data-slot=back]').length,4);
        const forward=chats.querySelector('[data-slot=right]');
        captions.add(active().querySelector('[data-assistant=caption]').textContent);
        if(i===0) assert.match(active().textContent,/14.*21.*24.*27/s);
        if(i===4) assert.match(active().textContent,/2027/);
        if(i===5) assert.match(active().textContent,/2026.*WebMCP/s);
        chats.querySelector('[data-next]').click();
        assert.equal(active(),forward);
      }
      assert.equal(captions.size,7);
      chats.querySelector('[data-back]').click();
      assert.equal(chats.querySelector('output').textContent,'7 / 7');
      const previews=doc.querySelector('#skill-tour');
      for(const [i,name] of ['list','chat','claude','gemini'].entries()){
        assert.equal(previews.querySelector('output').textContent,(i+1)+' / 4');
        assert.equal(previews.querySelector('[data-slot=center] img').dataset.skillView,name);
        previews.querySelector('[data-next]').click();
      }
      assert.equal(chats.querySelector('output').textContent,'7 / 7');
      for (const mode of ['light','dark']) {
        doc.documentElement.dataset.srTheme=mode;
        doc.dispatchEvent(new w.Event('sr-theme'));
        for (const [id,size] of [['app-tour',7],['dashboard-tour',9],['rosary-tour',15]]) {
          const tour = doc.getElementById(id);
          const slot = name => tour.querySelector('[data-slot="'+name+'"] img');
          const start = slot('center').src;
          const frames = new Set();
          const progress = tour.querySelector('output');
          for (let i=0; i<size; i++) {
            const slide = slot('center');
            const right = slot('right');
            const shown = [...tour.querySelectorAll('.sr-frames button')].filter(button => !button.inert);
            assert.equal(shown.length,3);
            assert.equal(new Set(shown.map(button=>button.querySelector('img').src)).size,3);
            assert.equal(slide.alt,tour.querySelector('.sr-tour-caption').textContent);
            assert.ok(slide.alt.length>20);
            assert.match(slide.src,new RegExp(id==='rosary-tour' ? '/rosary/'+lang+'-' : '/'+lang+'-'+mode+'-'));
            assert.equal(readFileSync('dist/'+slide.src).toString('ascii',8,12),'WEBP');
            frames.add(slide.src);
            tour.querySelector('[data-next]').click();
            assert.equal(slot('left'),slide);
            assert.equal(slot('center'),right);
            assert.equal(shown.filter(button=>!button.inert).length,2);
            assert.equal(slot('right').closest('button').dataset.wing,'right');
          }
          assert.equal(frames.size,size);
          assert.equal(start,slot('center').src);
          if (id === 'dashboard-tour') {
            for (const name of ['history-editor','intention-editor','settings','prayers']) {
              assert.ok([...frames].some(src=>src.endsWith('-'+name+'.webp')));
            }
          }
          if(id==='rosary-tour') {
            for(const view of ['decade','peace','mercy'])
              assert.ok([...frames].some(src=>src.endsWith('-'+view+'.webp')));
          }
          assert.ok([...frames].some(src=>src.endsWith(id==='app-tour'?'-photo.webp':id==='rosary-tour'?'-scheduledIntention.webp':'-upload.webp')));
          tour.querySelector('[data-back]').click();
          assert.notEqual(start,slot('center').src);
          tour.querySelector('[data-next]').click();
          assert.match(progress.textContent,new RegExp('/ '+size+'$'));
          tour.querySelector('[data-play]').click();
          assert.ok(tour.querySelector('[data-play]').title);
        }
      }
    } finally {w.close();}
  }
});

test('local case preview opens and closes independently of the assembly link', async () => {
  const {JSDOM}=await import('jsdom');
  const bundle=await build({entryPoints:['src/hardware.ts'],bundle:true,write:false,format:'iife',globalName:'ui'});
  const labels={de:['Öffnen','Schließen'],en:['Open','Close'],pl:['Otwórz','Zamknij'],
    fr:['Ouvrir','Fermer'],es:['Abrir','Cerrar'],pt:['Abrir','Fechar']};
  for(const [lang,pair] of Object.entries(labels)){
    const {window:w}=new JSDOM(readFileSync('dist/'+lang+'.html','utf8'),{runScripts:'outside-only'});
    try {
      w.eval(bundle.outputFiles[0].text+';ui.hardware("'+lang+'")');
      const section=w.document.querySelector('.sr-dashboard + #travel-case');
      const button=section.querySelector('button'), img=section.querySelector('img');
      const alt=img.alt, href=section.querySelector('a').href;
      assert.equal(button.hidden,false);
      assert.equal(button.textContent,pair[0]);
      button.click();
      assert.equal(button.textContent,pair[1]);
      assert.equal(img.getAttribute('src'),'design/travel-case-open.png');
      assert.notEqual(img.alt,alt);
      button.click();
      assert.equal(button.textContent,pair[0]);
      assert.equal(img.getAttribute('src'),'design/travel-case.png');
      assert.equal(img.alt,alt);
      assert.equal(section.querySelector('a').href,href);
    } finally {w.close();}
  }
});

test('FAQ uses the page language and the same purchase dialog as the hardware section', async () => {
  const {JSDOM} = await import('jsdom');
  const bundle = await build({entryPoints:['src/hardware.ts'],bundle:true,write:false,format:'iife',globalName:'ui'});
  const titles = {de:'Fragen zu Smart Rosary',en:'Questions about Smart Rosary',pl:'Pytania o Smart Rosary',
    fr:'Questions sur Smart Rosary',es:'Preguntas sobre Smart Rosary',pt:'Perguntas sobre o Smart Rosary'};
  for (const [lang, heading] of Object.entries(titles)) {
    const {window:w} = new JSDOM(readFileSync('dist/'+lang+'.html','utf8'),{runScripts:'outside-only'});
    try {
      const doc = w.document;
      assert.equal(doc.querySelector('#faq-heading').textContent,heading);
      const shop = doc.querySelector('[data-hardware=details]');
      const faq = doc.querySelector('.sr-faq [data-i18n=faqShop]');
      assert.equal(faq.href,shop.href);
      assert.match(faq.textContent,/Waveshare/);
      const dialog = doc.querySelector('#sr-purchase');
      let opened = 0;
      dialog.showModal = () => opened++;
      w.eval(bundle.outputFiles[0].text+';ui.hardware("'+lang+'")');
      for (const link of [faq,shop]) {
        assert.equal(link.getAttribute('aria-haspopup'),'dialog');
        assert.equal(link.dispatchEvent(new w.MouseEvent('click',{cancelable:true})),false);
        assert.equal(dialog.querySelector('[data-hardware=purchaseShop]').href,shop.href);
      }
      assert.equal(opened,2);
    } finally { w.close(); }
  }
});

test('mystery ring keeps the active marker clear of the inner portrait', async () => {
  const {JSDOM} = await import('jsdom');
  const css = readFileSync('dist/design/landing.css','utf8');
  const {window} = new JSDOM(`<style>${css}</style>
    <div class="sr-slide" data-category="mysteries"><div class="sr-product sr-shrine">
      <svg class="halo"><circle class="sr-marker" r="30"/></svg>
    </div></div>`);
  try {
    const frame = window.document.querySelector('.sr-shrine');
    const inset = parseFloat(window.getComputedStyle(frame).getPropertyValue('--portrait-gap'));
    const ring = window.getComputedStyle(frame.querySelector('.halo'));
    assert.equal(ring.width, ring.height);
    assert.equal(ring.left, '50%');
    assert.equal(ring.top, '50%');
    assert.equal(ring.transform, 'translate(-50%,-50%)');
    const scale = parseFloat(window.getComputedStyle(frame.querySelector('.halo')).width) / 100;
    const stroke = parseFloat(window.getComputedStyle(frame.querySelector('.sr-marker')).strokeWidth);
    // The marker is centred at radius 234 in a 520-unit SVG. The gold rim adds 3px.
    for (const width of [157, 194, 222, 314]) {
      const innerEdge = (234 - 30 - stroke / 2) * scale * width / 520;
      const gap = innerEdge - (width / 2 - inset + 3);
      assert.ok(gap >= 7 && gap <= 10, 'portrait gap at ' + width + 'px: ' + gap);
    }
    frame.parentElement.dataset.category = 'mary';
    assert.equal(parseFloat(window.getComputedStyle(frame).getPropertyValue('--portrait-gap')) || 0, 0);
  } finally { window.close(); }
});

test('mystery ring leaves a gap at all eight arc ends', async () => {
  const {JSDOM} = await import('jsdom');
  const {spaceMysteryArcs} = await featureExports('hero');
  for (const lang of ['pl','de','en','es','fr','pt']) {
    const {window} = new JSDOM(readFileSync('dist/'+lang+'.html','utf8'));
    const original = window.document.querySelector('.sr-hero .halo');
    const ring = original.cloneNode(true);
    spaceMysteryArcs(ring);
    const arcs = ring.querySelectorAll(':scope > g[transform^="rotate"]');
    assert.equal(arcs.length,4);
    for (const arc of arcs) {
      const ends = arc.querySelectorAll('circle[r="1.45"]');
      assert.equal(ends.length,2);
      const points = [...ends].map(node => node.getAttribute('transform').slice(10,-1));
      assert.equal(arc.querySelector('path').getAttribute('d'),'M'+points[0]+' A234 234 0 0 1 '+points[1]);
      points.forEach((point,i) => {
        const [x,y] = point.split(' ').map(Number);
        const gap = Math.hypot(x-(i?234:0),y+(i?0:234)) - 30 - 3 - 1.45;
        assert.ok(gap>=9 && gap<=12);
      });
    }
    assert.notEqual(original.innerHTML,ring.innerHTML);
    window.close();
  }
});

function checkGuide(area, lang) {
  const file = 'design/guides/smart-rosary-' + lang;
  const download = area.querySelector('a[download]');
  assert.equal(area.querySelector('#guide-language').value, lang);
  assert.equal(download.hreflang, lang);
  assert.equal(download.getAttribute('href'), file + '.pdf');
  assert.equal(area.querySelector('.sr-guide-cover').getAttribute('href'), file + '.pdf');
  assert.equal(area.querySelector('img').getAttribute('src'), file + '.png');
}

test('guide selector defaults to the page language after the FAQ', async () => {
  const {JSDOM} = await import('jsdom');
  const home = readFileSync('dist/index.html','utf8');
  for (const lang of pageLanguages(home)) {
    const {window} = new JSDOM(readFileSync('dist/'+lang+'.html','utf8'));
    const area = window.document.querySelector('#quick-guide');
    assert.ok(area.previousElementSibling.matches('.sr-faq'));
    assert.ok(area.nextElementSibling.matches('.sr-motto'));
    assert.equal(area.nextElementSibling.nextElementSibling.id,'share');
    assert.match(area.querySelector('p').textContent,/AMOLED/);
    const picker = area.querySelector('select');
    assert.equal(picker.labels.length, 1);
    assert.deepEqual([...picker.options].map(o => o.value).sort(), ['de','en','es','fr','it','la','pl','pt']);
    assert.equal(area.querySelectorAll('[download]').length, 1);
    assert.ok(picker.nextElementSibling.matches('a[download]'));
    if (lang === 'de') {
      assert.equal(area.querySelector('h2').textContent,'Schnellanleitung zum Ausdrucken');
      assert.equal(picker.labels[0].textContent,'PDF-Sprache');
      assert.equal(area.querySelector('[download]').textContent,'PDF herunterladen');
    }
    checkGuide(area, lang);
    window.close();
  }
});

test('localized product and Companion keywords follow language changes without a reload', async () => {
  const {JSDOM} = await import('jsdom');
  for (const prefix of ['', 'app-']) {
    const file = prefix+'en.html';
    const {window:w} = new JSDOM(readFileSync('dist/'+file,'utf8'), {
      url:'https://drlechk.github.io/smartrosary/'+file, runScripts:'outside-only'
    });
    try {
      const doc = w.document;
      w.matchMedia = () => ({matches:false,addEventListener(){}});
      if (prefix) w.eval(readFileSync('dist/app-changelog.js','utf8'));
      w.eval(doc.querySelector('body script:not([src])').textContent);
      w.eval(readFileSync('dist/design/site.js','utf8'));
      await new Promise(resolve => w.addEventListener('load',resolve,{once:true}));
      const picker = doc.querySelector('#lang');
      for (const lang of ['de','es','fr','pl','pt','en']) {
        picker.value = lang;
        picker.dispatchEvent(new w.Event('change',{bubbles:true}));
        await Promise.resolve();
        const expected = readFileSync('dist/'+prefix+lang+'.html','utf8').match(/<meta name="keywords" content="([^"]+)"/)[1];
        assert.equal(doc.querySelector('meta[name=keywords]').content,expected);
        assert.equal(JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent).keywords,expected);
      }
    } finally { w.close(); }
  }
});

test('guide selector updates both links and the preview independently of the site language', async () => {
  const {JSDOM} = await import('jsdom');
  const {window:w} = new JSDOM(readFileSync('dist/index.html','utf8'), {
    url:'https://drlechk.github.io/smartrosary/?lang=de', runScripts:'outside-only'
  });
  try {
    const doc = w.document;
    w.matchMedia = () => ({matches:false,addEventListener(){}});
    w.eval(doc.querySelector('body script:not([src])').textContent);
    w.eval(readFileSync('dist/design/site.js','utf8'));
    await new Promise(resolve => w.addEventListener('load',resolve,{once:true}));
    const area = doc.querySelector('#quick-guide');
    const picker = area.querySelector('#guide-language');
    const site = doc.querySelector('#lang');
    checkGuide(area, 'de');
    for (const option of picker.options) {
      picker.value = option.value;
      picker.dispatchEvent(new w.Event('change',{bubbles:true}));
      checkGuide(area, option.value);
      assert.equal(doc.documentElement.lang, 'de');
      assert.equal(site.value, 'de');
      assert.equal(area.querySelector('[download]').textContent, 'PDF herunterladen');
      const pdf = readFileSync('dist/' + area.querySelector('[download]').getAttribute('href'));
      assert.equal(pdf.toString('ascii',0,5),'%PDF-');
    }
    site.value = 'en';
    site.dispatchEvent(new w.Event('change',{bubbles:true}));
    await Promise.resolve();
    checkGuide(area, 'en');
    assert.equal(area.querySelector('[download]').textContent,'Download PDF');
  } finally { w.close(); }
});

test('Companion download page rotates nineteen captioned views in each language and theme', async () => {
  const {JSDOM} = await import('jsdom');
  const {build} = await import('esbuild');
  const bundle = await build({entryPoints:['src/companion.ts'],bundle:true,write:false,format:'iife',globalName:'ui'});
  for (const lang of ['de','en','fr','pl','es','pt']) {
    const {window:w} = new JSDOM(readFileSync('dist/app-'+lang+'.html','utf8'),{runScripts:'outside-only'});
    try {
      w.eval(bundle.outputFiles[0].text+'\nui.companion();');
      assert.equal(w.document.querySelector('.sr-app-examples'),null);
      const tour=w.document.querySelector('#app-tour');
      for (const mode of ['light','dark']) {
        w.document.documentElement.dataset.srTheme=mode;
        w.document.dispatchEvent(new w.Event('sr-theme'));
        const captions=new Set();
        for (let i=0;i<19;i++) {
          const image=tour.querySelector('[data-slot=center] img');
          assert.ok(image.src.startsWith('design/companion/'+lang+'-'+mode+'-'));
          assert.ok(existsSync('dist/'+image.src));
          assert.equal(image.alt,tour.querySelector('.sr-tour-caption').textContent);
          assert.equal(tour.querySelector('output').textContent,(i+1)+' / 19');
          captions.add(image.alt);
          tour.querySelector('[data-next]').click();
        }
        assert.equal(captions.size,19);
        assert.equal([...captions].filter(c=>c.startsWith("Android · ")).length,2);
      }
    } finally {w.close();}
  }
});

test('First-time prayer links are localized before scripts run and keep the device guide', async()=>{
  const {JSDOM}=await import('jsdom');
  for(const [lang,code] of Object.entries({pl:'pl',de:'ge',es:'sp',en:'en',pt:'po',fr:'fr'})){
    const {window}=new JSDOM(readFileSync('dist/'+lang+'.html','utf8'));
    try{
      const section=window.document.querySelector('.sr-highlights + .sr-prayer-guides');
      assert.ok(section.previousElementSibling.querySelector('[data-product="4"][href$="#rosary"]'));
      assert.ok(section.querySelector('summary').textContent.trim());
      assert.ok(section.querySelector('details p').textContent.length>100);
      const links=Array.from(section.querySelectorAll('a'));
      assert.equal(links.length,3);
      for(const link of links){
        assert.equal(link.hreflang,lang);
        assert.equal(link.protocol,'https:');
        assert.ok(link.relList.contains('noreferrer'));
        assert.ok(link.textContent.trim());
      }
      const [rosary,mercy,peace]=links;
      assert.equal(rosary.hostname,'www.vatican.va');
      if(lang==='pl')assert.ok(rosary.pathname.includes('/pl/') && rosary.hash.startsWith('#:~:text='));
      else assert.ok(rosary.pathname.endsWith('/misteri_'+code+'.html'));
      assert.equal(mercy.hostname,'www.vaticannews.va');
      assert.ok(mercy.pathname.startsWith('/'+lang+'/'));
      assert.equal(peace.hostname,'www.vatican.va');
      assert.ok(peace.pathname.endsWith('medjugorje_'+code+'.html'));
    }finally{window.close();}
  }
});

test('Living Rosary follows the papal intention in the selected language on all three screens', {skip:!official}, async()=>{
  const {JSDOM}=await import('jsdom');
  for(const lang of ['pl','de','fr','es','pt','en']){
    const {window}=new JSDOM(readFileSync('dist/about-'+lang+'.html','utf8'),{runScripts:'outside-only'});
    try{
      assert.doesNotMatch(window.document.querySelector('footer').textContent,/SmartRosary/i,lang);
      const data=window.document.getElementById('monthly-data');
      const {items,ui}=JSON.parse(data.textContent);
      const section=window.document.getElementById('beispiel');
      const value=selector=>section.querySelector(selector).textContent;
      const RealDate=window.Date;
      let today;
      window.Date=class extends RealDate{
        constructor(...args){super(...(args.length?args:[today]));}
      };
      for(const year of [2026,2027])for(let month=0;month<12;month++){
        today=new RealDate(year,month,year===2027 && month===0 ? 4 : 1,0,0);
        if(year===2026 && month===0)window.eval(data.nextElementSibling.textContent);
        else window.dispatchEvent(new window.Event('pageshow'));
        assert.ok(!section.hidden);
        const adoption=items.find(p=>p.id===(lang==='pl'?'duchowa-adopcja':'duchowa-adopcja-'+lang));
        const localized=items.find(p=>p.id==='papal-'+year+'-'+lang);
        assert.ok(items.every(item=>item===adoption || item.id.startsWith('papal-') && item.id.endsWith('-'+lang)));
        assert.ok(!section.querySelector('details,.original'));
        assert.ok(!Object.hasOwn(ui,'original'));
        assert.doesNotMatch(value('.example-selection'),/PMK|Düsseldorf/);
        const label=new Intl.DateTimeFormat(lang,{month:'long',year:'numeric'}).format(today);
        const {title,desc}=localized.entries[month];
        const monthName=new Intl.DateTimeFormat(lang,{month:'long'}).format(today);
        assert.ok(title.toLocaleLowerCase(lang).startsWith(monthName.toLocaleLowerCase(lang)));
        assert.ok(title.endsWith(String(year)));
        assert.equal(localized.months[month],year+'-'+String(month+1).padStart(2,'0'));
        assert.equal(value('.example-selection span'),ui.language);
        assert.equal(value('.example-selection li'),adoption.label+' (1)');
        assert.equal(value('[data-view=year] .example-row span'),adoption.entries[0].title);
        assert.equal(value('[data-view=year] [aria-current] span'),title);
        assert.equal(value('[data-view=prayer] .example-head'),title);
        assert.equal(section.querySelectorAll('.folge [lang="pl"], .example-selection [lang="pl"]').length,0);
        assert.ok(value('h3').includes(label));
        const pair=year===2026 ? (month===11 ? [2,2] : null)
          : [[3,1],[3,2],[3,3],[3,4],[3,5],[4,1],[3,4],[3,5],[4,1],[4,2],[4,3],[4,4]][month];
        const expected=pair ? ui.groups[pair[0]-1][0]+' '+['I','II','III','IV','V'][pair[1]-1] : '';
        assert.equal(value('.example-decade'),expected);
        assert.equal(section.querySelector('.example-copy').hidden,!pair);
        if(pair){
          assert.ok(value('.example-copy').includes(title));
          assert.ok(value('.example-copy').includes(ui.groups[pair[0]-1][pair[1]+1]));
        }
        assert.ok(value('.example-selection small').includes('13 / 32'));
        assert.equal(value('[data-view=month] [aria-current] span'),title);
        assert.equal(value('.example-text'),desc);
        assert.equal(value('.sinn'),desc);
        for(const view of ['year','month'])
          assert.equal(section.querySelector('[data-view='+view+'] [aria-current] small')?.textContent ?? '',expected);
        if(year===2026 && month===11){
          for(const day of [1,2,3]){
            today=new RealDate(2027,0,day,23,59,59);
            window.dispatchEvent(new window.Event('pageshow'));
            assert.equal(value('.example-text'),desc);
            assert.equal(value('.example-decade'),expected);
            assert.equal(value('[data-view=prayer] .example-head'),title);
          }
        }
      }
    }finally{window.close();}
  }
});

test('the two Polish film links share distinct static players and use the candle preview', async () => {
  const { JSDOM } = await import('jsdom');
  const { filmEditions } = await featureExports('share');
  const base = 'https://drlechk.github.io/smartrosary/';
  const {window} = new JSDOM(readFileSync('dist/pl.html','utf8'),{runScripts:'outside-only',url:base+'pl.html'});
  const bundle = await build({entryPoints:['src/share.ts'],bundle:true,write:false,format:'iife',globalName:'sharing'});
  window.eval(bundle.outputFiles[0].text+'\nsharing.initSharing();');
  const film = window.document.querySelector('.sr-road + a.sr-film-link');
  assert.equal(film.nextElementSibling.id,'wallpapers');
  assert.equal(film.hidden,false);
  assert.equal(film.href,base+filmEditions[0].path);
  assert.equal(window.document.querySelector('#share .sr-film-links'),null);
  for(const lang of ['pl','de','en','fr','es','pt']){
    const {window:w}=new JSDOM(readFileSync('dist/'+lang+'.html','utf8'),{url:base+lang+'.html'});
    const doc=w.document;
    const entry=doc.querySelector('.sr-road + a.sr-film-link');
    assert.equal(entry.getAttribute('href'),'film/'+lang+'/with-quotes/');
    assert.equal(entry.hreflang,lang);
    assert.equal(entry.nextElementSibling.id,'wallpapers');
    assert.equal(doc.querySelectorAll('a[href*="film/"]').length,1);
    assert.equal(doc.querySelector('[data-social="whatsapp"],a[href*="wa.me/"]'),null);
    assert.ok(doc.querySelector('[data-social="facebook"]'));
    assert.ok(existsSync('dist/'+entry.querySelector('img').getAttribute('src')));
    w.close();
  }
  const movies = new Set();
  for (const [i,{path,directPath,label}] of filmEditions.entries()) {
    assert.equal(path,'film/pl/'+['with-quotes','without-quotes'][i]+'/');
    const url = base+path;
    const { document } = new JSDOM(readFileSync('dist/'+path+'index.html','utf8'),{url}).window;
    const meta = name => document.querySelector('meta[property="og:'+name+'"]').content;
    assert.equal(meta('url'),url);
    assert.ok(meta('title').includes(label));
    assert.equal(document.querySelector('link[rel=canonical]').href,url);
    assert.equal(meta('image:width'),'1080');
    assert.equal(meta('image:height'),'1350');
    const bytes=readFileSync('dist/film/pl/'+basename(meta('image')));
    assert.equal(meta('image'),base+'film/pl/modlmy-sie-'+createHash('sha256').update(bytes).digest('hex').slice(0,10)+'.jpg');
    assert.ok(bytes.length<600000 && bytes.readUInt16BE()===0xffd8);
    const player = document.querySelector('video[controls][playsinline]');
    const [hevc, avc] = player.querySelectorAll('source');
    assert.equal(hevc.src,url+'modlmy-sie-hevc.mp4?v=8');
    assert.equal(hevc.type,'video/mp4; codecs="hvc1.1.6.L93.90, mp4a.40.2"');
    assert.equal(avc.src,url+'modlmy-sie.mp4?v=8');
    assert.equal(avc.type,'video/mp4');
    const light=readFileSync('dist/'+path+'modlmy-sie-hevc.mp4');
    assert.equal(light.toString('ascii',4,8),'ftyp');
    assert.ok(light.indexOf('hvc1')>0 && light.indexOf('moov')>0 && light.indexOf('moov')<light.indexOf('mdat'));
    assert.equal(meta('type'),'website');
    assert.equal(meta('image:secure_url'),meta('image'));
    assert.equal(document.querySelector('meta[property="og:video"]'),null);
    assert.ok(existsSync('dist/'+player.poster.slice(base.length)));
    const movie=readFileSync('dist/'+path+'modlmy-sie.mp4');
    assert.equal(movie.toString('ascii',4,8),'ftyp');
    movies.add(createHash('sha256').update(movie).digest('hex'));
    const share = new URL(document.querySelector('a.send').href);
    assert.equal(share.origin,'https://wa.me');
    const directURL = base+directPath;
    assert.equal(directPath,'wa/pl/film/'+['z-cytatami','bez-cytatow'][i]+'/');
    assert.equal(share.searchParams.get('text'),url);
    const html = readFileSync('dist/'+directPath+'index.html','utf8');
    const direct = new JSDOM(html,{url:directURL}).window.document;
    const tag = name => direct.head.querySelector('meta[property="og:'+name+'"]').content;
    assert.ok(Buffer.byteLength(direct.head.outerHTML)<300000);
    assert.equal(tag('url'),directURL);
    assert.equal(direct.querySelector('link[rel=canonical]').href,directURL);
    assert.equal(tag('type'),'website');
    assert.ok(tag('title').includes(label));
    assert.ok(tag('description').length>0 && tag('description').length<=80);
    for(const key of ['image','image:width','image:height','image:type']) assert.equal(tag(key),meta(key));
    assert.equal(tag('image:secure_url'),meta('image'));
    assert.equal(direct.querySelector('meta[http-equiv="refresh"],meta[property="og:video"]'),null);
    const directPlayer = direct.querySelector('video[controls][playsinline]');
    assert.equal(directPlayer.poster,player.poster);
    assert.ok(light.length<movie.length/2);
    const sources = el => Array.from(el.querySelectorAll('source'),s=>[s.src,s.type]);
    assert.deepEqual(sources(directPlayer),sources(player));
    assert.equal(directPlayer.muted,false);
    for(const asset of [direct.querySelector('script').src,direct.querySelector('link[rel=stylesheet]').href])
      assert.ok(existsSync('dist/'+asset.slice(base.length)));
    assert.equal(document.querySelector('.other').href,base+filmEditions[1-i].path+'index.html');
  }
  assert.equal(movies.size,2);
  for(const lang of ['de','en','fr','it','es','pt','la','pl']) {
    window.document.documentElement.lang=lang;
    await new Promise(resolve=>setTimeout(resolve,0));
    assert.equal(film.hidden,lang==='la');
    if(lang==='la') continue;
    assert.equal(film.lang,lang);
    assert.ok(film.querySelector('br + em').textContent.endsWith('.'));
    assert.equal(film.href,base+'film/'+lang+'/with-quotes/');
    assert.equal(window.document.querySelector('a[href*="wa.me/"]'),null);
  }
  window.close();
});

test('film share icons follow the credits and only share the selected language and edition', async () => {
  const { JSDOM } = await import('jsdom');
  const base='https://drlechk.github.io/smartrosary/';
  const languages=['de','en','it','es','fr','pt','pl'];
  for (const lang of languages) for (const slug of lang==='pl'?['with-quotes','without-quotes']:['with-quotes']) {
    const path='film/'+lang+'/'+slug+'/';
    const url=base+path;
    const {window:w}=new JSDOM(readFileSync('dist/'+path+'index.html','utf8'),{url,runScripts:'outside-only'});
    try {
      let copied, shared;
      Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async text=>{copied=text;}}});
      w.navigator.share=async obj=>{shared=obj;};
      w.eval(readFileSync('dist/film/player.js','utf8'));
      const doc=w.document;
      const nav=doc.querySelector('article details + footer nav');
      const home=doc.querySelector('article footer > a.home-link');
      assert.equal(home.href,base+(lang==='it'?'wa/it/':lang+'.html'));
      assert.equal(doc.documentElement.lang,lang);
      const closingWords = {"pl": "Wszędzie.", "de": "Überall.", "en": "Everywhere.", "fr": "Partout.", "it": "Ovunque.", "es": "En todas partes.", "pt": "Em toda a parte."};
      assert.equal(doc.querySelector('h1 br + em').textContent,closingWords[lang]);
      assert.ok(doc.querySelector('meta[property="og:title"]').content.includes(closingWords[lang]));
      assert.equal(doc.querySelector('link[rel=canonical]').href,url);
      assert.equal(doc.querySelector('meta[property="og:url"]').content,url);
      const image=doc.querySelector('meta[property="og:image"]').content;
      assert.ok(image.startsWith(base+'film/'+lang+'/'));
      assert.ok(existsSync('dist/'+image.slice(base.length)));
      assert.ok(existsSync('dist/'+doc.querySelector('video').poster.slice(base.length)));
      const sources=doc.querySelectorAll('video source');
      assert.equal(sources.length,2);
      for(const src of sources){
        assert.ok(src.src.startsWith(url) && src.src.endsWith('.mp4?v=8'));
        assert.ok(existsSync('dist/'+src.src.slice(base.length).split('?')[0]));
      }
      const translations=doc.querySelectorAll('.film-languages a');
      assert.equal(translations.length,languages.length-1);
      for(const item of translations){
        assert.ok(languages.includes(item.lang) && item.lang!==lang);
        assert.equal(item.href,base+'film/'+item.lang+'/with-quotes/');
      }
      assert.ok(nav.compareDocumentPosition(home) & w.Node.DOCUMENT_POSITION_FOLLOWING);
      assert.equal(doc.querySelector('script[src$="fullscreen.js"]').src,base+'film/fullscreen.js');
      const items=Object.fromEntries(Array.from(nav.children,el=>[el.dataset.social,el]));
      assert.deepEqual(Object.keys(items),['whatsapp','facebook','instagram','telegram','pinterest','linkedin',
        'threads','bluesky','x','reddit','email','copy','native']);
      assert.equal(doc.querySelectorAll('a[href^="https://wa.me/"]').length,1);
      const params={whatsapp:'text',facebook:'u',telegram:'url',pinterest:'url',linkedin:'url',
        threads:'text',bluesky:'text',x:'url',reddit:'url',email:'body'};
      for(const [id,key] of Object.entries(params)) {
        const link=new URL(items[id].href);
        assert.equal(link.searchParams.get(key).split('\n').at(-1),url,id);
      }
      for(const item of Object.values(items)){
        assert.ok(item.getAttribute('aria-label'));
        const img=item.querySelector('img');
        if(img) assert.ok(existsSync('dist/'+img.src.slice(base.length)),img.src);
      }
      assert.equal(new URL(items.pinterest.href).searchParams.get('media'),doc.querySelector('meta[property="og:image"]').content);
      assert.equal(items.instagram.getAttribute('aria-haspopup'),'dialog');
      assert.equal(doc.querySelector('dialog input').value,url);
      assert.equal(doc.querySelector('dialog a[download]').href,doc.querySelector('video').poster);
      items.copy.click();items.native.click();
      await new Promise(resolve=>setTimeout(resolve,0));
      assert.equal(doc.querySelector(".film-share [role=status]").textContent,doc.body.dataset.done || "Skopiowano link do filmu.");
      assert.equal(copied,url);
      assert.equal(shared.url,url);
    } finally {w.close();}
  }
});
