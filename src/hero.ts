import { getCatalog } from './gallery';
import { catalogMotifs } from './hero-catalog';
import { heroPlace, heroTitle, mysteryCaption, mysterySets, motifs, type Language, type Motif } from './hero-prayers';
import { translated } from './theme';

const introMs = 3000;
const prayerMs = 8000;
type Visit = { group: Motif[], position: number };

function shuffle<T>(values: T[]): T[] {
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j]!, values[i]!];
  }
  return values;
}

// Each category has its own shuffled deck. Use every card before
// reshuffling and keep a group distinct even when it spans two decks.
function draw(pool: Motif[], size: number) {
  let deck: Motif[] = [];
  return () => {
    const group: Motif[] = [];
    while (group.length < Math.min(size, pool.length)) {
      if (!deck.length) deck = shuffle([...pool]);
      const next = deck.findIndex(entry => !group.includes(entry));
      group.push(deck.splice(next, 1)[0]!);
    }
    return group;
  };
}

export function itinerary(previous = '', catalog:Motif[] = motifs) {
  const saints = shuffle(catalog.filter(entry => entry.category === 'saints'));
  const mary = catalog.filter(entry => entry.category === 'mary');
  const mysteries = catalog.filter(entry => entry.category === 'mysteries');
  const jesus = catalog.filter(entry => entry.category === 'jesus');
  const rounds = Math.max(1, Math.ceil(saints.length / 4), Math.ceil(mary.length / 3),
                          Math.ceil(mysteries.length / 3), jesus.length);
  const pools = shuffle([
    {pool: mysteries, pick: draw(mysteries, 3)},
    {pool: mary, pick: draw(mary, 3)},
    {pool: saints, pick: draw(saints, 3)},
    {pool: jesus, pick: draw(jesus, 1)}
  ].filter(({pool}) => pool.length));
  if (pools[0]?.pool.some(entry => entry.id === previous)) {
    pools.push(...pools.splice(0, 1));
  }
  const visits: Visit[] = [];
  for (let i = 0; i < rounds; i++) {
    for (const {pool, pick} of pools) {
      // Preserve the original balanced 3–4 portrait groups for saints.
      const group = pool === saints && saints.length >= rounds * 3
        ? saints.slice(Math.floor(i * saints.length / rounds), Math.floor((i + 1) * saints.length / rounds))
        : pick();
      group.forEach((_, position) => visits.push({group, position}));
    }
  }
  return visits;
}

// A null stop reuses the original welcome panel. Work backwards so the
// last stretch before the loop restarts also has room for 12–18 images.
export function withWelcome(visits: Visit[]) {
  const cut = new Map<number, number>();
  for (let start = visits.length - 12; start >= 0; start--) {
    if (visits[start]!.position !== 0) continue;
    const ends: number[] = [];
    for (let end = start + 12; end <= start + 18; end++) {
      if (end === visits.length || cut.has(end)) ends.push(end);
    }
    if (ends.length) cut.set(start, ends[Math.floor(Math.random() * ends.length)]!);
  }
  const order: (Visit | null)[] = [];
  for (let start = 0; start < visits.length;) {
    const end = cut.get(start) ?? visits.length;
    order.push(null, ...visits.slice(start, end));
    start = end;
  }
  return order;
}

function element(tag: string, className: string) {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

// Leave room for the 30-unit marker, its stroke and both end beads.
// Apply only to the cloned mystery ring so other hero slides stay unchanged.
export function spaceMysteryArcs(halo: SVGElement) {
  const radius = 234;
  const angle = 11 * Math.PI / 180;
  const x = (radius * Math.sin(angle)).toFixed(2);
  const y = (radius * Math.cos(angle)).toFixed(2);
  for (const arc of halo.querySelectorAll(':scope > g[transform^="rotate"]')) {
    arc.querySelector('path')?.setAttribute('d', 'M'+x+' -'+y+' A234 234 0 0 1 '+y+' -'+x);
    const ends = arc.querySelectorAll('circle[r="1.45"]');
    ends[0]?.setAttribute('transform', 'translate('+x+' -'+y+')');
    ends[1]?.setAttribute('transform', 'translate('+y+' -'+x+')');
  }
}

async function prepare(visit: Visit, ring: SVGElement) {
  const {group} = visit;
  const category = group[0]!.category;
  const windows = category === 'saints';
  const panel = element('div', 'sr-inside sr-slide');
  const round = category === 'mary' || category === 'mysteries';
  const art = element('div', windows ? 'sr-windows' : round ? 'sr-product sr-shrine' : 'sr-christ');
  art.setAttribute('aria-hidden', 'true');
  // The original ring has four arcs, followed by the symbols clockwise
  // from the star. Modify the cloned symbols only on mystery slides.
  const markers: SVGElement[] = [];
  if (round) {
    const halo = ring.cloneNode(true) as SVGElement;
    art.append(halo);
    if (category === 'mysteries') {
      spaceMysteryArcs(halo);
      const icons = halo.querySelectorAll<SVGElement>(':scope > g[transform^="translate"]');
      icons.forEach((icon, i) => {
        const disc = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        const set = mysterySets[i];
        if (!set) return;
        disc.setAttribute('r', '30');
        disc.classList.add('sr-marker');
        const detail = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        // Light rays, the host, the radiance of the cross and crown jewels.
        detail.setAttribute('d', {
          joyful: 'M-12 -12l-3 -3M12 -12l3 -3M-12 12l-3 3M12 12l3 3',
          luminous: 'M-12 -11h-4M12 -11h4M-11 -16l-3 -2M11 -16l3 -2M-6 4Q0 8 6 4',
          sorrowful: 'M-5 -12l-4 -4M5 -12l4 -4M-5 -2l-6 6M5 -2l6 6M-6 13h12',
          glorious: 'M0 -3l3 5 -3 5 -3 -5ZM-8 4h1M7 4h1'
        }[set]);
        detail.classList.add('sr-engraving');
        icon.prepend(disc);
        icon.append(detail);
        icon.dataset.set = set;
        markers.push(icon);
      });
    }
  }
  panel.append(art);
  const frame = element('div', 'sr-portrait');
  if (!windows) art.append(frame);
  function localImage({id, blessed}: Motif) {
    const version = id === 'jezus' ? '?v=art-4' : blessed ? '?v=portrait-2' : category === 'mary' ? '?v=art-3' : '';
    return 'design/hero/' + id + '.webp' + version;
  }
  const images = group.map(item => {
    const img = new Image();
    img.alt = '';
    img.src = item.image ?? localImage(item);
    if (windows) {
      const arch = element('div', 'sr-portrait');
      arch.append(img);
      art.append(arch);
    } else frame.append(img);
    return img;
  });
  await Promise.all(images.map(async (img,i) => {
    const item=group[i]!;
    const local=motifs.some(m=>m.id===item.id) ? localImage(item) : undefined;
    const candidates=new Set([img.src,local,item.source]);
    for (const alternative of candidates) {
      if (!alternative) continue;
      if (alternative!==img.src) img.src=alternative;
      try { await img.decode(); return; } catch { /* try another rendition */ }
    }
    img.hidden=true;
  }));
  let position = -1;
  function show(index: number, language: Language) {
    const motif = group[index]!;
    panel.dataset.motif=motif.id;
    panel.dataset.category=category;
    for (const marker of markers) {
      marker.classList.toggle('sr-active', marker.dataset.set === motif.mysterySet);
    }
    const [opening, word] = heroTitle(motif, language);
    // Replace the whole text layer so WebKit repaints even the margins of
    // a longer previous title. Only fade in when entering a new group.
    const copy = element('div', position < 0 ? 'sr-copy sr-enter' : 'sr-copy');
    const label = element('div', 'sr-over');
    label.textContent = 'Smart Rosary';
    if (category === 'mysteries' && motif.names?.[language]) {
      const subject = element('span', 'sr-visually-hidden');
      subject.textContent = ' · ' + motif.names[language];
      label.append(subject);
    }
    const caption = mysteryCaption(motif, language) || heroPlace(motif, language);
    if (caption) {
      const place = element('span', 'sr-place');
      place.textContent = caption;
      label.append(place);
    }
    const title = document.createElement('h2');
    const emphasis = document.createElement('em');
    const prayer = document.createElement('p');
    emphasis.textContent = word.endsWith('.') ? word : word + '.';
    title.replaceChildren(opening + ' ', emphasis);
    title.classList.toggle('sr-long', word.length >= 13);
    title.classList.toggle('sr-longest', word.length >= 18);
    title.classList.toggle('sr-extra-long', word.length > 21);
    prayer.textContent = motif.text[language][1];
    copy.append(label, title, prayer);
    if (position < 0) panel.prepend(copy);
    else panel.firstElementChild!.replaceWith(copy);
    if (position === index) return;
    images.forEach((img, i) => {
      if (windows) {
        const offset = (i - index + group.length) % group.length;
        img.parentElement!.dataset.slot = offset && offset === group.length - 1 ? 'left' : ['center','right','back'][offset]!;
      } else if (round) {
        // Keep the incoming picture above the outgoing one. The two
        // overlap by one feather width, without scaling either painting.
        const offset = i - index;
        img.style.transform = offset ? 'translateX(calc(' + offset * 100 + '% - ' + offset + ' * var(--seam)))' : 'translateX(0%)';
        img.style.zIndex = i === index ? '2' : i === position ? '1' : '0';
        img.classList.toggle('sr-from-right', i === index && position >= 0 && index > position);
        img.classList.toggle('sr-from-left', i === index && position >= 0 && index < position);
      } else {
        img.style.transform = 'translateX(' + (i - index) * 100 + '%)';
      }
    });
    position = index;
  }
  return {panel, group, show, available:(i:number)=>!images[i]!.hidden, translate: (lang: Language) => show(position, lang)};
}

export const controlLabels = {
  de: ['Diashow','Vorheriges Motiv','Diashow anhalten','Diashow abspielen','Nächstes Motiv'],
  pl: ['Pokaz slajdów','Poprzedni obraz','Wstrzymaj pokaz','Odtwórz pokaz','Następny obraz'],
  en: ['Slideshow','Previous image','Pause slideshow','Play slideshow','Next image'],
  fr: ['Diaporama','Image précédente','Mettre en pause','Lire le diaporama','Image suivante'],
  es: ['Presentación','Imagen anterior','Pausar la presentación','Reproducir la presentación','Imagen siguiente'],
  pt: ['Apresentação','Imagem anterior','Pausar a apresentação','Reproduzir a apresentação','Próxima imagem']
} as const satisfies Record<Language, readonly string[]>;

export function stepIndex(index: number, direction: -1 | 1, total: number) {
  if (index < 0) return direction === 1 ? 0 : total - 1;
  return (index + direction + total) % total;
}

export function initHero() {
  const hero = document.querySelector<HTMLElement>('.sr-hero');
  const original = hero?.querySelector<HTMLElement>('.sr-inside');
  const ring = original?.querySelector<SVGElement>('.halo');
  const controls = hero?.querySelector<HTMLElement>('.sr-hero-controls');
  if (!hero || !original || !ring || !controls) return;
  const prev = controls.querySelector<HTMLButtonElement>('[data-hero="prev"]')!;
  const toggle = controls.querySelector<HTMLButtonElement>('[data-hero="toggle"]')!;
  const next = controls.querySelector<HTMLButtonElement>('[data-hero="next"]')!;
  const status = controls.querySelector<HTMLElement>('[role="status"]')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  let language: Language = 'en';
  // Keep the shuffle stable while the page is open so Back always retraces Forward.
  let order = withWelcome(itinerary());
  let pendingOrder:typeof order|undefined;
  let index = 0;
  let requested = 0;
  let current: Awaited<ReturnType<typeof prepare>> | undefined;
  let preload: {group: Motif[], ready: Promise<typeof current>} | undefined;
  let timer: number | undefined;
  let inView = true;
  let generation = 0;
  let fadingText: Animation | undefined;

  const labelControls = () => {
    const [group, back, pause, play, forward] = controlLabels[language];
    controls.setAttribute('aria-label', group);
    controls.toggleAttribute('data-paused', paused);
    for (const [button, text] of [[prev, back], [toggle, paused ? play : pause], [next, forward]] as const) {
      button.title = text;
      button.setAttribute('aria-label', text);
    }
  };
  translated(lang => {
    language = lang === 'la' || lang === 'it' ? 'en' : lang;
    current?.translate(language);
    labelControls();
  });

  const load = (visit: Visit) => {
    if (current?.group === visit.group) return current;
    if (preload?.group !== visit.group) {
      preload = {group:visit.group, ready:prepare(visit, ring).catch(() => undefined)};
    }
    return preload.ready;
  };

  const schedule = () => {
    clearTimeout(timer);
    if (paused || document.hidden || !inView) return;
    const upcoming = order[stepIndex(requested, 1, order.length)];
    if (upcoming) void load(upcoming);
    timer = window.setTimeout(() => move(1, false), current ? prayerMs : introMs);
  };

  const move = async (direction: -1 | 1, manual: boolean):Promise<void> => {
    clearTimeout(timer);
    if(!current && index===requested && pendingOrder) {
      requested=index=0;
      order=pendingOrder;
      pendingOrder=undefined;
      preload=undefined;
    }
    const token = ++generation;
    requested = stepIndex(requested, direction, order.length);
    const visit = order[requested];
    const slide = visit ? await load(visit) : undefined;
    if (token !== generation) return;
    if (!manual && (paused || document.hidden || !inView)) {
      requested = index;
      return;
    }
    // Skip a failed file, not its neighbours. Each run ends at the welcome.
    if (visit && (!slide || !slide.available(visit.position))) return move(direction,manual);
    if (!visit || slide) {
      // Rapid navigation must not leave several old captions fading together.
      fadingText?.cancel();
      fadingText = undefined;
      index = requested;
      if (visit && slide) {
        slide.show(visit.position, language);
      }
      if (slide !== current) {
        const outgoing = current?.panel;
        const leaving = outgoing ?? original;
        const caption = leaving.querySelector<HTMLElement>('.sr-copy')!;
        const opacity = getComputedStyle(caption).opacity;
        leaving.classList.add('sr-away');
        if (!reduced.matches && opacity !== '0') {
          fadingText = caption.animate([
            {opacity, visibility:'visible'}, {opacity:0, visibility:'hidden'}
          ], {duration:450, easing:'ease'});
        }
        outgoing?.setAttribute('aria-hidden', 'true');
        if (slide) {
          // A mounted panel may still be fading out when Back is pressed.
          // Never reuse it as a preload, since its removal is already scheduled.
          preload = undefined;
          hero.append(slide.panel);
        } else {
          original.classList.remove('sr-away');
          original.classList.add('sr-return');
        }
        current = slide;
        if (outgoing) window.setTimeout(() => outgoing.remove(), 1000);
      }
      if (manual) status.textContent = (slide?.panel ?? original).querySelector<HTMLElement>('.sr-copy')!.innerText;
    }
    schedule();
  };

  const setPaused = (value: boolean) => {
    paused = value;
    labelControls();
    schedule();
  };
  prev.addEventListener('click', () => move(-1, true));
  next.addEventListener('click', () => move(1, true));
  toggle.addEventListener('click', () => setPaused(!paused));
  controls.hidden = false;
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => setPaused(reduced.matches));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (!entry || entry.isIntersecting === inView) return;
      inView = entry.isIntersecting;
      schedule();
    }).observe(hero);
  }
  // The gallery and header share one request. Keep the welcome visible while
  // loading and never change the order halfway through a group of portraits.
  void getCatalog().then(entries=>{
    const catalog=catalogMotifs(entries);
    if(!catalog.length)return;
    const fresh=withWelcome(itinerary('',catalog));
    if(generation===0){
      order=fresh;
      preload=undefined;
    }else pendingOrder=fresh;
    hero.dataset.catalogSize=String(catalog.length);
  }).catch(()=>{ /* The local prayers remain usable offline. */ });
  schedule();
}
