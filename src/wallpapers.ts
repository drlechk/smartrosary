import { showBiography, type Biography } from './biography';
import { rotateWallpapers } from './wallpaper-rotation';
import { names as catalogNames } from './gallery-names';
const copy: Record<string, readonly [string,string,string,string,string,string,string]> = {
  de: ['Ein Bild für dein Gebet','Auf dem Weg nach Lourdes oder Fátima? Wähle den Wallfahrtsort als Hintergrund. Wenn du einen Heiligen um Fürsprache bittest, kann dich sein Bild beim Beten begleiten.','Malerisch','Grafisch','Johannes Paul II.','Im Dashboard auswählen','Verbinde deinen Rosenkranz und öffne die Bildergalerie. Dort ist dein Motiv schon ausgewählt.'],
  pl: ['Obraz do Twojej modlitwy','Pielgrzymujesz do Lourdes lub Fatimy? Ustaw sanktuarium jako tło. Gdy prosisz świętego o wstawiennictwo, jego wizerunek może Ci towarzyszyć w modlitwie.','Malarskie','Graficzne','Jan Paweł II','Wybierz w panelu','Połącz różaniec i otwórz galerię tapet. Twój obraz będzie już zaznaczony.'],
  en: ['A picture for your prayer','On pilgrimage to Lourdes or Fátima? Choose the shrine as your wallpaper. When you ask a saint to intercede for you, their image can accompany your prayer.','Painted','Graphic','John Paul II','Choose in the dashboard','Connect your rosary and open the wallpaper gallery. Your picture will already be selected.'],
  fr: ['Une image pour votre prière','En pèlerinage à Lourdes ou à Fátima ? Choisissez le sanctuaire comme fond d’écran. Si vous demandez à un saint d’intercéder pour vous, son image peut accompagner votre prière.','Peinture','Graphique','Jean-Paul II','Choisir dans le tableau de bord','Connectez votre chapelet et ouvrez la galerie de fonds. Votre image sera déjà sélectionnée.'],
  es: ['Una imagen para tu oración','¿Peregrinas a Lourdes o Fátima? Elige el santuario como fondo. Si pides la intercesión de un santo, su imagen puede acompañarte al rezar.','Pictórico','Gráfico','Juan Pablo II','Elegir en el panel','Conecta tu rosario y abre la galería de fondos. Tu imagen ya estará seleccionada.'],
  pt: ['Uma imagem para a tua oração','Vais em peregrinação a Lourdes ou Fátima? Escolhe o santuário como fundo. Se pedires a intercessão de um santo, a sua imagem pode acompanhar a tua oração.','Pintura','Gráfico','João Paulo II','Escolher no painel','Liga o teu rosário e abre a galeria de fundos. A tua imagem já estará selecionada.']
};

const requests: Record<string, readonly [string,string,string]> = {
  de: ['Fehlt dir eine Heilige oder ein Heiliger?', 'Schlag uns auf GitHub ein Motiv vor.', 'Wir versuchen, es in die Galerie aufzunehmen.'],
  en: ['Is a saint missing?', 'Suggest a wallpaper on GitHub.', 'We’ll do our best to add it to the gallery.'],
  pl: ['Brakuje Ci wizerunku świętej lub świętego?', 'Zaproponuj go na GitHubie.', 'Postaramy się dodać go do galerii.'],
  fr: ['Il manque une sainte ou un saint ?', 'Proposez une illustration sur GitHub.', 'Nous essaierons de l’ajouter à la galerie.'],
  es: ['¿Echas en falta a alguna santa o algún santo?', 'Propón una imagen en GitHub.', 'Intentaremos añadirla a la galería.'],
  pt: ['Falta alguma santa ou algum santo?', 'Sugere uma imagem no GitHub.', 'Vamos tentar incluí-la na galeria.'],
};
type Preview = Biography & {categoryTitles:string[], id:string, title:string, category:number, sources:{'368x448'?:string}};

export function sampleMotifs(pictures: Preview[], count: number) {
  // Select distinct subjects, independently of how many styles a subject has.
  const groups = new Map<number, string[]>();
  for (const {id, category, sources} of pictures) {
    if (!category || !sources['368x448'] || id.endsWith('-graphic')) continue;
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category)!.push(id);
  }
  function draw(pool: string[]) {
    return pool.splice(Math.floor(Math.random() * pool.length), 1)[0]!;
  }
  const chosen = Array.from(groups.values(), draw);
  const rest = [...groups.values()].flat();
  while (chosen.length < count && rest.length) chosen.push(draw(rest));
  return Array.from({length:Math.min(count, chosen.length)}, () => draw(chosen));
}

let selection: string[] | undefined;
let rotation: ReturnType<typeof rotateWallpapers> | undefined;
export function wallpaperPreview(lang:string, pictures: Preview[] = [], fallbackLabels:readonly string[] = []) {
  const section = document.getElementById('wallpapers');
  if (!section) return;
  rotation?.dispose();
  rotation = undefined;
  const [title, body, painted, graphic, pope, action, help] = copy[lang] ?? copy.en!;
  section.querySelector('h2')!.textContent=title;
  section.querySelector('p')!.textContent=body;
  section.querySelector('small')!.textContent=help;
  const request = requests[lang] ?? requests.en!;
  section.querySelectorAll('.sr-saint-request > *').forEach((el,i) => el.textContent=request[i]!);
  const preview=section.querySelector('figure img') as HTMLImageElement;
  const link=section.querySelector<HTMLAnchorElement>(':scope > div > a')!;
  const items=section.querySelectorAll<HTMLButtonElement>('[data-motif]');
  const styles=section.querySelectorAll<HTMLButtonElement>('[data-style]');
  const names:Record<string,string>={lourdes:'Lourdes',fatima:'Fátima',czestochowa:'Częstochowa',acutis:catalogNames[lang]?.acutis ?? 'St. Carlo Acutis',jp2:catalogNames[lang]?.jp2 ?? 'St. '+pope,faustina:catalogNames[lang]?.faustina ?? 'St. Faustina Kowalska'};
  const catalog = new Map(pictures.map(p => [p.id, p]));
  if (pictures.length && !selection) {
    const sample = sampleMotifs(pictures, items.length);
    // Keep an early user selection if the catalog took a while to arrive.
    if (sample.length === items.length && !section.dataset.selected) selection = sample;
  }
  if (selection) items.forEach((button, i) => button.dataset.motif = selection![i]!);
  function display(img:HTMLImageElement, id:string) {
    // The parish banner is shared by both views. Never link to a nonexistent variant.
    const suffix=section!.dataset.variant==='graphic'?'-graphic':'';
    const pic = catalog.get(id+suffix) ?? catalog.get(id);
    const key = pic?.id ?? id+suffix;
    const title = pic?.title ?? names[id]!;
    const src = pic?.sources['368x448'] ?? 'design/wallpapers/'+key+'.webp';
    if (img.getAttribute('src') !== src) {
      img.onerror = pic ? () => {
        img.onerror = null;
        img.src = src.startsWith('https://raw.githubusercontent.com/')
          ? 'https://drlechk.github.io/smartrosary-web-installer/wallpaper/gallery/368x448/'+key+'.png'
          : 'https://raw.githubusercontent.com/drlechk/smartrosary-wallpaper/main/img-368x448-png/'+(key.endsWith('-graphic')?'graphic/':'')+id+'.png';
      } : null;
      img.src = src;
    }
    const fallback = fallbackLabels[['fatima','czestochowa','lourdes'].includes(id) ? 1 : 4];
    return {title,key,pic,category:pic ? pic.categoryTitles.join(' · ') : fallback};
  }
  function render() {
    const current=section!.dataset.selected || items[0]!.dataset.motif!;
    const mode=section!.dataset.variant || 'painted';
    const suffix=mode==='graphic'?'-graphic':'';
    for (const button of styles) {
      button.setAttribute('aria-pressed',String(button.dataset.style===mode));
      button.textContent=button.dataset.style==='graphic'?graphic:painted;
    }
    for (const button of items) {
      const id=button.dataset.motif!;
      button.setAttribute('aria-pressed',String(id===current));
      button.querySelector('span')!.textContent=display(button.querySelector('img')!,id).title;
    }
    const selected = display(preview,current);
    preview.alt=selected.title;
    const hasStyles = !catalog.size || catalog.has(current+'-graphic');
    const caption = section!.querySelector('figcaption [aria-live]')!;
    caption.setAttribute('aria-live', section!.dataset.selected ? 'polite' : 'off');
    caption.textContent=selected.title+(hasStyles?' · '+(suffix?graphic:painted):'');
    if (selected.category) {
      const categories=document.createElement('span');
      categories.className='sr-motif-category';
      categories.textContent=selected.category;
      caption.append(categories);
    }
    const article = document.createElement('a');
    article.className='sr-biography';
    showBiography(preview,article,selected.pic,lang);
    if (!article.hidden) caption.append(article);
    link.textContent=action;
    const url=new URL(link.href);
    url.searchParams.set('lang',lang);
    url.searchParams.set('wallpaper',selected.key);
    link.href=url.href;
  }
  for (const button of items) button.onclick = () => {
    section.dataset.selected = button.dataset.motif;
    section.dataset.paused = 'true';
    rotation?.schedule();
    render();
  };
  for (const button of styles) button.onclick = () => {
    section.dataset.variant = button.dataset.style;
    rotation?.schedule();
    render();
  };
  render();
  if (!selection || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  rotation = rotateWallpapers(section, lang, async () => {
    const current = new Set(selection);
    const next = sampleMotifs(pictures.filter(p => !current.has(p.id)), items.length);
    await Promise.all(next.map(id => {
      const img = new Image();
      display(img, id);
      return img.decode();
    }));
    return next;
  }, (index,id) => {
    selection![index] = id;
    items[index]!.dataset.motif = id;
    render();
  });
}
