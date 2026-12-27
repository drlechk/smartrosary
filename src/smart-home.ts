import { locale } from './theme';

const copy = {
  de: ['Für Smart-Home-Fans','Mit Home Assistant kann jedes Familienmitglied den eigenen Gebetsverlauf auf einer Karte sehen. Verbindet eure Rosenkränze per Bluetooth und entscheidet gemeinsam, welche Karten ihr auf dem Familien-Dashboard zeigen möchtet.', 'Smart Rosary über HACS einrichten','Wanddisplay mit vier Gebetskarten und der Haussteuerung in Home Assistant'],
  en: ['For smart home enthusiasts','With Home Assistant, each family member can see their prayer history on a separate card. Pair each rosary via Bluetooth and choose together which cards to share on your family dashboard.','Set up Smart Rosary with HACS','Wall display with four prayer cards and home controls in Home Assistant'],
  pl: ['Dla miłośników inteligentnego domu','W Home Assistant każdy członek rodziny może zobaczyć historię swojej modlitwy na osobnej karcie. Połączcie różańce przez Bluetooth i wspólnie wybierzcie karty do rodzinnego panelu.','Skonfiguruj Smart Rosary przez HACS','Panel ścienny z czterema kartami modlitwy i sterowaniem domem w Home Assistant'],
  fr: ['Pour les passionnés de domotique','Avec Home Assistant, chacun peut consulter son historique de prière sur une carte. Associez vos chapelets en Bluetooth et choisissez ensemble les cartes à afficher sur le tableau de bord familial.','Configurer Smart Rosary avec HACS','Écran mural avec quatre cartes de prière et les commandes de la maison dans Home Assistant'],
  es: ['Para los amantes de la domótica','Con Home Assistant, cada miembro de la familia puede ver su historial de oración en una tarjeta. Vinculad los rosarios por Bluetooth y elegid juntos qué tarjetas compartir en el panel familiar.','Configurar Smart Rosary con HACS','Panel de pared con cuatro tarjetas de oración y controles de la casa en Home Assistant'],
  pt: ['Para quem gosta de domótica','Com o Home Assistant, cada familiar pode ver o seu histórico de oração num cartão. Liguem os terços por Bluetooth e escolham em conjunto os cartões a mostrar no painel da família.','Configurar o Smart Rosary com HACS','Painel de parede com quatro cartões de oração e controlos da casa no Home Assistant']
} as const;

export function smartHome(){
  const section=document.querySelector<HTMLElement>('#smart-home');
  if(!section)return;
  const code=locale();
  const lang=code==='la'||code==='it'?'en':code;
  const [title,body,label,alt]=copy[lang];
  section.querySelector('h2')!.textContent=title;
  section.querySelector('p')!.textContent=body;
  section.querySelector('a span')!.textContent=label;
  const screen=section.querySelector<HTMLImageElement>('.sr-panel-screen')!;
  const theme=document.documentElement.dataset.srTheme==='dark'?'dark':'light';
  screen.alt=alt;
  screen.src='design/home-assistant/'+lang+'-'+theme+'.webp';
  section.querySelector<HTMLAnchorElement>('.sr-panel')!.href=screen.getAttribute('src')!;
  document.querySelector<HTMLAnchorElement>('#desktop-page')!.href='https://drlechk.github.io/smartrosary-desktop-app/'+lang+'.html';
}
document.addEventListener('sr-theme',smartHome);
