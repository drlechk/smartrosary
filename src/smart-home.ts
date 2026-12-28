import { locale } from './theme';

export const automationCopy = {
  "de": [
    "Zum Gerät",
    "Im Alltag",
    "Apps & Dashboard",
    "Smart Home",
    "Einrichten",
    "Automationen für zu Hause",
    "Licht zum Gebet",
    "Erkennt Home Assistant das dritte lichtreiche Gesätz, stellt es die Abendlampe auf 35 %.",
    "Erinnerung um 20 Uhr",
    "Fehlt heute der Abruf oder ein passender Eintrag zum Tagesanliegen, erscheint eine Erinnerung. Auf Wunsch spricht sie dein Echo.",
    "Akku unter 20 %",
    "Unterschreitet der Akku die Grenze, erinnert dich Home Assistant ans Aufladen.",
    "Vorlage ansehen"
  ],
  "en": [
    "The device",
    "Daily life",
    "Apps & dashboard",
    "Smart home",
    "Setup",
    "Home automations",
    "Prayer light",
    "When Home Assistant detects the third luminous mystery, it sets the evening lamp to 35%.",
    "8 pm reminder",
    "If today’s sync or a matching entry for the daily intention is missing, a reminder appears. You can also have Echo announce it.",
    "Battery below 20%",
    "Home Assistant reminds you to charge your rosary when the battery drops below the threshold.",
    "View blueprint"
  ],
  "fr": [
    "Appareil",
    "Au quotidien",
    "Applications",
    "Domotique",
    "Installation",
    "Automatisations à la maison",
    "Lumière de prière",
    "Quand Home Assistant détecte le troisième mystère lumineux, la lampe du soir passe à 35 %.",
    "Rappel à 20 h",
    "En l’absence de synchronisation ou de prière correspondant à l’intention du jour, un rappel apparaît. Echo peut aussi le lire.",
    "Batterie sous 20 %",
    "Home Assistant te rappelle de recharger ton chapelet dès que la batterie passe sous le seuil.",
    "Voir le modèle"
  ],
  "es": [
    "Dispositivo",
    "Día a día",
    "Aplicaciones",
    "Casa inteligente",
    "Configuración",
    "Automatizaciones en casa",
    "Luz para rezar",
    "Cuando Home Assistant detecta el tercer misterio luminoso, ajusta la lámpara al 35 %.",
    "Recordatorio a las 20:00",
    "Si faltan datos de hoy o un registro para la intención del día, se muestra un aviso. Echo también puede leerlo.",
    "Batería por debajo del 20 %",
    "Home Assistant te recuerda cargar el rosario al bajar del límite.",
    "Ver plantilla"
  ],
  "pl": [
    "Urządzenie",
    "Na co dzień",
    "Aplikacje",
    "Inteligentny dom",
    "Konfiguracja",
    "Automatyzacje w domu",
    "Światło do modlitwy",
    "Po wykryciu trzeciej tajemnicy światła Home Assistant ustawia jasność lampy na 35%.",
    "Przypomnienie o 20:00",
    "Jeśli brakuje dzisiejszego odczytu lub wpisu pasującego do intencji dnia, pojawi się przypomnienie. Może je też odczytać Echo.",
    "Bateria poniżej 20%",
    "Gdy poziom baterii spadnie poniżej progu, Home Assistant przypomni o ładowaniu.",
    "Zobacz schemat"
  ],
  "pt": [
    "Dispositivo",
    "Dia a dia",
    "Aplicações",
    "Casa inteligente",
    "Configurar",
    "Automações em casa",
    "Luz para rezar",
    "Quando o Home Assistant deteta o terceiro mistério luminoso, ajusta o candeeiro para 35%.",
    "Lembrete às 20:00",
    "Se faltar uma leitura de hoje ou um registo para a intenção do dia, surge um lembrete. O Echo também o pode ler.",
    "Bateria abaixo de 20%",
    "O Home Assistant lembra-te de carregar o terço quando a bateria passa abaixo do limite.",
    "Ver modelo"
  ]
} as const;

const copy = {
  de: ['Für Smart-Home-Fans','Mit Home Assistant kann jedes Familienmitglied den eigenen Gebetsverlauf auf einer Karte sehen. Die Wochenbalken zeigen in Farbe, welche Geheimnisse ihr gebetet habt. Verbindet eure Rosenkränze per Bluetooth und entscheidet gemeinsam, welche Karten ihr auf dem Familien-Dashboard zeigen möchtet.', 'Smart Rosary über HACS einrichten','Wanddisplay mit vier Gebetskarten und der Haussteuerung in Home Assistant'],
  en: ['For smart home enthusiasts','With Home Assistant, each family member can see their prayer history on a separate card. The weekly bars show the mysteries each person prayed in different colors. Pair each rosary via Bluetooth and choose together which cards to share on your family dashboard.','Set up Smart Rosary with HACS','Wall display with four prayer cards and home controls in Home Assistant'],
  pl: ['Dla miłośników inteligentnego domu','W Home Assistant każdy członek rodziny może zobaczyć historię swojej modlitwy na osobnej karcie. Kolorowe słupki na wykresie tygodniowym pokazują odmówione tajemnice. Połączcie różańce przez Bluetooth i wspólnie wybierzcie karty do rodzinnego panelu.','Skonfiguruj Smart Rosary przez HACS','Panel ścienny z czterema kartami modlitwy i sterowaniem domem w Home Assistant'],
  fr: ['Pour les passionnés de domotique','Avec Home Assistant, chacun peut consulter son historique de prière sur une carte. Les barres colorées de la semaine indiquent les mystères priés par chacun. Associez vos chapelets en Bluetooth et choisissez ensemble les cartes à afficher sur le tableau de bord familial.','Configurer Smart Rosary avec HACS','Écran mural avec quatre cartes de prière et les commandes de la maison dans Home Assistant'],
  es: ['Para los amantes de la domótica','Con Home Assistant, cada miembro de la familia puede ver su historial de oración en una tarjeta. Las barras de colores de la semana muestran los misterios que ha rezado cada uno. Vinculad los rosarios por Bluetooth y elegid juntos qué tarjetas compartir en el panel familiar.','Configurar Smart Rosary con HACS','Panel de pared con cuatro tarjetas de oración y controles de la casa en Home Assistant'],
  pt: ['Para quem gosta de domótica','Com o Home Assistant, cada familiar pode ver o seu histórico de oração num cartão. As barras coloridas da semana mostram os mistérios que cada pessoa rezou. Liguem os terços por Bluetooth e escolham em conjunto os cartões a mostrar no painel da família.','Configurar o Smart Rosary com HACS','Painel de parede com quatro cartões de oração e controlos da casa no Home Assistant']
} as const;

export function smartHome(){
  const section=document.querySelector<HTMLElement>('#smart-home');
  if(!section)return;
  const code=locale();
  const lang=code==='la'||code==='it'?'en':code;
  const labels=automationCopy[lang];
  document.querySelectorAll('.sr-chapters a').forEach((a,i)=>a.textContent=labels[i]!);
  const [title,body,label,alt]=copy[lang];
  section.querySelector('h2')!.textContent=title;
  section.querySelector('p')!.textContent=body;
  const guide=section.querySelector<HTMLAnchorElement>('.sr-home-guide')!;
  guide.href='https://drlechk.github.io/smartrosary-ha/'+lang+'.html';
  guide.querySelector('span')!.textContent=label;
  const screen=section.querySelector<HTMLImageElement>('.sr-panel-screen')!;
  const theme=document.documentElement.dataset.srTheme==='dark'?'dark':'light';
  screen.alt=alt;
  screen.src='design/home-assistant/'+lang+'-'+theme+'.webp';
  section.querySelector<HTMLAnchorElement>('.sr-panel')!.href=screen.getAttribute('src')!;
}
document.addEventListener('sr-theme',smartHome);
