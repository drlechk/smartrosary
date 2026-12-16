import { names as catalogNames } from './gallery-names';
const copy: Record<string, readonly [string,string,string,string,string,string,string]> = {
  de: ['Ein Bild für dein Gebet','Auf dem Weg nach Lourdes oder Fátima? Wähle den Wallfahrtsort als Hintergrund. Wenn du einen Heiligen um Fürsprache bittest, kann dich sein Bild beim Beten begleiten.','Malerisch','Grafisch','Johannes Paul II.','Im Dashboard auswählen','Verbinde deinen Rosenkranz und öffne die Bildergalerie. Dort ist dein Motiv schon ausgewählt.'],
  pl: ['Obraz do Twojej modlitwy','Pielgrzymujesz do Lourdes lub Fatimy? Ustaw sanktuarium jako tło. Gdy prosisz świętego o wstawiennictwo, jego wizerunek może Ci towarzyszyć w modlitwie.','Malarskie','Graficzne','Jan Paweł II','Wybierz w panelu','Połącz różaniec i otwórz galerię tapet. Twój obraz będzie już zaznaczony.'],
  en: ['A picture for your prayer','On pilgrimage to Lourdes or Fátima? Choose the shrine as your wallpaper. When you ask a saint to intercede for you, their image can accompany your prayer.','Painted','Graphic','John Paul II','Choose in the dashboard','Connect your rosary and open the wallpaper gallery. Your picture will already be selected.'],
  fr: ['Une image pour votre prière','En pèlerinage à Lourdes ou à Fátima ? Choisissez le sanctuaire comme fond d’écran. Si vous demandez à un saint d’intercéder pour vous, son image peut accompagner votre prière.','Peinture','Graphique','Jean-Paul II','Choisir dans le tableau de bord','Connectez votre chapelet et ouvrez la galerie de fonds. Votre image sera déjà sélectionnée.'],
  es: ['Una imagen para tu oración','¿Peregrinas a Lourdes o Fátima? Elige el santuario como fondo. Si pides la intercesión de un santo, su imagen puede acompañarte al rezar.','Pictórico','Gráfico','Juan Pablo II','Elegir en el panel','Conecta tu rosario y abre la galería de fondos. Tu imagen ya estará seleccionada.'],
  pt: ['Uma imagem para a tua oração','Vais em peregrinação a Lourdes ou Fátima? Escolhe o santuário como fundo. Se pedires a intercessão de um santo, a sua imagem pode acompanhar a tua oração.','Pintura','Gráfico','João Paulo II','Escolher no painel','Liga o teu rosário e abre a galeria de fundos. A tua imagem já estará selecionada.']
};

export function wallpaperPreview(lang:string) {
  const section = document.getElementById('wallpapers');
  if (!section) return;
  const [title, body, painted, graphic, pope, action, help] = copy[lang] ?? copy.en!;
  section.querySelector('h2')!.textContent=title;
  section.querySelector('p')!.textContent=body;
  section.querySelector('small')!.textContent=help;
  const preview=section.querySelector('figure img') as HTMLImageElement;
  const link=section.querySelector('a')!;
  const items=section.querySelectorAll<HTMLButtonElement>('[data-motif]');
  const styles=section.querySelectorAll<HTMLButtonElement>('[data-style]');
  const names:Record<string,string>={lourdes:'Lourdes',fatima:'Fátima',czestochowa:'Częstochowa',acutis:catalogNames[lang]?.acutis ?? 'St. Carlo Acutis',jp2:catalogNames[lang]?.jp2 ?? 'St. '+pope,faustina:catalogNames[lang]?.faustina ?? 'St. Faustina Kowalska'};
  function render() {
    const current=section!.dataset.selected || 'lourdes';
    const mode=section!.dataset.variant || 'painted';
    const suffix=mode==='graphic'?'-graphic':'';
    const asset=(id:string)=>'design/wallpapers/'+id+suffix+'.webp';
    for (const button of styles) {
      button.setAttribute('aria-pressed',String(button.dataset.style===mode));
      button.textContent=button.dataset.style==='graphic'?graphic:painted;
    }
    for (const button of items) {
      const id=button.dataset.motif!;
      button.setAttribute('aria-pressed',String(id===current));
      button.querySelector('img')!.src=asset(id);
      button.querySelector('span')!.textContent=names[id]!;
    }
    preview.src=asset(current);
    preview.alt=names[current]!;
    section!.querySelector('figcaption')!.textContent=names[current]!+' · '+(suffix?graphic:painted);
    link.textContent=action;
    const url=new URL(link.href);
    url.searchParams.set('lang',lang);
    url.searchParams.set('wallpaper',current+suffix);
    link.href=url.href;
  }
  for(const button of items) button.onclick=()=>{section.dataset.selected=button.dataset.motif;render()};
  for(const button of styles) button.onclick=()=>{section.dataset.variant=button.dataset.style;render()};
  render();
}
