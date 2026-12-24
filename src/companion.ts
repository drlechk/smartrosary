import { featureTours } from './feature-tours';
import { translated, type Locale } from './theme';

const views = ['home','device','history','statistics'] as const;
type View = typeof views[number];
type Preview = [string,string,string,string,string,string];
const captions: Partial<Record<Locale,Preview>> = {
  de: ['Dein Gebetsverlauf auf dem Smartphone','Verbinde deinen Rosenkranz per Bluetooth. Sieh nach, welche Geheimnisse du diese Woche gebetet hast und wie viel Zeit du dir dafür genommen hast.','Waveshare AMOLED 1.8 V2 · Live-Ansicht im Hochformat','Gebetsverlauf','Statistik','Vorschau schließen'],
  en: ['Your prayer history on your phone','Connect your rosary via Bluetooth. See which mysteries you prayed this week and how much time you spent in prayer.','Waveshare AMOLED 1.8 V2 · Portrait live view','Prayer history','Statistics','Close preview'],
  pl: ['Historia modlitwy w telefonie','Połącz różaniec przez Bluetooth. Zobacz, które tajemnice rozważasz w tym tygodniu i ile czasu poświęcasz na modlitwę.','Waveshare AMOLED 1.8 V2 · Podgląd na żywo w pionie','Historia modlitwy','Statystyki','Zamknij podgląd'],
  fr: ['Votre historique de prière sur votre téléphone','Connectez votre chapelet par Bluetooth. Retrouvez les mystères médités cette semaine et le temps consacré à la prière.','Waveshare AMOLED 1.8 V2 · Vue en direct au format portrait','Historique de prière','Statistiques','Fermer l’aperçu'],
  es: ['Tu historial de oración en el móvil','Conecta tu rosario por Bluetooth. Consulta qué misterios has rezado esta semana y cuánto tiempo has dedicado a la oración.','Waveshare AMOLED 1.8 V2 · Vista en directo en vertical','Historial de oración','Estadísticas','Cerrar vista previa'],
  pt: ['O seu histórico de oração no telemóvel','Ligue o rosário por Bluetooth. Veja os mistérios que rezou esta semana e quanto tempo dedicou à oração.','Waveshare AMOLED 1.8 V2 · Vista em direto na vertical','Histórico de oração','Estatísticas','Fechar pré-visualização']
};

export function companion() {
  const dialog = document.querySelector<HTMLDialogElement>('#app-preview');
  if (!dialog) return;
  if (document.querySelector('#app-tour')) {
    translated(lang => {
      const labels = captions[lang] ?? captions.en!;
      const heading = document.querySelector('#app-heading');
      const description = document.querySelector('#app-description');
      if (heading) heading.textContent = labels[0];
      if (description) description.textContent = labels[1];
      dialog.querySelector('button')!.setAttribute('aria-label',labels[5]);
    });
    featureTours(dialog);
    return;
  }
  const preview = dialog.querySelector('img')!;
  const images = document.querySelectorAll<HTMLImageElement>('.sr-phones img');
  // Earlier landing pages have three unlabelled images, starting with the device.
  const defaults = images.length === 3 ? views.slice(1) : views;
  const gallery = Array.from(images, (image, index) => ({
    image,
    view: views.find(key => key === image.dataset.view) ?? defaults[index] ?? 'device'
  }));
  let language: Locale = 'en';
  let active: HTMLImageElement | undefined;
  function show(image: HTMLImageElement) {
    preview.src = image.src;
    preview.alt = image.alt;
    dialog!.setAttribute('aria-label',image.alt);
  }
  images.forEach(image => {
    image.parentElement!.onclick = () => {
      active = image;
      show(image);
      dialog.showModal();
    };
  });
  dialog.onclick = () => dialog.close();
  translated(lang => {
    const labels = captions[lang] ?? captions.en!;
    const heading = document.querySelector('#app-heading');
    const description = document.querySelector('#app-description');
    if (heading) heading.textContent = labels[0];
    if (description) description.textContent = labels[1];
    const home = {de:'Startseite', en:'Home', pl:'Ekran główny', fr:'Accueil', es:'Inicio', pt:'Início', it:'Home', la:'Home'};
    const alts:Record<View,string> = {home:home[lang],device:labels[2],history:labels[3],statistics:labels[4]};
    dialog.querySelector('button')!.setAttribute('aria-label',labels[5]);
    language = captions[lang] ? lang : 'en';
    gallery.forEach(({image,view}) => { image.alt = alts[view]; });
    refresh();
  });
  function refresh() {
    const mode = document.documentElement.dataset.srTheme === 'dark' ? 'dark' : 'light';
    gallery.forEach(({image,view}) => {
      const file = `design/companion/${language}-${mode}-${view}.webp`;
      if (image.getAttribute('src') !== file) image.src = file;
    });
    if (active && dialog?.open) show(active);
  }
  document.addEventListener('sr-theme',refresh);
}
