import keywords from './keywords.json';
import { smartHome } from './smart-home';
import { initDisclosures } from './disclosure';
import { initSharing } from './share';
import { initHero } from './hero';
import { initGallery } from './gallery';
import { voiceSamples } from './voice-samples';
import { prayerGuides } from './prayer-guides';
import { hardware } from './hardware';
import { companion } from './companion';
import './language-links';
import { mobileMenu } from './mobile-menu';
import { enableTheme, translated, type Locale } from './theme';

// Localized pages switch their canonical URL without reloading. The shared
// entry points keep the full multilingual list generated at build time.
function updateKeywords(lang: Locale) {
  if (!document.documentElement.dataset.locale || lang === 'it' || lang === 'la') return;
  const meta = document.querySelector<HTMLMetaElement>('meta[name=keywords]');
  if (!meta || meta.content === keywords[lang]) return;
  meta.content = keywords[lang];
  const schema = document.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
  if (schema?.textContent) {
    const data = JSON.parse(schema.textContent);
    data.keywords = meta.content;
    schema.textContent = JSON.stringify(data);
  }
}

type Story = readonly [string, string, string, string, string, string, string, string, string, string, string, string, string];
const product: Partial<Record<Locale,Story>> = {
  de: [
    "Smart Rosary ist ein digitaler Rosenkranz für unterwegs. Wähle ein Geheimnis und gehe mit jedem Tastendruck eine Perle weiter. Dein Smartphone kann in der Tasche bleiben.",
    "Wie funktioniert ein elektronischer Rosenkranz?",
    "Den Faden behalten",
    "Ob freudenreiche, lichtreiche, schmerzhafte oder glorreiche Geheimnisse – das Display zeigt dir die aktuelle Perle. Nach einer Pause kannst du dort weiterbeten.",
    "So betest du den Rosenkranz",
    "Für jemanden beten",
    "Hinterlege ein persönliches Anliegen oder lade einen gemeinsamen Gebetsplan. Mit einem Startdatum erscheint das passende Anliegen zur richtigen Zeit.",
    "Anliegen entdecken",
    "Eine Stimme, die begleitet",
    "Auf Geräten mit Lautsprecher spricht eine Stimme das Vaterunser und das Ave Maria vor. Beim Wechselgebet bleibt Zeit für deine Antwort.",
    "Stimmen anhören",
    "Einrichten und verwalten",
    "Zum Gerätehandbuch",
  ],
  en: [
    "Smart Rosary is a digital rosary that fits in your hand. Choose a mystery and press the button to move one bead at a time. Your phone can stay in your pocket.",
    "How does an electronic rosary work?",
    "Keep your place",
    "Choose the Joyful, Luminous, Sorrowful or Glorious Mysteries. The display shows the current bead so you can pick up where you left off after a pause.",
    "How to pray the Rosary",
    "Pray for someone",
    "Add a personal intention or load a shared prayer plan. A start date brings each intention to the screen at the right time.",
    "Explore intentions",
    "A voice to pray with",
    "On models with a speaker, listen to the Our Father and Hail Mary. In call and response mode, the voice pauses for your reply.",
    "Listen to voices",
    "Set up and manage",
    "Open the device manual",
  ],
  pl: [
    "Smart Rosary to cyfrowy różaniec, który mieści się w dłoni. Wybierz tajemnicę i przechodź do kolejnych paciorków jednym naciśnięciem przycisku. Telefon może zostać w kieszeni.",
    "Jak działa różaniec elektroniczny?",
    "Nie zgub miejsca",
    "Wybierz tajemnice radosne, światła, bolesne lub chwalebne. Ekran wskazuje bieżący paciorek, więc po przerwie możesz wrócić do modlitwy w tym samym miejscu.",
    "Jak odmawiać różaniec",
    "Módl się za kogoś",
    "Zapisz własną intencję lub wczytaj wspólny plan modlitwy. Dzięki dacie rozpoczęcia właściwa intencja pojawi się w odpowiednim czasie.",
    "Poznaj intencje",
    "Głos do wspólnej modlitwy",
    "W modelach z głośnikiem lektor prowadzi modlitwy „Ojcze nasz” i „Zdrowaś Maryjo”. W trybie modlitwy naprzemiennej czeka na Twoją odpowiedź.",
    "Posłuchaj głosów",
    "Konfiguracja i narzędzia",
    "Otwórz instrukcję urządzenia",
  ],
  fr: [
    "Smart Rosary est un chapelet numérique qui tient dans la main. Choisissez un mystère et avancez d’un grain à chaque pression. Votre téléphone peut rester dans votre poche.",
    "Comment fonctionne un chapelet électronique ?",
    "Gardez le fil",
    "Choisissez les mystères joyeux, lumineux, douloureux ou glorieux. L’écran indique le grain en cours pour vous permettre de reprendre votre prière après une pause.",
    "Comment prier le chapelet",
    "Priez pour quelqu’un",
    "Ajoutez une intention personnelle ou chargez un programme de prière partagé. La date de début permet d’afficher chaque intention le jour voulu.",
    "Découvrir les intentions",
    "Une voix pour vous accompagner",
    "Sur les modèles avec haut-parleur, une voix vous guide pour le Notre Père et le Je vous salue Marie. En mode alterné, elle vous laisse le temps de répondre.",
    "Écouter les voix",
    "Configuration et outils",
    "Consulter le manuel",
  ],
  es: [
    "Smart Rosary es un rosario digital que cabe en la palma de tu mano. Elige un misterio y avanza una cuenta con cada pulsación. El móvil puede quedarse en el bolsillo.",
    "¿Cómo funciona un rosario electrónico?",
    "Retoma tu oración",
    "Elige los misterios gozosos, luminosos, dolorosos o gloriosos. La pantalla indica en qué cuenta estás para que puedas retomar la oración después de una pausa.",
    "Cómo rezar el rosario",
    "Reza por alguien",
    "Añade una intención personal o carga un plan de oración compartido. La fecha de inicio permite que cada intención aparezca el día previsto.",
    "Descubre las intenciones",
    "Una voz que te acompaña",
    "En los modelos con altavoz, una voz te guía al rezar el padrenuestro y el avemaría. En el modo de oración alternada, hace una pausa para que respondas.",
    "Escucha las voces",
    "Configuración y herramientas",
    "Abrir el manual",
  ],
  pt: [
    "O Smart Rosary é um rosário digital que cabe na palma da mão. Escolha um mistério e avance uma conta de cada vez com o botão. O telemóvel pode ficar no bolso.",
    "Como funciona um terço eletrónico?",
    "Retome a oração",
    "Escolha os mistérios gozosos, luminosos, dolorosos ou gloriosos. O ecrã mostra a conta atual para poder retomar a oração depois de uma pausa.",
    "Como rezar o terço",
    "Reze por alguém",
    "Adicione uma intenção pessoal ou carregue um plano de oração partilhado. Com uma data de início, cada intenção aparece no dia previsto.",
    "Descobrir intenções",
    "Uma voz que acompanha",
    "Nos modelos com altifalante, uma voz acompanha a oração do Pai-Nosso e da Ave-Maria. Na oração alternada, faz uma pausa para que possa responder.",
    "Ouvir as vozes",
    "Configuração e ferramentas",
    "Abrir o manual",
  ],
};

type Welcome = [headline: string, emphasis: string, description: string, open: string,
  installer: string, firmware: string, intentions: string, edit: string];
const welcome: Partial<Record<Locale, Welcome>> = {
  de: ['Ein Moment','für dein Gebet.','Smart Rosary begleitet dich beim Rosenkranzgebet – zu Hause und unterwegs.','Dashboard öffnen','Web-Installer','Firmware installieren und aktualisieren.','Gebetsanliegen','Anliegen schreiben und übertragen.'],
  en: ['A moment','for prayer.','Smart Rosary accompanies you as you pray the Rosary at home or on the go.','Open dashboard','Web installer','Install and update firmware.','Prayer intentions','Write and transfer your intentions.'],
  pl: ['Chwila','na modlitwę.','Smart Rosary towarzyszy Ci w modlitwie różańcowej w domu i w podróży.','Otwórz panel','Instalator','Zainstaluj lub zaktualizuj oprogramowanie.','Intencje modlitewne','Zapisz i prześlij swoje intencje.'],
  fr: ['Un moment','pour prier.','Smart Rosary vous accompagne dans la prière du rosaire, chez vous et en déplacement.','Tableau de bord','Installation web','Installer et mettre à jour le micrologiciel.','Intentions de prière','Rédiger et transférer vos intentions.'],
  es: ['Un momento','para rezar.','Smart Rosary te acompaña al rezar el rosario, en casa y fuera de ella.','Abrir el panel','Instalador web','Instala y actualiza el firmware.','Intenciones de oración','Escribe y transfiere tus intenciones.'],
  pt: ['Um momento','para rezar.','O Smart Rosary acompanha você na oração do rosário, em casa e em viagem.','Abrir painel','Instalador web','Instale e atualize o firmware.','Intenções de oração','Escreva e transfira as suas intenções.']
};

const historyLabels: Partial<Record<Locale, [string,string]>> = {
  en: ['History Editor','Review and edit your prayer history'],
  de: ['Verlaufseditor','Gebetsverlauf ansehen und bearbeiten'],
  pl: ['Edytor historii','Przeglądaj i edytuj historię modlitwy'],
  fr: ['Éditeur d’historique','Consulter et modifier votre historique de prière'],
  es: ['Editor del historial','Consulta y edita tu historial de oración'],
  pt: ['Editor de histórico','Consulte e edite o seu histórico de oração']
};

addEventListener('DOMContentLoaded', () => {
  initDisclosures();
  enableTheme(); companion();
  initSharing(); initGallery(); initHero();
  const nav = document.querySelector<HTMLElement>('.sr-nav');
  const tools = document.querySelector<HTMLElement>('.sr-tools');
  if (nav && tools) {
    mobileMenu(nav,tools);
    const small = matchMedia('(max-width:1120px)');
    const place = () => { if (small.matches) tools.after(nav); else tools.before(nav); };
    small.addEventListener('change',place);
    place();
  }
  const links = document.querySelectorAll<HTMLAnchorElement>('[data-destination]');
  for (const link of links) {
    const target = document.getElementById(link.dataset.destination ?? '');
    if (!(target instanceof HTMLAnchorElement)) continue;
    link.href = target.href;
    link.target = target.target;
    link.rel = target.rel;
  }
  const updateVoices = voiceSamples();
  translated(lang => {
    if (document.querySelector('.sr-hardware')) hardware(lang);
    updateKeywords(lang);
    smartHome();
    const list = document.querySelector('.sr-languages ul');
    if (list) {
      const entries = Array.from(list.querySelectorAll<HTMLLIElement>('li[lang]'));
      const order = [...new Set([lang, 'pl', 'en', 'de', 'es', 'fr', 'it', 'la', 'pt'])];
      entries.sort((a,b) => order.indexOf(a.lang) - order.indexOf(b.lang));
      list.append(...entries);
      updateVoices?.(lang,entries);
    }
    document.querySelectorAll<HTMLElement>('[data-history]').forEach(node => {
      node.textContent = (historyLabels[lang] ?? historyLabels.en!)[Number(node.dataset.history)] ?? '';
    });
    prayerGuides(lang);
    const story = product[lang] ?? product.en!;
    document.querySelectorAll<HTMLElement>('[data-product]').forEach(node => {
      node.textContent = story[Number(node.dataset.product)] ?? '';
      if (node instanceof HTMLAnchorElement) {
        const url = new URL(node.href);
        url.searchParams.set('lang',lang);
        if (node.dataset.product === '10') url.searchParams.set('ui',lang);
        node.href = url.href;
      }
    });
    const labels = welcome[lang] ?? welcome.en!;
    document.querySelectorAll<HTMLElement>('[data-welcome]').forEach(node => {
      node.textContent = labels[Number(node.dataset.welcome)] ?? '';
    });
    for (const link of links) {
      const target = document.getElementById(link.dataset.destination ?? '');
      if (target instanceof HTMLAnchorElement) link.href = target.href;
    }
  });
});

// Footer links are supplied only in the official build.
addEventListener('DOMContentLoaded', () => translated(lang => {
  const link=document.querySelector<HTMLAnchorElement>('[data-story-about]');
  if (!link) return;
  const home=document.querySelector<HTMLAnchorElement>('[data-story-home]');
  const names:Record<string,string>={"de": "Über uns", "en": "About us", "es": "Sobre nosotros", "fr": "À propos", "pl": "O nas", "pt": "Sobre nós"};
  link.textContent=names[lang] ?? names.en!;
  link.href='about-'+lang+'.html';
  if(home)home.href=lang+'.html';
}));

const guideCopy = {
  it: [
    "Guida rapida da stampare",
    "Quattro pagine A4 per Smart Rosary con schermo AMOLED da 1,8 pollici in verticale. Le immagini mostrano i gesti, la prima preghiera e come trovare intenzioni, cronologia e impostazioni.",
    "Apri PDF", "Lingua del PDF", "Scarica PDF"
  ],
  la: [
    "Brevis institutio imprimenda",
    "Quattuor paginae A4 pro Smart Rosary cum ecrano AMOLED 1,8″ erecto. Imagines gestus et initium orationis demonstrant. Disce ubi sint intentiones, historia et optiones.",
    "Aperi PDF", "Lingua documenti", "Depone PDF"
  ],
  "de": [
    "Schnellanleitung zum Ausdrucken",
    "Vier A4-Seiten für den Smart Rosary mit 1,8-Zoll-AMOLED im Hochformat. Die Bilder zeigen dir die Wischgesten, das erste Gebet und die Wege zu Anliegen, Verlauf und Einstellungen.",
    "PDF ansehen", "PDF-Sprache", "PDF herunterladen"
  ],
  "pl": [
    "Skrócona instrukcja do druku",
    "Cztery strony A4 dla Smart Rosary z pionowym ekranem AMOLED 1,8 cala. Ilustracje pokazują gesty, rozpoczęcie modlitwy oraz drogę do intencji, historii i ustawień.",
    "Otwórz PDF", "Język PDF", "Pobierz PDF"
  ],
  "en": [
    "Printable quick start guide",
    "Four A4 pages for Smart Rosary on the 1.8-inch AMOLED in portrait mode. Follow the screens to learn the gestures, begin a prayer and find intentions, history and settings.",
    "View PDF", "PDF language", "Download PDF"
  ],
  "fr": [
    "Guide de démarrage à imprimer",
    "Quatre pages A4 pour Smart Rosary sur écran AMOLED de 1,8 pouce en mode portrait. Les images montrent les gestes, la première prière et l’accès aux intentions, à l’historique et aux réglages.",
    "Voir le PDF", "Langue du PDF", "Télécharger le PDF"
  ],
  "es": [
    "Guía de inicio rápido para imprimir",
    "Cuatro páginas A4 para Smart Rosary con pantalla AMOLED de 1,8 pulgadas en vertical. Las imágenes muestran los gestos, la primera oración y cómo acceder a las intenciones, el historial y los ajustes.",
    "Ver PDF", "Idioma del PDF", "Descargar PDF"
  ],
  "pt": [
    "Guia de início rápido para imprimir",
    "Quatro páginas A4 para o Smart Rosary com ecrã AMOLED de 1,8 polegadas na vertical. As imagens mostram os gestos, a primeira oração e como aceder às intenções, ao histórico e às definições.",
    "Ver PDF", "Idioma do PDF", "Descarregar PDF"
  ]
} as const;
addEventListener('DOMContentLoaded', () => {
  const section = document.querySelector<HTMLElement>('#quick-guide');
  if (!section) return;
  const picker = section.querySelector<HTMLSelectElement>('#guide-language')!;
  const preview = section.querySelector<HTMLAnchorElement>('.sr-guide-cover')!;
  const download = section.querySelector<HTMLAnchorElement>('a[download]')!;

  function updateGuide() {
    const file = 'design/guides/smart-rosary-' + picker.value;
    download.hreflang = picker.value;
    download.href = preview.href = file + '.pdf';
    preview.querySelector('img')!.src = file + '.png';
  }

  picker.addEventListener('change', updateGuide);
  translated(lang => {
    const [title, description, view, label, action] = guideCopy[lang];
    section.querySelector('h2')!.textContent = title;
    section.querySelector('p')!.textContent = description;
    preview.querySelector('span')!.textContent = view;
    section.querySelector('label')!.textContent = label;
    download.querySelector('span')!.textContent = action;
    // The static page generator serializes the selected attribute.
    for (const option of picker.options) option.defaultSelected = option.value === lang;
    picker.value = lang;
    updateGuide();
  });
});
