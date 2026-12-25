import { parishName } from './parish';
import { showBiography, type Biography } from './biography';
import { wallpaperPreview } from './wallpapers';
import { translated } from './theme';
import { names } from './gallery-names';

const strings = {
  de: {
    category:'Kategorie', show:'Galerie öffnen',
    open:'Alle Hintergründe ansehen', title:'Hintergrundgalerie', search:'Name, Ort oder Motiv suchen', style:'Stil',
    categories:['Alle','Maria','Jesus','Geheimnisse','Heilige','Pfarrei'], styles:['Alle Stile','Malerisch','Grafisch'],
    close:'Schließen', next:'Nächstes Bild', previous:'Vorheriges Bild', format:'Bildformat', count:'Bilder',
    empty:'Keine passenden Bilder gefunden.', reset:'Filter zurücksetzen', loading:'Bilder werden geladen …',
    error:'Die Bilder konnten nicht geladen werden.', retry:'Erneut versuchen'
  },
  pl: {
    category:'Kategoria', show:'Otwórz galerię',
    open:'Zobacz wszystkie tapety', title:'Galeria tapet', search:'Szukaj imienia, miejsca lub motywu', style:'Styl',
    categories:['Wszystkie','Maryja','Jezus','Tajemnice','Święci','Parafia'], styles:['Wszystkie style','Malarskie','Graficzne'],
    close:'Zamknij', next:'Następny obraz', previous:'Poprzedni obraz', format:'Format obrazu', count:'Obrazy',
    empty:'Brak pasujących obrazów.', reset:'Wyczyść filtry', loading:'Ładowanie obrazów…',
    error:'Nie udało się wczytać obrazów.', retry:'Spróbuj ponownie'
  },
  en: {
    category:'Category', show:'Open gallery',
    open:'View all wallpapers', title:'Wallpaper gallery', search:'Search by name, place or subject', style:'Style',
    categories:['All','Mary','Jesus','Mysteries','Saints','Parish'], styles:['All styles','Painted','Graphic'],
    close:'Close', next:'Next image', previous:'Previous image', format:'Image format', count:'Images',
    empty:'No matching images.', reset:'Clear filters', loading:'Loading images…',
    error:'Could not load the images.', retry:'Try again'
  },
  fr: {
    category:'Catégorie', show:'Voir la galerie',
    open:'Voir tous les fonds d’écran', title:'Galerie de fonds d’écran', search:'Nom, lieu ou thème', style:'Style',
    categories:['Tous','Marie','Jésus','Mystères','Saints','Paroisse'], styles:['Tous les styles','Peinture','Graphique'],
    close:'Fermer', next:'Image suivante', previous:'Image précédente', format:'Format de l’image', count:'Images',
    empty:'Aucune image ne correspond.', reset:'Réinitialiser les filtres', loading:'Chargement des images…',
    error:'Impossible de charger les images.', retry:'Réessayer'
  },
  es: {
    category:'Categoría', show:'Abrir galería',
    open:'Ver todos los fondos de pantalla', title:'Galería de fondos', search:'Buscar por nombre, lugar o tema', style:'Estilo',
    categories:['Todos','María','Jesús','Misterios','Santos','Parroquia'], styles:['Todos los estilos','Pictórico','Gráfico'],
    close:'Cerrar', next:'Imagen siguiente', previous:'Imagen anterior', format:'Formato de imagen', count:'Imágenes',
    empty:'No se han encontrado imágenes.', reset:'Quitar filtros', loading:'Cargando imágenes…',
    error:'No se pudieron cargar las imágenes.', retry:'Reintentar'
  },
  pt: {
    category:'Categoria', show:'Abrir galeria',
    open:'Ver todos os fundos de ecrã', title:'Galeria de fundos', search:'Pesquisar nome, lugar ou tema', style:'Estilo',
    categories:['Todos','Maria','Jesus','Mistérios','Santos','Paróquia'], styles:['Todos os estilos','Pintura','Gráfico'],
    close:'Fechar', next:'Imagem seguinte', previous:'Imagem anterior', format:'Formato da imagem', count:'Imagens',
    empty:'Não foram encontradas imagens.', reset:'Limpar filtros', loading:'A carregar imagens…',
    error:'Não foi possível carregar as imagens.', retry:'Tentar novamente'
  }
};
type Language = keyof typeof strings;
const places:Record<string,string> = {
  fatima:'Fátima',guadalupe:'Guadalupe',czestochowa:'Częstochowa',medjugorje:'Međugorje',
  neviges:'Neviges',gietrzwald:'Gietrzwałd',lasalette:'La Salette',lourdes:'Lourdes'
};
const sizes=['368x448','466','448x368','240'] as const;
type Size=typeof sizes[number];
type HeroData = false | {
  image?:string, place?:string, country?:string, gender?:'m'|'f', blessed?:boolean,
  mysterySet?:string, reflections?:Record<string,unknown>,
  memorial?:boolean, text?:Record<string,unknown>
};
type Metadata=Biography & {hero?:HeroData,category?:string,name?:string,names?:Record<string,string>};
type Row=Metadata & {id:string,label:string,url:string};
export type Entry = Metadata & {id:string, label:string, sources:Partial<Record<Size,string>>};
export const repository='https://raw.githubusercontent.com/drlechk/smartrosary-wallpaper/main/';

export function collectImages(data:Partial<Record<Size,Row[]>>,base:string) {
  const entries=new Map<string,Entry>();
  for (const size of sizes) {
    for(const row of data[size] ?? []) {
      if (row.id==='zywyrozaniec' || !/^[\w-]+$/.test(row.id) || typeof row.label!=='string') continue;
      const address=new URL(row.url,base);
      if(!address.href.startsWith(base) || !address.pathname.endsWith('.png')) continue;
      const item:Entry=entries.get(row.id) ?? {id:row.id,label:row.label,infoUrl:row.infoUrl,infoGroup:row.infoGroup,category:row.category,name:row.name,names:row.names,sources:{}};
      item.category ??= row.category;
      if(row.hero!==undefined && (size==='466' || item.hero===undefined)) item.hero=row.hero;
      if(size==='466'){
        item.name=row.name??item.name;
        item.names=row.names??item.names;
      }
      item.sources[size]=address.href;
      entries.set(row.id,item);
    }
  }
  return [...entries.values()];
}

type Category = {id:string,names:Record<string,string>,include?:string[]};
let categories:Category[]=[];
export function categoryRows(data:{version?:number,categories?:Category[]} | null) {
  if(data?.version!==1 || !Array.isArray(data.categories))return [];
  const seen=new Set(['all']);
  return data.categories.filter(row=>{
    if(!/^[a-z][a-z0-9_-]*$/.test(row?.id||'') || seen.has(row.id) ||
        typeof row.names?.en!=='string' || (row.include && !Array.isArray(row.include))) return false;
    seen.add(row.id);
    return true;
  });
}
function groupLabels(lang:Language,groups=categories) {
  const local=strings[lang].categories;
  return groups.length?[local[0]!,...groups.map(g=>g.names[lang]||g.names.en!)]:local;
}

async function loadGallery(){
  try {
    const options={cache:'no-cache',referrerPolicy:'no-referrer'} as const;
    const [response,groups]=await Promise.all([
      fetch(repository+'manifest.json',{...options,signal:AbortSignal.timeout(9000)}),
      fetch(repository+'categories.json',{...options,signal:AbortSignal.timeout(4000)})
        .then(r=>r.ok?r.json():null).then(categoryRows).catch(()=>[])
    ]);
    if(!response.ok)return [];
    const entries=collectImages(await response.json(),repository);
    if(entries.length)categories=groups;
    return entries;
  } catch {return [];}
}

function fold(input:string) {
  return input.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ł','l').replaceAll('đ','d');
}

export function describe(entry:Entry,lang:Language,groups=categories) {
  const id=entry.id.replace(/-graphic$/,'');
  const style=id===entry.id?1:2;
  // The manifest owns the category. Only known legacy IDs may fall back to Saints.
  const legacy=entry.category==='mary'?1:entry.category==='jesus'?2:
      entry.category==='mysteries'?3:entry.category==='saints'?4:entry.category==='community'?5:
      id==='pmkdus'?5:places[id]?1:id==='jezus'?2:
      ['joyful','luminous','sorrowful','glorious'].includes(id)?3:names.en?.[id]?4:0;
  const key=entry.category??['','mary','jesus','mysteries','saints','community'][legacy];
  const memberships=groups.length?groups.flatMap((g,i)=>g.id===key||g.include?.includes(id)?[i+1]:[]):[legacy];
  const category=memberships[0]??0;
  const title=id==='pmkdus' ? parishName[lang] : places[id] ?? entry.names?.[lang] ?? entry.name ?? names[lang]?.[id] ?? entry.label.split(' · ')[0]!;
  const t=strings[lang];
  const labels=groupLabels(lang,groups);
  const categoryTitles=memberships.flatMap(i=>i && labels[i] ? [labels[i]!] : []);
  const keywords=fold([title,id,entry.label,...categoryTitles,t.styles[style],
    ...Object.values(entry.names??{}),...Object.values(names).map(list=>list[id])].join(' '));
  return {...entry,category,memberships,categoryTitles,style,title,keywords};
}
type Picture=ReturnType<typeof describe>;

function create<K extends keyof HTMLElementTagNameMap>(parent:HTMLElement,tag:K,cls='',text='') {
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  el.textContent=text;
  parent.append(el);
  return el;
}
function popup(cls:string,heading:string,closeLabel:string) {
  const dialog=create(document.body,'dialog','sr-gallery '+cls);
  const header=create(dialog,'div','sr-pop-head');
  const title=create(header,'h2','',heading);
  title.id=cls+'-title';
  dialog.setAttribute('aria-labelledby',title.id);
  const badge=document.querySelector('.sr-wallpapers .sr-ai');
  if (badge) header.append(badge.cloneNode(true));
  const close=create(header,'button','','×');
  close.setAttribute('aria-label',closeLabel);
  close.onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  return {dialog,title};
}

function showImage(img:HTMLImageElement,entry:Picture,size:Size) {
  img.alt=entry.title;
  img.src=entry.sources[size]!;
}

function view(pictures:Picture[],index:number,t:typeof strings[Language],lang:Language) {
  const {dialog,title}=popup('sr-view','',t.close);
  const stage=create(dialog,'div','sr-stage');
  const previous=create(stage,'button','','‹');
  const img=create(stage,'img');
  const next=create(stage,'button','','›');
  previous.setAttribute('aria-label',t.previous);
  next.setAttribute('aria-label',t.next);
  previous.disabled=next.disabled=pictures.length<2;
  const article=create(dialog,'a','sr-biography');
  const bottom=create(dialog,'div','sr-view-bottom');
  const caption=create(bottom,'span');
  caption.setAttribute('aria-live','polite');
  const format=create(bottom,'select');
  const position=create(bottom,'output');
  format.setAttribute('aria-label',t.format);
  let preferred:Size='368x448';
  function move(delta:number) {
    index=(index+delta+pictures.length)%pictures.length;
    const picture=pictures[index]!;
    const available=sizes.filter(s=>picture.sources[s]);
    const size=available.includes(preferred)?preferred:available[0]!;
    title.textContent=picture.title;
    caption.textContent=[...picture.categoryTitles,t.styles[picture.style]].join(' · ');
    position.textContent=(index+1)+' / '+pictures.length;
    format.replaceChildren(...available.map(s=>new Option(s.includes('x')?s.replace('x',' × '):'○ '+s,s)));
    format.value=size;
    format.disabled=available.length===1;
    showImage(img,picture,size);
    showBiography(img,article,picture,lang);
    img.classList.toggle('sr-round',size==='240'||size==='466');
  }
  format.onchange=()=>{preferred=format.value as Size;move(0)};
  previous.onclick=()=>move(-1);
  next.onclick=()=>move(1);
  dialog.onkeydown=event=>{
    if(event.target===format)return;
    if(event.key==='ArrowRight')move(1);
    if(event.key==='ArrowLeft')move(-1);
  };
  let start=0;
  img.ontouchstart=e=>{start=e.touches[0]!.clientX};
  img.ontouchend=e=>{
    const distance=e.changedTouches[0]!.clientX-start;
    if(Math.abs(distance)>50){if(e.cancelable)e.preventDefault();move(distance>0?-1:1);}
  };
  move(0);
  dialog.showModal();
}

let pending:Promise<Entry[]>|undefined;
export function getCatalog(){
  return pending ??= loadGallery().then(items=>{
    if(!items.length)pending=undefined;
    return items;
  });
}
function categoryPicker(parent:HTMLElement,lang:Language){
  const picker=create(parent,'select','sr-category-picker');
  picker.setAttribute('aria-label',strings[lang].category);
  return picker;
}

function browse(lang:Language,initial=0){
  const t=strings[lang];
  const {dialog}=popup('sr-browse',t.title,t.close);
  const tools=create(dialog,'div','sr-filters');
  const search=create(create(tools,'label','sr-wall-search'),'input');
  search.type='search';
  search.enterKeyHint='search';
  search.onkeydown=event=>{
    if(event.key==='Enter' && !event.isComposing) search.blur();
  };
  search.placeholder=t.search;
  search.setAttribute('aria-label',t.search);
  const picker=categoryPicker(tools,lang);
  picker.hidden=true;
  const styles=create(tools,'select');
  styles.setAttribute('aria-label',t.style);
  t.styles.forEach((s,i)=>styles.add(new Option(s,String(i))));
  const tabs=create(dialog,'div','sr-categories');
  let category=initial;
  picker.onchange=()=>{category=Number(picker.value);filter()};
  const buttons:{button:HTMLButtonElement,badge:HTMLElement,label:string}[]=[];
  function buildTabs(){
    buttons.length=0;
    tabs.replaceChildren();
    picker.replaceChildren();
    picker.hidden=false;
    groupLabels(lang).forEach((label,i)=>{
      picker.add(new Option(label,String(i)));
      const button=create(tabs,'button','',label);
      const badge=create(button,'b','sr-count');
      badge.setAttribute('aria-hidden','true');
      button.onclick=()=>{category=i;filter()};
      buttons.push({button,badge,label});
    });
    tabs.append(count);
  }
  const count=create(tabs,'span');
  count.setAttribute('role','status');
  const grid=create(dialog,'div','sr-wall-grid');
  const notice=create(dialog,'div','sr-notice');
  const message=create(notice,'p');
  message.setAttribute('role','status');
  const action=create(notice,'button');
  let items:Picture[]=[];
  function filter(){
    if(!items.length)return;
    picker.value=String(category);
    const words=fold(search.value.trim()).split(/\s+/);
    const style=Number(styles.value);
    const matches=items.filter(pic=>(!style||pic.style===style)&&words.every(word=>pic.keywords.includes(word)));
    buttons.forEach(({button,badge,label},i)=>{
      button.setAttribute('aria-pressed',String(i===category));
      const n=i?matches.filter(pic=>pic.memberships.includes(i)).length:matches.length;
      const qty='('+n+')';
      badge.textContent=qty;
      picker.options[i]!.textContent=label+' '+qty;
      button.setAttribute('aria-description',t.count+' · '+n);
    });
    const results=category?matches.filter(pic=>pic.memberships.includes(category)):matches;
    count.textContent=t.count+' · '+results.length;
    grid.hidden=!results.length;
    notice.hidden=!!results.length;
    message.textContent=t.empty;
    action.textContent=t.reset;
    action.onclick=()=>{category=0;search.value='';styles.value='0';filter();search.focus()};
    grid.replaceChildren();
    results.forEach((pic,i)=>{
      const card=create(grid,'button');
      const img=create(card,'img');
      img.loading='lazy';
      img.decoding='async';
      showImage(img,pic,pic.sources['240']?'240':sizes.find(s=>pic.sources[s])!);
      img.alt='';
      create(card,'strong','',pic.title);
      create(card,'span','',t.styles[pic.style]);
      card.onclick=()=>view(results,i,t,lang);
    });
    grid.scrollTop=0;
    // On short screens the dialog itself scrolls below the sticky search bar.
    if(dialog.scrollTop && results.length){
      const overlap=tools.getBoundingClientRect().bottom-grid.getBoundingClientRect().top;
      if(overlap>0) dialog.scrollTop-=overlap;
    }
  }
  async function load(){
    action.hidden=true;
    message.textContent=t.loading;
    const catalog=await getCatalog();
    if(!dialog.open)return;
    action.hidden=false;
    if(!catalog.length){
      message.textContent=t.error;
      action.textContent=t.retry;
      action.onclick=load;
      return;
    }
    buildTabs();
    const compare=new Intl.Collator(lang);
    items=catalog.map(entry=>describe(entry,lang)).sort((a,b)=>
      a.category-b.category || compare.compare(a.title,b.title) || a.style-b.style);
    filter();
  }
  search.oninput=filter;
  styles.onchange=filter;
  grid.hidden=true;
  filter();
  dialog.showModal();
  void load();
}

export function initGallery(){
  const open=document.querySelector<HTMLButtonElement>('#browse-wallpapers');
  if(!open)return;
  const summary=create(open.parentElement!,'div','sr-counts');
  open.before(summary);
  const total=create(open,'b','sr-count');
  let initialized = false;
  translated(locale=>{
    const lang=locale==='it'||locale==='la'?'en':locale;
    if (!initialized) wallpaperPreview(lang, [], groupLabels(lang, []));
    open.querySelector('span')!.textContent=strings[lang].open;
    open.onclick=()=>browse(lang);
    open.hidden=false;
    void getCatalog().then(entries=>{
      if(!entries.length)return;
      const pictures=entries.map(e=>describe(e,lang));
      initialized = true;
      wallpaperPreview(lang, pictures, groupLabels(lang, []));
      total.textContent='('+pictures.length+')';
      summary.replaceChildren();
      const picker=categoryPicker(summary,lang);
      const show=create(summary,'button','sr-open-category',strings[lang].show);
      show.type='button';
      show.setAttribute('aria-haspopup','dialog');
      show.onclick=()=>browse(lang,Number(picker.value));
      groupLabels(lang).forEach((label,i)=>{
        const n=i?pictures.filter(pic=>pic.memberships.includes(i)).length:pictures.length;
        if(!n)return;
        picker.add(new Option(label+' ('+n+')',String(i)));
        if(!i)return;
        const link=create(summary,'button','',label);
        link.type='button';
        link.setAttribute('aria-haspopup','dialog');
        create(link,'b','sr-count','('+n+')');
        link.onclick=()=>browse(lang,i);
      });
    });
  });
}
