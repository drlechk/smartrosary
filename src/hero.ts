import { headings, motifs, type Language, type Motif } from './hero-prayers';
import { translated } from './theme';

const introMs = 3000;
const prayerMs = 8000;
type Visit = { group: Motif[], position: number, graphic: boolean };

function shuffle<T>(values: T[]): T[] {
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j]!, values[i]!];
  }
  return values;
}

// Balance each set of visits so even the last saint has a full set of windows.
// The second circuit shows the complementary artwork for every subject.
export function itinerary(previous = '') {
  const saints = motifs.filter(entry => entry.category === 'saints');
  const count = Math.floor(saints.length / 3);
  const pools = shuffle([
    motifs.filter(entry => entry.category === 'mary'),
    saints,
    motifs.filter(entry => entry.category === 'jesus')
  ]);
  const sets = pools.map(pool => {
    shuffle(pool);
    if (pool[0]!.id === previous) pool.push(pool.shift()!);
    const size = pool.length / count;
    return Array.from({length:count}, (_, i) => ({
      group: pool.slice(Math.floor(i * size), Math.floor((i + 1) * size)),
      graphic: Math.random() < .5
    }));
  });
  const visits: Visit[] = [];
  for (let pass = 0; pass < 2; pass++) {
    if (pass) sets.forEach(shuffle);
    for (let i = 0; i < count; i++) {
      for (const set of sets) {
        const batch = set[i]!;
        const group = pass ? shuffle([...batch.group]) : batch.group;
        const graphic = pass ? !batch.graphic : batch.graphic;
        group.forEach((_, position) => visits.push({group, position, graphic}));
      }
    }
  }
  return visits;
}

function element(tag: string, className: string) {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

async function prepare(visit: Visit, ring: SVGElement) {
  const {group, graphic} = visit;
  const category = group[0]!.category;
  const windows = category === 'saints';
  const panel = element('div', 'sr-inside sr-slide');
  const copy = element('div', 'sr-copy');
  const label = element('div', 'sr-over');
  const place = element('span', 'sr-place');
  label.textContent = 'Smart Rosary';
  if (category === 'mary') label.append(place);
  const title = document.createElement('h2');
  const emphasis = document.createElement('em');
  const prayer = document.createElement('p');
  copy.append(label, title, prayer);
  const art = element('div', windows ? 'sr-windows' : category === 'mary' ? 'sr-product sr-shrine' : 'sr-christ');
  art.setAttribute('aria-hidden', 'true');
  if (category === 'mary') art.append(ring.cloneNode(true));
  panel.append(copy, art);
  const frame = element('div', 'sr-portrait');
  if (!windows) art.append(frame);
  const images = group.map(({id}) => {
    const img = new Image();
    img.alt = '';
    img.src = 'design/hero/' + id + (graphic ? '-graphic' : '') + '.webp';
    if (windows) {
      const arch = element('div', 'sr-portrait');
      arch.append(img);
      art.append(arch);
    } else frame.append(img);
    return img;
  });
  await Promise.all(images.map(img => img.decode()));
  let position = -1;
  function show(index: number, language: Language) {
    const motif = group[index]!;
    const [word, line] = motif.text[language];
    place.textContent = motif.place ?? '';
    emphasis.textContent = word + '.';
    title.replaceChildren(headings[language][category] + ' ', emphasis);
    title.classList.toggle('sr-long', word.length >= 13);
    title.classList.toggle('sr-longest', word.length >= 18);
    title.classList.toggle('sr-extra-long', word.length > 21);
    prayer.textContent = line;
    if (position === index) return;
    images.forEach((img, i) => {
      if (windows) {
        const offset = (i - index + group.length) % group.length;
        img.parentElement!.dataset.slot = offset === group.length - 1 ? 'left' : ['center','right','back'][offset]!;
      } else {
        img.style.transform = 'translateX(' + (i - index) * 100 + '%)';
      }
    });
    position = index;
  }
  return {panel, group, show, translate: (lang: Language) => show(position, lang)};
}

export function initHero() {
  const hero = document.querySelector<HTMLElement>('.sr-hero');
  const original = hero?.querySelector<HTMLElement>('.sr-inside');
  const ring = original?.querySelector<SVGElement>('.halo');
  if (!hero || !original || !ring) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let language: Language = 'en';
  let current: Awaited<ReturnType<typeof prepare>> | undefined;
  let previous = '';
  try { previous = sessionStorage.getItem('sr-first-motif') ?? ''; } catch { /* Optional. */ }
  let order = itinerary(previous);
  let next = 0;
  let timer: number | undefined;
  let inView = true;
  let generation = 0;

  translated(lang => {
    language = lang === 'la' || lang === 'it' ? 'en' : lang;
    current?.translate(language);
  });

  // Keep the original in normal flow to anchor the layout, even between fades.
  const schedule = () => {
    clearTimeout(timer);
    const token = ++generation;
    if (reduced.matches) {
      current?.panel.remove();
      current = undefined;
      original.classList.remove('sr-away');
      next = 0;
      return;
    }
    if (document.hidden || !inView) return;
    const visit = order[next]!;
    const ready = current?.group === visit.group ? current : prepare(visit, ring).catch(() => undefined);
    timer = window.setTimeout(async () => {
      const slide = await ready;
      if (token !== generation) return;
      if (slide) {
        slide.show(visit.position, language);
        if (slide !== current) {
          const previousPanel = current?.panel;
          (previousPanel ?? original).classList.add('sr-away');
          previousPanel?.setAttribute('aria-hidden', 'true');
          if (!current) {
            try { sessionStorage.setItem('sr-first-motif', visit.group[visit.position]!.id); } catch { /* Optional. */ }
          }
          hero.append(slide.panel);
          current = slide;
          if (previousPanel) window.setTimeout(() => previousPanel.remove(), 1000);
        }
      }
      next++;
      if (next === order.length) {
        order = itinerary(visit.group[visit.position]!.id);
        next = 0;
      }
      schedule();
    }, current ? prayerMs : introMs);
  };

  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (!entry || entry.isIntersecting === inView) return;
      inView = entry.isIntersecting;
      schedule();
    }).observe(hero);
  }
  schedule();
}
