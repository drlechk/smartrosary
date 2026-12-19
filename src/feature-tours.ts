import { translated, type Locale } from './theme';

const app = ['history','device','statistics','photo','wallpaper','card','wifi'] as const;
const dashboard = ['overview','upload','intentions','history','avg'] as const;
type Copy = {
  title: string;
  body: string;
  open: string;
  controls: [string, string, string, string];
  slides: Record<typeof app[number] | typeof dashboard[number],string>;
};

const copy: Partial<Record<Locale, Copy>> = {
  de: {
    title: 'Dein Rosenkranz im Browser',
    body: 'Verbinde deinen Rosenkranz direkt über Bluetooth. Am Computer brauchst du dafür kein Smartphone. Auf dem Handy geht es auch ohne Companion-App. Nutze Chrome am Computer oder unter Android und Bluefy auf dem iPhone oder iPad.',
    open: 'Dashboard öffnen',
    controls: ['Zurück','Weiter','Pause','Abspielen'],
    slides: {
      history: 'Sieh im Verlauf, welche Geheimnisse du an den einzelnen Tagen gebetet hast.',
      device: 'Verfolge in der Live-Ansicht, bei welcher Perle du gerade bist.',
      statistics: 'Vergleiche, wie viel Zeit du dir in den letzten Wochen zum Beten genommen hast.',
      photo: 'Nimm ein Bild mit der Kamera auf oder wähle eines aus deinen Fotos und lade es als Hintergrund auf den Rosenkranz.',
      wallpaper: 'Vorschau der nächsten Version · Durchsuche die Bildergalerie und wische durch deine Auswahl, bevor du die Bilder sendest.',
      card: 'Vorschau der nächsten Version · Auf Geräten mit SD-Karte kannst du einzelne Bilder aktivieren und die übrigen im Archiv lassen.',
      wifi: 'Vorschau der nächsten Version · Tippe auf deinen Rosenkranz, um die Live-Ansicht zu öffnen. Auf kompatiblen Geräten kannst du hier auch WLAN einschalten.',
      overview: 'Prüfe den Akkustand und sieh in der Live-Ansicht, wo du im Gebet stehst.',
      upload: 'Lade ein eigenes Foto über „Datei wählen“ hoch oder wähle ein Motiv aus der Bildergalerie.',
      intentions: 'Plane, an welchen Tagen dich dein Rosenkranz an ein Anliegen erinnern soll.',
      avg: 'Entdecke, welche Geheimnisse du am häufigsten betest und wie lange ein Rosenkranz bei dir im Schnitt dauert.'
    }
  },
  en: {
    title: 'Your rosary in the browser',
    body: 'Connect directly over Bluetooth. You can use a computer without a phone or a mobile browser without the Companion app. Use Chrome on desktop or Android and Bluefy on iPhone or iPad.',
    open: 'Open dashboard',
    controls: ['Previous','Next','Pause','Play'],
    slides: {
      history: 'Look back at the mysteries you prayed each day.',
      device: 'See which bead you’re on in Live view.',
      statistics: 'Compare how much time you spent in prayer over the past few weeks.',
      photo: 'Take a picture with your camera or choose one from your photos and upload it as your rosary wallpaper.',
      wallpaper: 'Next version preview · Search the gallery and swipe through your selection before sending the pictures.',
      card: 'Next version preview · On devices with an SD card, activate individual pictures and keep the others in the archive.',
      wifi: 'Next version preview · Tap your rosary to open Live view. On compatible devices you can also turn on Wi-Fi here.',
      overview: 'Check the battery and follow your prayer in Live view.',
      upload: 'Choose a file to upload your own photo or pick a wallpaper from the gallery.',
      intentions: 'Choose which days to pray for each intention.',
      avg: 'See which mysteries you pray most often and how long a rosary usually takes you.'
    }
  },
  pl: {
    title: 'Twój różaniec w przeglądarce',
    body: 'Połącz się z różańcem przez Bluetooth. Na komputerze nie potrzebujesz telefonu, a na telefonie możesz korzystać z przeglądarki bez aplikacji Companion. Wybierz Chrome na komputerze lub Androidzie albo Bluefy na iPhonie i iPadzie.',
    open: 'Otwórz panel',
    controls: ['Wstecz','Dalej','Pauza','Odtwórz'],
    slides: {
      history: 'Sprawdź w historii, które tajemnice rozważasz w poszczególne dni.',
      device: 'W podglądzie na żywo zobaczysz, przy którym paciorku jesteś.',
      statistics: 'Porównaj, ile czasu poświęcasz na modlitwę w kolejnych tygodniach.',
      photo: 'Zrób zdjęcie aparatem lub wybierz je z galerii telefonu i prześlij na różaniec jako tapetę.',
      wallpaper: 'Zapowiedź nowej wersji · Wyszukaj motywy w galerii i przesuwaj palcem po wybranych obrazach, zanim je wyślesz.',
      card: 'Zapowiedź nowej wersji · Na urządzeniu z kartą SD możesz włączyć wybrane obrazy, a resztę pozostawić w archiwum.',
      wifi: 'Zapowiedź nowej wersji · Dotknij różańca, aby otworzyć podgląd na żywo. Na zgodnych urządzeniach możesz tu także włączyć Wi-Fi.',
      overview: 'Sprawdź stan baterii i śledź przebieg modlitwy na żywo.',
      upload: 'Wybierz plik z własnym zdjęciem lub ustaw tapetę z galerii.',
      intentions: 'Zaplanuj, w które dni chcesz się modlić w danej intencji.',
      avg: 'Zobacz, które tajemnice rozważasz najczęściej i ile czasu średnio zajmuje Ci odmówienie różańca.'
    }
  },
  fr: {
    title: 'Votre chapelet dans le navigateur',
    body: 'Connectez votre chapelet par Bluetooth. Sur ordinateur, pas besoin de téléphone. Sur mobile, le navigateur suffit, même sans l’application Companion. Utilisez Chrome sur ordinateur ou Android et Bluefy sur iPhone ou iPad.',
    open: 'Ouvrir le tableau de bord',
    controls: ['Précédent','Suivant','Pause','Lecture'],
    slides: {
      history: 'Retrouvez dans l’historique les mystères médités chaque jour.',
      device: 'Suivez en direct le grain où vous en êtes.',
      statistics: 'Comparez le temps consacré à la prière au fil des semaines.',
      photo: 'Prenez une photo avec l’appareil photo ou choisissez une image dans vos photos et envoyez-la au chapelet comme fond d’écran.',
      wallpaper: 'Aperçu de la prochaine version · Parcourez la galerie et faites défiler votre sélection avant l’envoi.',
      card: 'Aperçu de la prochaine version · Sur les appareils avec carte SD, activez les images de votre choix et gardez les autres dans les archives.',
      wifi: 'Aperçu de la prochaine version · Touchez le chapelet pour ouvrir la vue en direct. Sur les appareils compatibles, vous pouvez aussi activer le Wi-Fi ici.',
      overview: 'Vérifiez la batterie et suivez votre prière en direct.',
      upload: 'Choisissez un fichier pour envoyer votre propre photo ou sélectionnez une image de la galerie.',
      intentions: 'Planifiez les jours où vous souhaitez prier pour chaque intention.',
      avg: 'Découvrez les mystères que vous méditez le plus souvent et la durée moyenne de votre chapelet.'
    }
  },
  es: {
    title: 'Tu rosario en el navegador',
    body: 'Conecta el rosario por Bluetooth. En el ordenador no necesitas un móvil y en el móvil puedes usar el navegador sin la aplicación Companion. Usa Chrome en el ordenador o en Android y Bluefy en el iPhone o el iPad.',
    open: 'Abrir el panel',
    controls: ['Anterior','Siguiente','Pausa','Reproducir'],
    slides: {
      history: 'Consulta en el historial qué misterios has rezado cada día.',
      device: 'Sigue en directo la cuenta del rosario en la que estás.',
      statistics: 'Compara el tiempo que has dedicado a la oración en las últimas semanas.',
      photo: 'Haz una foto con la cámara o elige una de tus fotos y súbela al rosario como fondo de pantalla.',
      wallpaper: 'Avance de la próxima versión · Busca en la galería y desliza el dedo para revisar las imágenes seleccionadas antes de enviarlas.',
      card: 'Avance de la próxima versión · En dispositivos con tarjeta SD puedes activar algunas imágenes y dejar las demás en el archivo.',
      wifi: 'Avance de la próxima versión · Toca el rosario para abrir la vista en directo. En dispositivos compatibles también puedes activar la wifi aquí.',
      overview: 'Comprueba la batería y sigue tu oración en directo.',
      upload: 'Selecciona un archivo para subir tu propia foto o elige una imagen de la galería.',
      intentions: 'Elige qué días quieres rezar por cada intención.',
      avg: 'Descubre qué misterios rezas con más frecuencia y cuánto tardas de media en rezar el rosario.'
    }
  },
  pt: {
    title: 'O seu terço no navegador',
    body: 'Ligue o terço por Bluetooth. No computador, pode usar o painel sem telemóvel. No telemóvel, basta o navegador, mesmo sem a aplicação Companion. Use o Chrome no computador ou em Android e o Bluefy no iPhone ou iPad.',
    open: 'Abrir o painel',
    controls: ['Anterior','Seguinte','Pausa','Reproduzir'],
    slides: {
      history: 'Consulte no histórico os mistérios que rezou em cada dia.',
      device: 'Acompanhe em direto em que conta do terço está.',
      statistics: 'Compare o tempo que dedicou à oração nas últimas semanas.',
      photo: 'Tire uma fotografia com a câmara ou escolha uma das suas fotografias e envie-a para o terço como fundo de ecrã.',
      wallpaper: 'Pré-visualização da próxima versão · Pesquise na galeria e deslize o dedo para rever as imagens selecionadas antes de as enviar.',
      card: 'Pré-visualização da próxima versão · Nos dispositivos com cartão SD, ative as imagens que quiser e guarde as outras no arquivo.',
      wifi: 'Pré-visualização da próxima versão · Toque no terço para abrir a vista em direto. Nos dispositivos compatíveis também pode ativar o Wi-Fi aqui.',
      overview: 'Verifique a bateria e acompanhe a oração em direto.',
      upload: 'Selecione um ficheiro para enviar uma fotografia sua ou escolha uma imagem da galeria.',
      intentions: 'Escolha em que dias quer rezar por cada intenção.',
      avg: 'Descubra que mistérios reza com mais frequência e quanto tempo demora, em média, a rezar o terço.'
    }
  }
};

export function featureTours(dialog: HTMLDialogElement) {
  const zoom = dialog.querySelector('img')!;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let active: HTMLImageElement | undefined;
  function show(image: HTMLImageElement) {
    zoom.src = image.src;
    zoom.alt = image.alt;
    dialog.setAttribute('aria-label', image.alt);
  }
  dialog.onclick = () => dialog.close();
  dialog.onclose = () => {active = undefined;};
  for (const root of document.querySelectorAll<HTMLElement>('.sr-tour')) {
    const isApp = root.id === 'app-tour';
    const views = isApp ? app : dashboard;
    const offsets = isApp ? [0,-1,1] : [0];
    const slots = root.querySelectorAll<HTMLImageElement>('.sr-frames img');
    const caption = root.querySelector<HTMLElement>('.sr-tour-caption')!;
    const counter = root.querySelector<HTMLElement>('output')!;
    const back = root.querySelector<HTMLButtonElement>('[data-back]')!;
    const play = root.querySelector<HTMLButtonElement>('[data-play]')!;
    const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
    let index = isApp ? 1 : 0;
    let lang: Locale = 'en';
    let visible = false;
    let paused = !!reduced?.matches;
    let timer: number | undefined;
    function schedule() {
      window.clearTimeout(timer);
      if (!visible || paused || document.hidden || dialog.open || root.querySelector('.sr-frames:focus-within')) return;
      timer = window.setTimeout(() => step(1), 8000);
    }
    function render() {
      const t = copy[lang]!;
      const mode = document.documentElement.dataset.srTheme === 'dark' ? 'dark' : 'light';
      const [prev,forward,pause,resume] = t.controls;
      if (!isApp) {
        document.querySelector('#dashboard-heading')!.textContent = t.title;
        document.querySelector('#dashboard-copy')!.textContent = t.body;
        document.querySelector('#dashboard-action')!.textContent = t.open;
      }
      play.textContent = paused ? '▶' : 'Ⅱ';
      for (const [button,label] of [[back,prev],[next,forward],[play,paused ? resume : pause]] as const) {
        button.title = label;
        button.setAttribute('aria-label',label);
      }
      caption.setAttribute('aria-live',paused ? 'polite' : 'off');
      caption.textContent = t.slides[views[index]!];
      counter.textContent = (index+1)+' / '+views.length;
      slots.forEach((img,i) => {
        const name = views[(index + offsets[i]! + views.length) % views.length]!;
        img.alt = t.slides[name];
        const src = 'design/'+(isApp ? 'companion' : 'dashboard')+'/'+lang+'-'+mode+'-'+name+'.webp';
        if (img.getAttribute('src') !== src) img.src = src;
        if (active === img && dialog.open) show(img);
      });
      schedule();
    }
    function step(delta: number) {
      index = (index + delta + views.length) % views.length;
      render();
      if (!reduced?.matches) root.querySelector('.sr-frames')!.animate?.([{opacity:0.65},{opacity:1}], {duration:320});
    }
    back.onclick = () => step(-1);
    next.onclick = () => step(1);
    play.onclick = () => { paused = !paused; render(); };
    root.onkeydown = e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      step(e.key === 'ArrowLeft' ? -1 : 1);
    };
    let start: Touch | undefined;
    root.addEventListener('touchstart',e => { start = e.touches.length === 1 ? e.touches[0] : undefined; },{passive:true});
    root.addEventListener('touchend',e => {
      const end = e.changedTouches[0];
      if (!start || !end) return;
      const dx = end.clientX-start.clientX;
      if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.5) step(dx<0 ? 1 : -1);
      start = undefined;
    },{passive:true});
    slots.forEach(img => {
      img.parentElement!.onclick = () => {
        active = img;
        dialog.classList.toggle('sr-wide', !isApp);
        show(img);
        dialog.showModal();
        schedule();
      };
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = !!entry?.isIntersecting;
        schedule();
      }).observe(root);
    }
    root.addEventListener('focusin',schedule);
    root.addEventListener('focusout',() => queueMicrotask(schedule));
    dialog.addEventListener('close',schedule);
    document.addEventListener('visibilitychange',schedule);
    document.addEventListener('sr-theme',render);
    reduced?.addEventListener?.('change',() => {paused = !!reduced.matches;render();});
    translated(value => {lang = copy[value] ? value : 'en';render();});
  }
}
