import { featureTours } from './feature-tours';
import { translated, type Locale } from './theme';

const views = ['home','device','history','statistics'] as const;
type View = typeof views[number];
type Preview = [string,string,string,string,string,string];
const captions: Partial<Record<Locale,Preview>> = {
  de: ['Verwalte deinen Smart Rosary auf dem Smartphone','Verfolge dein Gebet live, plane deine Gebetsanliegen und sieh dir deinen Gebetsverlauf und deine Statistiken an. Wähle Hintergrundbilder aus der Galerie oder übertrage eigene Fotos. Verbinde dich per Bluetooth, bei unterstützten Modellen auch per WLAN oder unter Android per USB.','Waveshare AMOLED 1.8 V2 · Live-Ansicht im Hochformat','Gebetsverlauf','Statistik','Vorschau schließen'],
  en: ['Manage your Smart Rosary on your smartphone','Follow your prayer live, schedule intentions and review your prayer history and statistics. Choose wallpapers from the gallery or upload your own photos. Connect via Bluetooth or, on supported models, via Wi-Fi or USB on Android.','Waveshare AMOLED 1.8 V2 · Portrait live view','Prayer history','Statistics','Close preview'],
  pl: ['Zarządzaj Smart Rosary na smartfonie','Śledź modlitwę na żywo, planuj intencje i przeglądaj historię oraz statystyki modlitwy. Wybieraj tapety z galerii lub przesyłaj własne zdjęcia. Połącz się przez Bluetooth, a w obsługiwanych modelach także przez Wi-Fi lub przez USB na Androidzie.','Waveshare AMOLED 1.8 V2 · Podgląd na żywo w pionie','Historia modlitwy','Statystyki','Zamknij podgląd'],
  fr: ['Gérez votre Smart Rosary depuis votre smartphone','Suivez votre prière en direct, planifiez vos intentions et consultez votre historique de prière et vos statistiques. Choisissez des fonds d’écran dans la galerie ou envoyez vos propres photos. Connectez-vous par Bluetooth ou, sur les modèles compatibles, par Wi-Fi ou par USB sous Android.','Waveshare AMOLED 1.8 V2 · Vue en direct au format portrait','Historique de prière','Statistiques','Fermer l’aperçu'],
  es: ['Gestiona tu Smart Rosary desde el móvil','Sigue tu oración en directo, programa tus intenciones y consulta el historial y las estadísticas de oración. Elige fondos de pantalla de la galería o sube tus propias fotos. Conéctate por Bluetooth y, en modelos compatibles, también por Wi-Fi o por USB en Android.','Waveshare AMOLED 1.8 V2 · Vista en directo en vertical','Historial de oración','Estadísticas','Cerrar vista previa'],
  pt: ['Gira o seu Smart Rosary no telemóvel','Acompanhe a oração em direto, programe intenções e consulte o histórico e as estatísticas de oração. Escolha imagens de fundo da galeria ou envie as suas fotografias. Ligue-se por Bluetooth e, nos modelos compatíveis, também por Wi-Fi ou por USB no Android.','Waveshare AMOLED 1.8 V2 · Vista em direto na vertical','Histórico de oração','Estatísticas','Fechar pré-visualização']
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
