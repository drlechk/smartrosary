const controls: Record<string, [string,string]> = {
  de: ['Bildwechsel pausieren','Bildwechsel fortsetzen'],
  en: ['Pause wallpaper rotation','Resume wallpaper rotation'],
  pl: ['Wstrzymaj zmianę tapet','Wznów zmianę tapet'],
  fr: ['Suspendre le défilement','Reprendre le défilement'],
  es: ['Pausar la rotación de fondos','Reanudar la rotación de fondos'],
  pt: ['Pausar a rotação de fundos','Retomar a rotação de fundos']
};

export function rotateWallpapers(section: HTMLElement, lang: string,
  prepare: () => Promise<string[]>, reveal: (index:number, id:string) => void) {
  const grid = section.querySelector<HTMLElement>('.sr-motifs')!;
  const cards = [...grid.querySelectorAll<HTMLButtonElement>('[data-motif]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const options = {signal:events.signal};
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'sr-rotation';
  section.querySelector('.sr-variants')!.append(toggle);
  const labels = controls[lang] ?? controls.en!;
  let timer: number | undefined;
  let generation = 0;
  let visible = false;
  let hovering = false;
  const animations = new Set<Animation>();

  function cancel() {
    generation++;
    clearTimeout(timer);
    animations.forEach(a => a.cancel());
    animations.clear();
  }

  function schedule() {
    cancel();
    const paused = section.dataset.paused === 'true';
    toggle.hidden = reduced.matches;
    toggle.dataset.paused = String(paused);
    toggle.title = labels[paused ? 1 : 0];
    toggle.setAttribute('aria-label', toggle.title);
    if (paused || reduced.matches || !visible || document.hidden || hovering || grid.matches(':focus-within')) return;
    const token = generation;
    timer = window.setTimeout(async () => {
      if (document.querySelector('dialog[open]')) return schedule();
      // Keep the old set intact if one of the new images cannot be decoded.
      const next = await prepare().catch(() => []);
      if (token !== generation) return;
      if (next.length !== cards.length || document.querySelector('dialog[open]')) return schedule();
      await Promise.all(cards.map(async (card,i) => {
        // Swap at the edge so the new face is never mirrored.
        const turn = async (from:number,to:number,delay:number,easing:string) => {
          const transform = (angle:number) => 'perspective(650px) rotateY('+angle+'deg)';
          const animation = card.animate([{transform:transform(from)},{transform:transform(to)}],
            {duration:340,delay,easing});
          animations.add(animation);
          await animation.finished.catch(() => {});
          animations.delete(animation);
        };
        await turn(0,90,i*75,'ease-in');
        if (token !== generation) return;
        reveal(i,next[i]!);
        await turn(-90,0,0,'ease-out');
      }));
      if (token === generation) schedule();
    }, 12000);
  }

  toggle.onclick = () => {
    const resume = section.dataset.paused === 'true';
    section.dataset.paused = String(!resume);
    if (resume) delete section.dataset.selected;
    schedule();
  };
  grid.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse') {hovering = true; schedule()}
  },options);
  grid.addEventListener('pointerleave', () => {hovering = false; schedule()},options);
  grid.addEventListener('focusin', cancel, options);
  grid.addEventListener('focusout', () => queueMicrotask(() => {if (!events.signal.aborted) schedule()}), options);
  document.addEventListener('visibilitychange', schedule, options);
  reduced.addEventListener('change', schedule, options);
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry || events.signal.aborted) return;
    visible = entry.intersectionRatio >= 0.35;
    schedule();
  },{threshold:0.35});
  observer.observe(grid);
  schedule();
  return {
    schedule,
    dispose() {events.abort(); observer.disconnect(); cancel(); toggle.remove()}
  };
}
