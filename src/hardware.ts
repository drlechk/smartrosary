import type { Locale } from './theme';

const copy = {
  de: {
    title: 'Welches Gerät passt zu dir?',
    project: 'Smart Rosary ist ein kostenloses, nicht kommerzielles Projekt. Wir verkaufen keine Hardware.',
    ready: 'Mit der Variante im Gehäuse (1.8-EN) kannst du direkt loslegen. Prüfe auf der Rückseite, ob du Version V2 hast. Schließe das Gerät per USB an und wähle im Web-Installer das 1,8-Zoll-Modell im Hoch- oder Querformat.',
    custom: 'Die meisten anderen Modelle verwenden eigens entwickelte Hardware und brauchen ein 3D-gedrucktes Gehäuse. Die Druckdateien stellen wir nach und nach bereit.',
    credit: 'Produktfoto von Waveshare', details: 'Gerät bei Waveshare ansehen', flash: 'Firmware installieren',
    join: 'Smart Rosary mitgestalten',
    contribute: 'Eine Idee, eine bessere Übersetzung oder ein Fehler, den du entdeckt hast? Auf GitHub ist jeder Beitrag willkommen. Den Quellcode der Firmware veröffentlichen wir dort demnächst.',
    github: 'Auf GitHub mitmachen'
  },
  en: {
    title: 'Choosing your device',
    project: 'Smart Rosary is a free, non-commercial project. We do not sell hardware.',
    ready: 'The enclosed model (1.8-EN) is ready to flash. Check the label on the back for V2, connect the device via USB and select the 1.8-inch portrait or landscape profile in the web installer.',
    custom: 'Most other models use custom hardware and need a 3D-printed enclosure. We will publish the print files as they become available.',
    credit: 'Product photo by Waveshare', details: 'View device at Waveshare', flash: 'Install firmware',
    join: 'Help improve Smart Rosary',
    contribute: 'Ideas, translations and bug reports are welcome on GitHub. We will publish the firmware source code there soon.',
    github: 'Contribute on GitHub'
  },
  pl: {
    title: 'Jakie urządzenie wybrać?',
    project: 'Smart Rosary to bezpłatny projekt niekomercyjny. Nie sprzedajemy sprzętu.',
    ready: 'Wersja z obudową (1.8-EN) jest gotowa do wgrania oprogramowania. Sprawdź oznaczenie V2 z tyłu urządzenia, podłącz je przez USB i w instalatorze wybierz model 1,8 cala w orientacji pionowej lub poziomej.',
    custom: 'Większość pozostałych modeli wykorzystuje autorską elektronikę i wymaga obudowy wydrukowanej w 3D. Pliki do druku będziemy udostępniać stopniowo.',
    credit: 'Zdjęcie produktu udostępnia Waveshare', details: 'Zobacz urządzenie w Waveshare', flash: 'Zainstaluj oprogramowanie',
    join: 'Rozwijaj z nami Smart Rosary',
    contribute: 'Masz pomysł, lepsze tłumaczenie lub chcesz zgłosić błąd? Zapraszamy do współpracy na GitHubie. Wkrótce opublikujemy tam kod źródłowy oprogramowania urządzenia.',
    github: 'Dołącz na GitHubie'
  },
  fr: {
    title: 'Quel appareil choisir ?',
    project: 'Smart Rosary est un projet gratuit et non commercial. Nous ne vendons pas de matériel.',
    ready: 'La version avec boîtier (1.8-EN) est prête à recevoir le micrologiciel. Vérifiez la mention V2 au dos, branchez l’appareil en USB et sélectionnez le modèle 1,8 pouce en mode portrait ou paysage dans l’installateur web.',
    custom: 'La plupart des autres modèles utilisent une électronique sur mesure et nécessitent un boîtier imprimé en 3D. Nous publierons les fichiers d’impression au fur et à mesure.',
    credit: 'Photo du produit par Waveshare', details: 'Voir l’appareil chez Waveshare', flash: 'Installer le micrologiciel',
    join: 'Participez à Smart Rosary',
    contribute: 'Vos idées, traductions et signalements de bugs sont les bienvenus sur GitHub. Nous y publierons prochainement le code source du micrologiciel.',
    github: 'Contribuer sur GitHub'
  },
  es: {
    title: '¿Qué dispositivo elegir?',
    project: 'Smart Rosary es un proyecto gratuito y sin fines comerciales. No vendemos dispositivos.',
    ready: 'La versión con carcasa (1.8-EN) está lista para instalar el firmware. Comprueba que la etiqueta trasera indique V2, conecta el dispositivo por USB y elige el modelo de 1,8 pulgadas en orientación vertical u horizontal en el instalador web.',
    custom: 'La mayoría de los demás modelos usan electrónica a medida y necesitan una carcasa impresa en 3D. Publicaremos los archivos de impresión poco a poco.',
    credit: 'Foto del producto de Waveshare', details: 'Ver dispositivo en Waveshare', flash: 'Instalar firmware',
    join: 'Ayuda a mejorar Smart Rosary',
    contribute: 'Tus ideas, traducciones y avisos de errores son bienvenidos en GitHub. Pronto publicaremos allí el código fuente del firmware.',
    github: 'Colaborar en GitHub'
  },
  pt: {
    title: 'Qual é o dispositivo certo para si?',
    project: 'O Smart Rosary é um projeto gratuito e sem fins comerciais. Não vendemos equipamentos.',
    ready: 'A versão com caixa (1.8-EN) está pronta para instalar o firmware. Confirme a indicação V2 no verso, ligue o dispositivo por USB e selecione no instalador web o modelo de 1,8 polegadas na vertical ou na horizontal.',
    custom: 'A maioria dos outros modelos usa eletrónica feita à medida e requer uma caixa impressa em 3D. Vamos publicar os ficheiros de impressão gradualmente.',
    credit: 'Fotografia do produto da Waveshare', details: 'Ver dispositivo na Waveshare', flash: 'Instalar firmware',
    join: 'Ajude a melhorar o Smart Rosary',
    contribute: 'Partilhe ideias, melhore traduções ou comunique erros no GitHub. Em breve publicaremos aí o código-fonte do firmware.',
    github: 'Colaborar no GitHub'
  }
};

export function hardware(locale: Locale) {
  const labels = copy[locale === 'it' || locale === 'la' ? 'en' : locale];
  for (const element of document.querySelectorAll<HTMLElement>('[data-hardware]')) {
    element.textContent = labels[element.dataset.hardware as keyof typeof labels];
  }
}
