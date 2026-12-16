import { headings, journeys, type Language } from './hero-prayers';
import { translated } from './theme';

const duration = 8000;
const slides = journeys.flat();

// Keep the current saint in the tall central window. The other two stay in the same group.
export function portraits(index: number) {
  const motif = slides[index]!;
  if (motif.place) return [motif];
  const group = journeys[Math.floor(index / 6)]!;
  const offset = index % 6 - 3;
  return [2, 0, 1].map(delta => group[3 + (offset + delta) % 3]!);
}

function element(tag: string, className: string) {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

async function makeSlide(index: number, ring: SVGElement) {
  const motif = slides[index]!;
  const panel = element('div', 'sr-inside sr-slide');
  const copy = element('div', 'sr-copy');
  const label = element('div', 'sr-over');
  label.textContent = 'Smart Rosary';
  if (motif.place) {
    const place = element('span', 'sr-place');
    place.textContent = motif.place;
    label.append(place);
  }
  const title = document.createElement('h2');
  const emphasis = document.createElement('em');
  const prayer = document.createElement('p');
  copy.append(label, title, prayer);
  const art = element('div', motif.place ? 'sr-product sr-shrine' : 'sr-windows');
  art.setAttribute('aria-hidden', 'true');
  if (motif.place) art.append(ring.cloneNode(true));
  panel.append(copy, art);
  const images = portraits(index).map(({id, zoom}) => {
    const frame = element('div', 'sr-portrait');
    const img = new Image();
    img.alt = '';
    img.src = 'design/hero/' + id + '.webp';
    img.style.width = zoom + '%';
    frame.append(img);
    art.append(frame);
    return img.decode();
  });
  await Promise.all(images);
  return {
    panel,
    translate(lang: Language) {
      const [word, line] = motif.text[lang];
      emphasis.textContent = word + '.';
      title.replaceChildren(headings[lang][motif.place ? 0 : 1] + ' ', emphasis);
      title.classList.toggle('sr-long', word.length >= 13);
      prayer.textContent = line;
    }
  };
}

export function initHero() {
  const hero = document.querySelector<HTMLElement>('.sr-hero');
  const original = hero?.querySelector<HTMLElement>('.sr-inside');
  const ring = original?.querySelector<SVGElement>('.halo');
  if (!hero || !original || !ring) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let language: Language = 'en';
  let current: Awaited<ReturnType<typeof makeSlide>> | undefined;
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
    const ready = makeSlide(next, ring).catch(() => undefined);
    timer = window.setTimeout(async () => {
      const slide = await ready;
      if (token !== generation) return;
      next = (next + 1) % slides.length;
      // A missing file must never leave the banner blank.
      if (slide) {
        const previous = current?.panel;
        (previous ?? original).classList.add('sr-away');
        previous?.setAttribute('aria-hidden', 'true');
        slide.translate(language);
        hero.append(slide.panel);
        current = slide;
        if (previous) window.setTimeout(() => previous.remove(), 1000);
      }
      schedule();
    }, duration);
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
