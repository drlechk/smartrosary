import { translated, type Locale } from './theme';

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
  const preview = dialog.querySelector('img')!;
  const images = document.querySelectorAll<HTMLImageElement>('.sr-phones img');
  images.forEach(image => {
    image.parentElement!.onclick = () => {
      preview.src = image.src;
      preview.alt = image.alt;
      dialog.setAttribute('aria-label',image.alt);
      dialog.showModal();
    };
  });
  dialog.onclick = () => dialog.close();
  translated(lang => {
    const labels = captions[lang] ?? captions.en!;
    document.querySelector('#app-heading')!.textContent = labels[0];
    document.querySelector('#app-description')!.textContent = labels[1];
    dialog.querySelector('button')!.setAttribute('aria-label',labels[5]);
    images.forEach((image,i) => {
      image.alt = labels[2+i]!;
      image.dataset.lang = captions[lang] ? lang : 'en';
    });
    refresh();
  });
  function refresh() {
    const mode = document.documentElement.dataset.srTheme;
    images.forEach((image,i) => {
      const view = ['device','history','statistics'][i];
      const file = `design/companion/${image.dataset.lang}-${mode}-${view}.webp`;
      if (image.getAttribute('src') !== file) image.src = file;
    });
  }
  document.addEventListener('sr-theme',refresh);
}
