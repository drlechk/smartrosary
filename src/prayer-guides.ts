import type { Locale } from './theme';

type Guide = {
  code: string;
  welcome: string;
  rosary: string;
  mercy: string;
  mercyPath: string;
  peace: string;
  steps: string;
  context: string;
};

const guides = {
  de: {
    code: 'ge', welcome: 'Du betest zum ersten Mal?',
    rosary: 'Rosenkranz', mercy: 'Barmherzigkeitsrosenkranz',
    mercyPath: 'de/gebete/barmherzigkeitsrosenkranz.html',
    peace: 'Friedensrosenkranz',
    steps: 'Beginne mit dem Apostolischen Glaubensbekenntnis. Bete dann siebenmal diese Folge aus drei Gebeten. Beginne jeweils mit einem Vaterunser, bete ein „Gegrüßet seist du, Maria“ und danach ein „Ehre sei dem Vater“. Schließe mit der Bitte „Königin des Friedens, bitte für uns.“',
    context: 'Hintergrund zu Medjugorje beim Vatikan',
  },
  en: {
    code: 'en', welcome: 'Praying for the first time?',
    rosary: 'Rosary', mercy: 'Divine Mercy Chaplet',
    mercyPath: 'en/prayers/divine-mercy-chaplet.html',
    peace: 'Chaplet of Peace',
    steps: 'Begin with the Apostles’ Creed. Pray one Our Father, one Hail Mary and one Glory Be, in that order. Pray this set seven times in all. Finish with “Queen of Peace, pray for us.”',
    context: 'Vatican background on Medjugorje',
  },
  es: {
    code: 'sp', welcome: '¿Es la primera vez que rezas?',
    rosary: 'Rosario', mercy: 'Coronilla de la Divina Misericordia',
    mercyPath: 'es/oraciones/coronilla-de-la-divina-misericordia.html',
    peace: 'Coronilla de la paz',
    steps: 'Comienza con el Credo de los Apóstoles. Reza un padrenuestro, un avemaría y un gloria, en ese orden. Repite esta serie hasta completar siete. Termina diciendo «Reina de la Paz, ruega por nosotros».',
    context: 'El Vaticano sobre Medjugorje',
  },
  fr: {
    code: 'fr', welcome: 'Vous priez pour la première fois ?',
    rosary: 'Rosaire', mercy: 'Chapelet de la Divine Miséricorde',
    mercyPath: 'fr/priere/chapelet-de-la-divine-misericorde.html',
    peace: 'Chapelet de la paix',
    steps: 'Commencez par le Symbole des Apôtres. Récitez un Notre Père, un Je vous salue Marie et un Gloire au Père, dans cet ordre. Priez ainsi sept séries au total. Terminez par « Reine de la paix, priez pour nous. »',
    context: 'Le Vatican à propos de Medjugorje',
  },
  pl: {
    code: 'pl', welcome: 'Modlisz się po raz pierwszy?',
    rosary: 'Różaniec (od nr 29)', mercy: 'Koronka do Miłosierdzia Bożego',
    mercyPath: 'pl/kosciol/news/2025-09/koronka-do-milosierdzia-bozego-potezna-modlitwa-grzesznikow.html',
    peace: 'Koronka pokoju',
    steps: 'Zacznij od „Wierzę w Boga”. Następnie odmów kolejno „Ojcze nasz”, „Zdrowaś Maryjo” i „Chwała Ojcu”. Odmów w sumie siedem takich serii. Na zakończenie powiedz „Królowo Pokoju, módl się za nami”.',
    context: 'Watykan o Medziugoriu',
  },
  pt: {
    code: 'po', welcome: 'É a primeira vez que rezas?',
    rosary: 'Rosário', mercy: 'Terço da Divina Misericórdia',
    mercyPath: 'pt/oracoes/terco-da-divina-misericordia.html',
    peace: 'Terço da paz',
    steps: 'Começa com o Credo dos Apóstolos. Reza um Pai-Nosso, uma Avé-Maria e um Glória ao Pai, por esta ordem. Reza sete séries no total. Termina com «Rainha da Paz, rogai por nós».',
    context: 'O Vaticano sobre Medjugorje',
  },
} satisfies Partial<Record<Locale, Guide>>;

export function prayerGuides(lang: Locale) {
  const panel = document.querySelector('.sr-prayer-guides');
  if (!panel) return;
  const locale = lang === 'it' || lang === 'la' ? 'en' : lang;
  const guide = guides[locale];
  panel.querySelector('h3')!.textContent = guide.welcome;
  panel.querySelector('summary')!.textContent = guide.peace;
  panel.querySelector('p')!.textContent = guide.steps;
  const rosary = locale === 'pl'
    ? 'https://www.vatican.va/content/john-paul-ii/pl/apost_letters/2002/documents/hf_jp-ii_apl_20021016_rosarium-virginis-mariae.html#:~:text=Zapowied%C5%BA%20tajemnicy'
    : 'https://www.vatican.va/special/rosary/documents/misteri_' + guide.code + '.html';
  const mercy = 'https://www.vaticannews.va/' + guide.mercyPath;
  const context = 'https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_ddf_doc_20240919_nota-esperienza-medjugorje_' + guide.code + '.html';
  const links = panel.querySelectorAll('a');
  function setLink(index: number, title: string, url: string) {
    const link = links[index]!;
    link.textContent = title;
    link.href = url;
    link.hreflang = locale;
  }
  setLink(0, guide.rosary, rosary);
  setLink(1, guide.mercy, mercy);
  setLink(2, guide.context, context);
}
