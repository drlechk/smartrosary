import { initDisclosures } from './disclosure';
import { initSharing } from './share';
import { initHero } from './hero';
import { initGallery } from './gallery';
import { voiceSamples } from './voice-samples';
import { hardware } from './hardware';
import { companion } from './companion';
import './language-links';
import { mobileMenu } from './mobile-menu';
import { enableTheme, translated, type Locale } from './theme';

type Story = readonly [string, string, string, string, string, string, string, string, string, string, string, string, string];
const product: Partial<Record<Locale,Story>> = {
  de: [
    "Ein digitaler Rosenkranz für die Hand. Wähle ein Geheimnis und gehe mit jedem Tastendruck eine Perle weiter. Dein Smartphone kann in der Tasche bleiben.",
    "Beten im eigenen Rhythmus",
    "Den Faden behalten",
    "Auf dem Display siehst du die aktuelle Perle und das Geheimnis. Nach einer Pause kannst du beim letzten Stand weiterbeten.",
    "Das erste Gebet",
    "Für jemanden beten",
    "Hinterlege ein persönliches Anliegen oder lade einen gemeinsamen Gebetsplan. Mit einem Startdatum erscheint das passende Anliegen zur richtigen Zeit.",
    "Anliegen entdecken",
    "Eine Stimme, die begleitet",
    "Auf Modellen mit Tonausgabe kannst du mit einer Stimme beten. Beim Wechselgebet bleibt Zeit für deine Antwort.",
    "Stimmen anhören",
    "Einrichten und verwalten",
    "Zum Gerätehandbuch",
  ],
  en: [
    "A digital rosary that fits in your hand. Choose a mystery and press the button to move one bead at a time. Your phone can stay in your pocket.",
    "Pray at your own pace",
    "Keep your place",
    "The display shows your current bead and mystery. After a pause, you can pick up where you left off.",
    "Your first prayer",
    "Pray for someone",
    "Add a personal intention or load a shared prayer plan. A start date brings each intention to the screen at the right time.",
    "Explore intentions",
    "A voice to pray with",
    "On models with audio, choose a voice to accompany you. In call and response, the recording pauses for your reply.",
    "Listen to voices",
    "Set up and manage",
    "Open the device manual",
  ],
  pl: [
    "Cyfrowy różaniec, który mieści się w dłoni. Wybierz tajemnicę i przechodź do kolejnych paciorków jednym naciśnięciem przycisku. Telefon może zostać w kieszeni.",
    "Módl się we własnym rytmie",
    "Nie zgub miejsca",
    "Na ekranie widzisz aktualny paciorek i tajemnicę. Po przerwie możesz wrócić do miejsca, w którym kończysz modlitwę.",
    "Pierwsza modlitwa",
    "Módl się za kogoś",
    "Zapisz własną intencję lub wczytaj wspólny plan modlitwy. Dzięki dacie rozpoczęcia właściwa intencja pojawi się w odpowiednim czasie.",
    "Poznaj intencje",
    "Głos do wspólnej modlitwy",
    "W modelach z dźwiękiem wybierz głos, który będzie Ci towarzyszył. Modlitwa naprzemienna zostawia czas na Twoją odpowiedź.",
    "Posłuchaj głosów",
    "Konfiguracja i narzędzia",
    "Otwórz instrukcję urządzenia",
  ],
  fr: [
    "Un chapelet numérique au creux de la main. Choisissez un mystère et avancez d’un grain à chaque pression. Votre téléphone peut rester dans votre poche.",
    "Priez à votre rythme",
    "Gardez le fil",
    "L’écran indique le grain et le mystère en cours. Après une pause, reprenez là où vous vous êtes arrêté.",
    "Votre première prière",
    "Priez pour quelqu’un",
    "Ajoutez une intention personnelle ou chargez un programme de prière partagé. La date de début permet d’afficher chaque intention le jour voulu.",
    "Découvrir les intentions",
    "Une voix pour vous accompagner",
    "Sur les modèles avec son, choisissez une voix pour prier avec vous. Dans la prière alternée, une pause vous laisse le temps de répondre.",
    "Écouter les voix",
    "Configuration et outils",
    "Consulter le manuel",
  ],
  es: [
    "Un rosario digital en la palma de tu mano. Elige un misterio y avanza una cuenta con cada pulsación. El teléfono puede quedarse en el bolsillo.",
    "Reza a tu ritmo",
    "Retoma tu oración",
    "La pantalla muestra la cuenta y el misterio actuales. Después de una pausa, puedes continuar donde lo dejaste.",
    "Tu primera oración",
    "Reza por alguien",
    "Añade una intención personal o carga un plan de oración compartido. La fecha de inicio permite que cada intención aparezca el día previsto.",
    "Descubre las intenciones",
    "Una voz que te acompaña",
    "En los modelos con sonido, elige una voz para rezar contigo. La oración alternada deja tiempo para tu respuesta.",
    "Escucha las voces",
    "Configuración y herramientas",
    "Abrir el manual",
  ],
  pt: [
    "Um rosário digital na palma da mão. Escolha um mistério e avance uma conta de cada vez com o botão. O telemóvel pode ficar no bolso.",
    "Reze ao seu ritmo",
    "Retome a oração",
    "O ecrã mostra a conta e o mistério atuais. Depois de uma pausa, pode continuar onde ficou.",
    "A primeira oração",
    "Reze por alguém",
    "Adicione uma intenção pessoal ou carregue um plano de oração partilhado. Com uma data de início, cada intenção aparece no dia previsto.",
    "Descobrir intenções",
    "Uma voz que acompanha",
    "Nos modelos com som, escolha uma voz para rezar consigo. A oração alternada deixa tempo para a sua resposta.",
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
