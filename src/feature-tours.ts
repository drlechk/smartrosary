import { automationCopy } from './smart-home';
import { assistantExamples, type AssistantLabels } from './assistant-examples';
import { rosaryScreens, rosaryCopy, publishedVersion, portraitUrl } from './rosary-tour';
import { translated, type Locale } from './theme';

const app = ['device','statistics','photo','wallpaper','card','wifi','history'] as const;
const companionViews = [
  'device','statistics','history','remote','intentions-editor','intention-schedule',
  'wallpaper','photo','prayer-wallpapers','mystery-pack','card','files','backup',
  'wifi','connection','usb-connect','usb-board','downloads','home'
] as const;
const dashboard = [
  'overview','upload','settings','history','history-editor','avg',
  'intentions','intention-editor','prayers'
] as const;

function trio(index: number, length: number) {
  return [index, (index + length - 1) % length, (index + 1) % length] as const;
}

type Copy = {
  title: string;
  body: string;
  open: string;
  assistant: AssistantLabels;
  controls: [string, string, string, string];
  slides: Record<typeof companionViews[number] | typeof dashboard[number],string>;
};

const copy: Partial<Record<Locale, Copy>> = {
  de: {
    assistant: {
      "heading": "Der Smart Rosary Skill",
      "intro": "Smart Rosary hat einen eigenen KI-Skill. Binde ihn in deinen KI-Assistenten ein, zum Beispiel in ChatGPT, Claude oder Google Gemini.",
      "access": "Über WebMCP im Browser kann dein Assistent Anliegen planen, Einstellungen ändern, SD-Sicherungen anzeigen und den Rosary per Tastendruck oder Touch bedienen. Für Codex gibt es eine lokale MCP-Brücke. Änderungen bestätigst du selbst.",
      "preview": "So sieht der Skill in ChatGPT aus",
      "illustration": "Beispielansichten · Darstellung und Logo können je nach App variieren.",
      "list": "Unter „Skills“ siehst du, ob Smart Rosary aktiviert ist.",
      "chat": "Tippe im Chat @ und wähle Smart Rosary für deine Frage aus.",
      "claude": "Aktiviere Smart Rosary in der Skill-Liste von Claude.",
      "gemini": "Wähle in Gemini den importierten Smart Rosary Skill für deine Frage aus.",
      "download": "Skill herunterladen (ZIP)",
      "link": "Zur Einrichtung mit Beispielfragen",
      "example": "Beispiel für deinen KI-Chat",
      "question": "Schreib mir ein kurzes Anliegen für einsame Menschen zum zweiten freudenreichen Geheimnis, vom 1. bis 31. Mai 2027.",
      "title": "Für Menschen, die allein sind",
      "answer": "Maria, wie du Elisabet besucht hast, so lass uns heute auf jemanden zugehen, der sich nach Nähe sehnt.",
      "part": "Freudenreiche · II",
      "period": "1.–31. Mai 2027"
    },
    title: 'Dein Rosenkranz im Browser',
    body: 'Verbinde den Rosary über Bluetooth oder bei unterstützten Modellen am Computer über USB. Tippe auf dem Rosary links auf „Erlauben“. Nutze Chrome am Computer oder unter Android und Bluefy auf dem iPhone oder iPad. Nach der Bluetooth-Freigabe kannst du den Rosary ab Firmware 2.19 auf unterstützten Modellen auch über WLAN verwalten.',
    open: 'Dashboard öffnen',
    controls: ['Zurück','Weiter','Pause','Abspielen'],
    slides: {
      "home": "Öffne auf der Startseite deinen Rosenkranz und sieh, wie viele Gesätze du bereits gebetet hast.",
      "remote": "Steuere den Rosenkranz mit dem Touchfeld oder den Richtungstasten auf deinem Smartphone.",
      "intentions-editor": "Formuliere ein eigenes Gebetsanliegen und bearbeite den Text direkt auf dem Smartphone.",
      "intention-schedule": "Wähle die Dauer eines Anliegens oder trage die Daten selbst ein. Abgelaufene Anliegen bleiben markiert.",
      "prayer-wallpapers": "Ordne einer Geheimnisgruppe ein Bild zu und lege für einzelne Gesätze eigene Motive fest.",
      "downloads": "Überspringe die Zusatzinhalte und lade sie bei Bedarf unter „Updates & Daten“. Firmware wird separat bei der Installation geladen.",
      "mystery-pack": "Installiere das Rosenkranz-Paket auf der SD-Karte. Vier Startbilder führen zu den 20 Bildern der einzelnen Gesätze.",
      "files": "Suche im internen Speicher und auf der SD-Karte nach Dateien und verwalte deine Bilder.",
      "backup": "Sichere deine Daten und wähle bei Bedarf eine frühere Sicherung zum Wiederherstellen aus.",
      "connection": "Verbinde dich über Bluetooth oder wähle einen bereits gekoppelten Rosenkranz aus.",
      "usb-connect": "Android · Tippe auf der Startseite auf „Per USB verbinden“. Ist Bluetooth aktiv, wähle „USB-Verbindung nutzen“. Nach der Freigabe zeigt die Statusleiste „Über USB verbunden“. Jetzt kannst du Gerätedaten aktualisieren und Anliegen, Einstellungen und Verlauf über das Kabel übertragen.",
      "usb-board": "Android · Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Nur für ein neues Gerät. Wähle die Ausrichtung des Displays. Die Einrichtung ersetzt alle internen Daten. Für einen eingerichteten Rosary nutze „Updates & Daten“.",
      history: 'Sieh im Verlauf, welche Geheimnisse du an den einzelnen Tagen gebetet hast.',
      device: 'Verfolge in der Live-Ansicht, bei welcher Perle du gerade bist.',
      statistics: 'Vergleiche, wie viel Zeit du dir in den letzten Wochen zum Beten genommen hast.',
      photo: 'Nimm ein Bild mit der Kamera auf oder wähle eines aus deinen Fotos und lade es als Hintergrund auf den Rosenkranz.',
      wallpaper: 'Durchsuche die Bildergalerie und wische durch deine Auswahl, bevor du die Bilder sendest.',
      card: 'Auf Geräten mit SD-Karte kannst du einzelne Bilder aktivieren und die übrigen im Archiv lassen.',
      wifi: 'Tippe auf deinen Rosenkranz, um die Live-Ansicht zu öffnen. Auf kompatiblen Geräten kannst du hier auch WLAN einschalten.',
      overview: 'Prüfe den Akkustand und sieh in der Live-Ansicht, wo du im Gebet stehst.',
      upload: 'Lade ein eigenes Foto über „Datei wählen“ hoch oder wähle ein Motiv aus der Bildergalerie.',
      intentions: "Wähle die Dauer ab heute oder trage die Daten selbst ein. Abgelaufene Anliegen bleiben im Dashboard markiert und bearbeitbar. Mehrere Anliegen kannst du gemeinsam löschen.",
      settings: 'Passe die Helligkeit des Displays, die Lautstärke und die Hinweistöne an. Mit ▶ hörst du das gewählte Klangthema im Browser.',
      'history-editor': 'Filtere den Verlauf und korrigiere bei Bedarf Datum, Uhrzeit oder Geheimnis eines Eintrags.',
      'intention-editor': 'Formuliere ein eigenes Anliegen und prüfe in der Vorschau, wie der Text auf dem Rosenkranz aussieht.',
      prayers: 'Unter „Einzelne Geheimnisse“ wählst du das Intro und die Bilder für I bis V. Bei aktivem SD-Paket siehst du die Paketbilder.',
      avg: 'Entdecke, welche Geheimnisse du am häufigsten betest und wie lange ein Rosenkranz bei dir im Schnitt dauert.'
    }
  },
  en: {
    assistant: {
      "heading": "The Smart Rosary Skill",
      "intro": "Smart Rosary has its own AI skill. Add it to your AI assistant, such as ChatGPT, Claude or Google Gemini.",
      "access": "With WebMCP in your browser, your assistant can schedule intentions, adjust settings, show SD backups and use the Rosary’s buttons or touch controls. Codex can use the local MCP bridge. You confirm each change.",
      "preview": "Using the skill in ChatGPT",
      "illustration": "Illustrative views · The layout and icon may vary by app.",
      "list": "Check whether Smart Rosary is enabled under Skills.",
      "chat": "Type @ in the chat and choose Smart Rosary for your question.",
      "claude": "Enable Smart Rosary in the Claude skills list.",
      "gemini": "Select the imported Smart Rosary skill for your question in Gemini.",
      "download": "Download the skill (ZIP)",
      "link": "Setup guide and example prompts",
      "example": "Example AI conversation",
      "question": "Write a short intention for people who are lonely. Use the second Joyful Mystery from 1 to 31 May 2027.",
      "title": "For people who are alone",
      "answer": "Mary, just as you visited Elizabeth, help us reach out today to someone who longs for company.",
      "part": "Joyful · II",
      "period": "1–31 May 2027"
    },
    title: 'Your rosary in the browser',
    body: 'Connect via Bluetooth or, on supported models, via USB on a computer. Tap “Allow” on the left of the rosary display. Use Chrome on desktop or Android and Bluefy on iPhone or iPad. After Bluetooth approval, supported devices running firmware 2.19 or later can also be managed over Wi-Fi.',
    open: 'Open dashboard',
    controls: ['Previous','Next','Pause','Play'],
    slides: {
      "home": "Open your rosary from the home screen and see how many decades you have prayed.",
      "remote": "Control the rosary from your phone using the touchpad or direction buttons.",
      "intentions-editor": "Write a personal prayer intention and edit its text on your phone.",
      "intention-schedule": "Choose a duration or enter the dates yourself. Expired intentions stay labeled.",
      "prayer-wallpapers": "Choose a picture for a group of mysteries and set different pictures for individual decades.",
      "downloads": "Skip optional content and get it later in Updates & Data. Firmware downloads separately when you install it.",
      "mystery-pack": "Install the rosary pack on the SD card. Four opening pictures introduce the 20 individual mysteries.",
      "files": "Search internal storage and the SD card for files and manage your pictures.",
      "backup": "Back up your data and choose a previous backup to restore when needed.",
      "connection": "Connect via Bluetooth or select a rosary you have already paired.",
      "usb-connect": "Android · On the home screen tap Connect via USB. If Bluetooth is active, choose Use USB connection. After approval, the status bar shows Connected via USB. Refresh device data or transfer intentions, settings and history over the cable.",
      "usb-board": "Android · Waveshare ESP32-S3 Touch AMOLED 1.8 V2. For a new device only. Choose the display orientation. Setup replaces all internal data. For an existing Rosary, use Updates & Data.",
      history: 'Look back at the mysteries you prayed each day.',
      device: 'See which bead you’re on in Live view.',
      statistics: 'Compare how much time you spent in prayer over the past few weeks.',
      photo: 'Take a picture with your camera or choose one from your photos and upload it as your rosary wallpaper.',
      wallpaper: 'Search the gallery and swipe through your selection before sending the pictures.',
      card: 'On devices with an SD card, activate individual pictures and keep the others in the archive.',
      wifi: 'Tap your rosary to open Live view. On compatible devices you can also turn on Wi-Fi here.',
      overview: 'Check the battery and follow your prayer in Live view.',
      upload: 'Choose a file to upload your own photo or pick a wallpaper from the gallery.',
      intentions: "Choose a duration from today or enter the dates yourself. Expired intentions stay labeled and editable in the dashboard. You can delete several intentions together.",
      settings: 'Adjust display brightness, volume and notification sounds. Press ▶ to preview the selected sound theme in your browser.',
      'history-editor': 'Filter your history and correct the date, time or mystery of an entry.',
      'intention-editor': 'Write your own intention and preview how it will look on your rosary.',
      prayers: 'In Individual mysteries, choose the intro and pictures I–V. When an SD pack is active, you see its pictures.',
      avg: 'See which mysteries you pray most often and how long a rosary usually takes you.'
    }
  },
  pl: {
    assistant: {
      "heading": "Skill Smart Rosary",
      "intro": "Smart Rosary ma własny skill AI. Dodaj go do swojego asystenta, na przykład ChatGPT, Claude lub Google Gemini.",
      "access": "Dzięki WebMCP w przeglądarce asystent może planować intencje, zmieniać ustawienia, wyświetlać kopie na karcie SD i sterować różańcem przyciskami lub dotykiem. Codex może użyć lokalnego mostu MCP. Każdą zmianę zatwierdzasz samodzielnie.",
      "preview": "Jak korzystać ze skilla w ChatGPT",
      "illustration": "Przykładowe widoki · Wygląd i ikona zależą od aplikacji.",
      "list": "W sekcji Skills sprawdzisz, czy Smart Rosary jest włączony.",
      "chat": "Wpisz @ na czacie i wybierz Smart Rosary, aby zadać pytanie.",
      "claude": "Włącz Smart Rosary na liście umiejętności w Claude.",
      "gemini": "Wybierz zaimportowaną umiejętność Smart Rosary w Gemini, aby zadać pytanie.",
      "download": "Pobierz skill (ZIP)",
      "link": "Instrukcja i przykładowe pytania",
      "example": "Przykład rozmowy z AI",
      "question": "Napisz krótką intencję za osoby samotne do drugiej tajemnicy radosnej, od 1 do 31 maja 2027.",
      "title": "Za osoby samotne",
      "answer": "Maryjo, tak jak odwiedziłaś Elżbietę, pomóż nam dziś wyjść do kogoś, kto tęskni za bliskością.",
      "part": "Radosne · II",
      "period": "1–31 maja 2027"
    },
    title: 'Twój różaniec w przeglądarce',
    body: 'Połącz się przez Bluetooth lub, w obsługiwanych modelach, przez USB na komputerze. Na ekranie różańca dotknij „Zezwól” po lewej stronie. Użyj Chrome na komputerze lub Androidzie albo Bluefy na iPhonie lub iPadzie. Po zatwierdzeniu połączenia Bluetooth na obsługiwanych modelach z oprogramowaniem od 2.19 możesz zarządzać różańcem przez Wi-Fi.',
    open: 'Otwórz panel',
    controls: ['Wstecz','Dalej','Pauza','Odtwórz'],
    slides: {
      "home": "Na ekranie głównym otwórz swój różaniec i sprawdź liczbę odmówionych dziesiątek.",
      "remote": "Steruj różańcem z telefonu za pomocą panelu dotykowego lub strzałek.",
      "intentions-editor": "Zapisz własną intencję modlitewną i edytuj jej treść w telefonie.",
      "intention-schedule": "Wybierz okres lub wpisz daty ręcznie. Wygasłe intencje pozostają na liście z oznaczeniem.",
      "prayer-wallpapers": "Wybierz obraz dla całej części różańca i osobne obrazy dla poszczególnych tajemnic.",
      "downloads": "Pomiń dodatkowe treści i pobierz je później w sekcji „Aktualizacje i dane”. Oprogramowanie pobiera się osobno podczas instalacji.",
      "mystery-pack": "Zainstaluj pakiet na karcie SD. Cztery obrazy początkowe wprowadzają w 20 tajemnic różańca.",
      "files": "Wyszukuj pliki w pamięci wewnętrznej i na karcie SD oraz zarządzaj obrazami.",
      "backup": "Utwórz kopię zapasową danych i w razie potrzeby przywróć poprzednią kopię.",
      "connection": "Połącz się przez Bluetooth lub wybierz wcześniej sparowany różaniec.",
      "usb-connect": "Android · Na ekranie głównym wybierz połączenie USB, również wtedy, gdy działa Bluetooth. Po zatwierdzeniu na pasku stanu zobaczysz „Połączono przez USB”. Możesz odświeżyć dane lub przesłać intencje, ustawienia i historię przez kabel.",
      "usb-board": "Android · Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Tylko dla nowego urządzenia. Wybierz orientację ekranu. Instalacja zastąpi wszystkie dane wewnętrzne. Do aktualizacji użyj sekcji aktualizacji i danych.",
      history: 'Sprawdź w historii, które tajemnice rozważasz w poszczególne dni.',
      device: 'W podglądzie na żywo zobaczysz, przy którym paciorku jesteś.',
      statistics: 'Porównaj, ile czasu poświęcasz na modlitwę w kolejnych tygodniach.',
      photo: 'Zrób zdjęcie aparatem lub wybierz je z galerii telefonu i prześlij na różaniec jako tapetę.',
      wallpaper: 'Wyszukaj motywy w galerii i przesuwaj palcem po wybranych obrazach, zanim je wyślesz.',
      card: 'Na urządzeniu z kartą SD możesz włączyć wybrane obrazy, a resztę pozostawić w archiwum.',
      wifi: 'Dotknij różańca, aby otworzyć podgląd na żywo. Na zgodnych urządzeniach możesz tu także włączyć Wi-Fi.',
      overview: 'Sprawdź stan baterii i śledź przebieg modlitwy na żywo.',
      upload: 'Wybierz plik z własnym zdjęciem lub ustaw tapetę z galerii.',
      intentions: "Wybierz okres od dziś lub wpisz daty ręcznie. W panelu wygasłe intencje pozostają oznaczone i można je edytować. Możesz usunąć kilka intencji naraz.",
      settings: 'Ustaw jasność ekranu, głośność i dźwięki powiadomień. Naciśnij ▶, aby posłuchać wybranego motywu w przeglądarce.',
      'history-editor': 'Filtruj historię i w razie potrzeby popraw datę, godzinę lub tajemnicę we wpisie.',
      'intention-editor': 'Napisz własną intencję i sprawdź w podglądzie, jak tekst będzie wyglądał na różańcu.',
      prayers: 'W sekcji „Poszczególne tajemnice” wybierz obraz na wstęp i obrazy I–V. Po włączeniu pakietu SD zobaczysz jego obrazy.',
      avg: 'Zobacz, które tajemnice rozważasz najczęściej i ile czasu średnio zajmuje Ci odmówienie różańca.'
    }
  },
  fr: {
    assistant: {
      "heading": "Le Skill Smart Rosary",
      "intro": "Smart Rosary propose son propre skill IA. Ajoutez-le à votre assistant, par exemple ChatGPT, Claude ou Google Gemini.",
      "access": "Avec WebMCP dans le navigateur, votre assistant peut planifier des intentions, modifier les réglages, afficher les sauvegardes SD et utiliser les touches ou l’écran tactile du chapelet. Une passerelle MCP locale est disponible pour Codex. Vous confirmez chaque modification.",
      "preview": "Utiliser le skill dans ChatGPT",
      "illustration": "Vues illustratives · La présentation et l’icône varient selon l’application.",
      "list": "Dans les compétences, vérifiez que Smart Rosary est activé.",
      "chat": "Tapez @ dans la conversation et choisissez Smart Rosary pour poser votre question.",
      "claude": "Activez Smart Rosary dans la liste des compétences de Claude.",
      "gemini": "Sélectionnez la compétence Smart Rosary importée dans Gemini pour poser votre question.",
      "download": "Télécharger le skill (ZIP)",
      "link": "Installation et exemples de questions",
      "example": "Exemple de discussion avec l’IA",
      "question": "Rédige une courte intention pour les personnes seules, pour le deuxième mystère joyeux, du 1er au 31 mai 2027.",
      "title": "Pour les personnes seules",
      "answer": "Marie, toi qui as rendu visite à Élisabeth, aide-nous à aller aujourd’hui vers quelqu’un qui attend une présence.",
      "part": "Joyeux · II",
      "period": "1er–31 mai 2027"
    },
    title: 'Votre chapelet dans le navigateur',
    body: 'Connectez le chapelet en Bluetooth ou, sur les modèles compatibles, en USB sur ordinateur. Touchez « Autoriser » à gauche sur le chapelet. Utilisez Chrome sur ordinateur ou Android et Bluefy sur iPhone ou iPad. Après autorisation Bluetooth, vous pouvez aussi gérer le chapelet en Wi-Fi sur les modèles compatibles à partir du micrologiciel 2.19.',
    open: 'Ouvrir le tableau de bord',
    controls: ['Précédent','Suivant','Pause','Lecture'],
    slides: {
      "home": "Sur l’écran d’accueil, ouvrez votre chapelet et consultez le nombre de dizaines priées.",
      "remote": "Pilotez le chapelet avec le pavé tactile ou les flèches du téléphone.",
      "intentions-editor": "Rédigez une intention de prière et modifiez son texte sur votre téléphone.",
      "intention-schedule": "Choisissez une durée ou saisissez les dates. Les intentions expirées restent signalées.",
      "prayer-wallpapers": "Associez une image à un groupe de mystères et choisissez une image par dizaine.",
      "downloads": "Ignorez ces contenus et retrouvez-les dans Mises à jour et données. Le micrologiciel se télécharge séparément à l’installation.",
      "mystery-pack": "Installez le pack sur la carte SD. Quatre images d’ouverture introduisent les 20 mystères du rosaire.",
      "files": "Recherchez des fichiers dans la mémoire interne et sur la carte SD et gérez vos images.",
      "backup": "Sauvegardez vos données et choisissez une sauvegarde à restaurer si nécessaire.",
      "connection": "Connectez-vous par Bluetooth ou choisissez un chapelet déjà associé.",
      "usb-connect": "Android · Sur l’écran d’accueil, choisissez la connexion USB, même si le Bluetooth est actif. Après autorisation, la barre d’état indique « Connexion USB active ». Actualisez les données ou transférez les intentions, les réglages et l’historique par câble.",
      "usb-board": "Android · Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Pour un appareil neuf. Choisissez l’orientation. Toutes les données internes seront remplacées. Pour un chapelet déjà configuré, utilisez les mises à jour.",
      history: 'Retrouvez dans l’historique les mystères médités chaque jour.',
      device: 'Suivez en direct le grain où vous en êtes.',
      statistics: 'Comparez le temps consacré à la prière au fil des semaines.',
      photo: 'Prenez une photo avec l’appareil photo ou choisissez une image dans vos photos et envoyez-la au chapelet comme fond d’écran.',
      wallpaper: 'Parcourez la galerie et faites défiler votre sélection avant l’envoi.',
      card: 'Sur les appareils avec carte SD, activez les images de votre choix et gardez les autres dans les archives.',
      wifi: 'Touchez le chapelet pour ouvrir la vue en direct. Sur les appareils compatibles, vous pouvez aussi activer le Wi-Fi ici.',
      overview: 'Vérifiez la batterie et suivez votre prière en direct.',
      upload: 'Choisissez un fichier pour envoyer votre propre photo ou sélectionnez une image de la galerie.',
      intentions: "Choisissez une durée à partir d’aujourd’hui ou saisissez les dates. Les intentions expirées restent signalées et modifiables dans le tableau de bord. Vous pouvez supprimer plusieurs intentions à la fois.",
      settings: 'Réglez la luminosité de l’écran, le volume et les sons de notification. Appuyez sur ▶ pour écouter le thème sonore choisi dans le navigateur.',
      'history-editor': 'Filtrez l’historique et rectifiez la date, l’heure ou le mystère d’une entrée.',
      'intention-editor': 'Rédigez une intention et vérifiez son apparence sur l’écran du chapelet grâce à l’aperçu.',
      prayers: 'Dans « Mystères individuels », choisissez l’image de début puis les images I à V. Si le pack SD est actif, ses images s’affichent.',
      avg: 'Découvrez les mystères que vous méditez le plus souvent et la durée moyenne de votre chapelet.'
    }
  },
  es: {
    assistant: {
      "heading": "El Skill de Smart Rosary",
      "intro": "Smart Rosary tiene su propio skill de IA. Añádelo a tu asistente, por ejemplo ChatGPT, Claude o Google Gemini.",
      "access": "Con WebMCP en el navegador, tu asistente puede programar intenciones, ajustar opciones, mostrar copias en la SD y usar los botones o la pantalla táctil del rosario. Codex puede usar el puente MCP local. Tú confirmas cada cambio.",
      "preview": "Cómo usar el skill en ChatGPT",
      "illustration": "Vistas de ejemplo · El diseño y el icono pueden variar según la aplicación.",
      "list": "En Habilidades puedes comprobar si Smart Rosary está activo.",
      "chat": "Escribe @ en el chat y elige Smart Rosary para hacer tu pregunta.",
      "claude": "Activa Smart Rosary en la lista de habilidades de Claude.",
      "gemini": "Selecciona la habilidad Smart Rosary importada en Gemini para hacer tu pregunta.",
      "download": "Descargar el skill (ZIP)",
      "link": "Guía de configuración y ejemplos",
      "example": "Ejemplo de conversación con IA",
      "question": "Redacta una intención breve por las personas que se sienten solas para el segundo misterio gozoso, del 1 al 31 de mayo de 2027.",
      "title": "Por las personas que están solas",
      "answer": "María, así como visitaste a Isabel, ayúdanos hoy a acercarnos a alguien que anhela compañía.",
      "part": "Gozosos · II",
      "period": "1–31 de mayo de 2027"
    },
    title: 'Tu rosario en el navegador',
    body: 'Conecta el rosario por Bluetooth o, en modelos compatibles, por USB desde el ordenador. Toca «Permitir» a la izquierda en el rosario. Usa Chrome en el ordenador o en Android y Bluefy en el iPhone o el iPad. Tras autorizar Bluetooth, puedes gestionar el rosario por Wi-Fi en modelos compatibles a partir del firmware 2.19.',
    open: 'Abrir el panel',
    controls: ['Anterior','Siguiente','Pausa','Reproducir'],
    slides: {
      "home": "Abre tu rosario en la pantalla de inicio y consulta cuántas decenas has rezado.",
      "remote": "Controla el rosario desde el móvil con el panel táctil o las flechas.",
      "intentions-editor": "Escribe una intención de oración y edita el texto desde el móvil.",
      "intention-schedule": "Elige una duración o introduce las fechas. Las intenciones vencidas siguen marcadas.",
      "prayer-wallpapers": "Asigna una imagen a un grupo de misterios y elige otras para cada decena.",
      "downloads": "Omite el contenido opcional y descárgalo cuando lo necesites en Actualizaciones y datos. El firmware se descarga por separado al instalarlo.",
      "mystery-pack": "Instala el paquete en la tarjeta SD. Cuatro imágenes iniciales presentan los 20 misterios del rosario.",
      "files": "Busca archivos en la memoria interna y en la tarjeta SD y gestiona tus imágenes.",
      "backup": "Crea una copia de seguridad y elige una copia anterior para restaurar tus datos.",
      "connection": "Conéctate por Bluetooth o elige un rosario que ya hayas vinculado.",
      "usb-connect": "Android · En la pantalla de inicio elige la conexión USB, incluso si tienes Bluetooth activo. Tras confirmarla, la barra de estado muestra «Conectado por USB». Actualiza los datos o transfiere intenciones, ajustes e historial por cable.",
      "usb-board": "Android · Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Solo para un dispositivo nuevo. Elige la orientación. Se sustituirán todos los datos internos. Para un rosario ya configurado, usa las actualizaciones.",
      history: 'Consulta en el historial qué misterios has rezado cada día.',
      device: 'Sigue en directo la cuenta del rosario en la que estás.',
      statistics: 'Compara el tiempo que has dedicado a la oración en las últimas semanas.',
      photo: 'Haz una foto con la cámara o elige una de tus fotos y súbela al rosario como fondo de pantalla.',
      wallpaper: 'Busca en la galería y desliza el dedo para revisar las imágenes seleccionadas antes de enviarlas.',
      card: 'En dispositivos con tarjeta SD puedes activar algunas imágenes y dejar las demás en el archivo.',
      wifi: 'Toca el rosario para abrir la vista en directo. En dispositivos compatibles también puedes activar la wifi aquí.',
      overview: 'Comprueba la batería y sigue tu oración en directo.',
      upload: 'Selecciona un archivo para subir tu propia foto o elige una imagen de la galería.',
      intentions: "Elige una duración desde hoy o introduce las fechas a mano. Las intenciones vencidas siguen marcadas y editables en el panel. Puedes eliminar varias intenciones a la vez.",
      settings: 'Ajusta el brillo de la pantalla, el volumen y los sonidos de aviso. Pulsa ▶ para escuchar el tema elegido en el navegador.',
      'history-editor': 'Filtra el historial y corrige la fecha, la hora o el misterio de una entrada.',
      'intention-editor': 'Escribe tu propia intención y comprueba en la vista previa cómo se verá en el rosario.',
      prayers: 'En «Misterios individuales», elige la imagen de inicio y las imágenes I–V. Si el paquete SD está activo, verás sus imágenes.',
      avg: 'Descubre qué misterios rezas con más frecuencia y cuánto tardas de media en rezar el rosario.'
    }
  },
  pt: {
    assistant: {
      "heading": "O Skill do Smart Rosary",
      "intro": "O Smart Rosary tem o seu próprio skill de IA. Adiciona-o ao teu assistente, como o ChatGPT, o Claude ou o Google Gemini.",
      "access": "Com WebMCP no navegador, o assistente pode agendar intenções, ajustar definições, mostrar cópias no cartão SD e usar os botões ou o ecrã tátil do terço. O Codex pode usar a ponte MCP local. Confirmas cada alteração.",
      "preview": "Como usar o skill no ChatGPT",
      "illustration": "Exemplos ilustrativos · O aspeto e o ícone podem variar conforme a aplicação.",
      "list": "Em Competências, verifica se o Smart Rosary está ativo.",
      "chat": "Escreve @ na conversa e seleciona Smart Rosary para fazeres a tua pergunta.",
      "claude": "Ativa o Smart Rosary na lista de competências do Claude.",
      "gemini": "Seleciona a competência Smart Rosary importada no Gemini para fazeres a tua pergunta.",
      "download": "Descarregar o skill (ZIP)",
      "link": "Configuração e exemplos de perguntas",
      "example": "Exemplo de conversa com IA",
      "question": "Escreve uma intenção breve pelas pessoas que se sentem sós, para o segundo mistério gozoso, de 1 a 31 de maio de 2027.",
      "title": "Pelas pessoas que estão sós",
      "answer": "Maria, tal como visitaste Isabel, ajuda-nos hoje a ir ao encontro de alguém que anseia por companhia.",
      "part": "Gozosos · II",
      "period": "1–31 de maio de 2027"
    },
    title: 'O seu terço no navegador',
    body: 'Ligue o terço por Bluetooth ou, nos modelos compatíveis, por USB no computador. Toque em «Permitir» à esquerda no ecrã do terço. Use o Chrome no computador ou em Android e o Bluefy no iPhone ou iPad. Após autorizar o Bluetooth, pode gerir o terço por Wi-Fi nos modelos compatíveis com firmware 2.19 ou posterior.',
    open: 'Abrir o painel',
    controls: ['Anterior','Seguinte','Pausa','Reproduzir'],
    slides: {
      "home": "Abra o terço no ecrã inicial e veja quantas dezenas já rezou.",
      "remote": "Controle o terço com o painel tátil ou as setas do telemóvel.",
      "intentions-editor": "Escreva uma intenção de oração e edite o texto no telemóvel.",
      "intention-schedule": "Escolha uma duração ou introduza as datas. As intenções expiradas ficam assinaladas.",
      "prayer-wallpapers": "Associe uma imagem a um grupo de mistérios e escolha outras para cada dezena.",
      "downloads": "Ignora os conteúdos opcionais e transfere-os mais tarde em Atualizações e dados. O firmware é transferido à parte durante a instalação.",
      "mystery-pack": "Instale o pacote no cartão SD. Quatro imagens iniciais apresentam os 20 mistérios do rosário.",
      "files": "Pesquise ficheiros na memória interna e no cartão SD e faça a gestão das suas imagens.",
      "backup": "Crie uma cópia de segurança e escolha uma cópia anterior para restaurar os dados.",
      "connection": "Ligue-se por Bluetooth ou escolha um terço já emparelhado.",
      "usb-connect": "Android · No ecrã inicial escolhe a ligação USB, mesmo com Bluetooth ativo. Após a confirmação, a barra de estado mostra «Ligação USB ativa». Atualiza os dados ou transfere intenções, definições e histórico pelo cabo.",
      "usb-board": "Android · Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Apenas para um dispositivo novo. Escolha a orientação. Todos os dados internos serão substituídos. Para um rosário já configurado, utilize as atualizações.",
      history: 'Consulte no histórico os mistérios que rezou em cada dia.',
      device: 'Acompanhe em direto em que conta do terço está.',
      statistics: 'Compare o tempo que dedicou à oração nas últimas semanas.',
      photo: 'Tire uma fotografia com a câmara ou escolha uma das suas fotografias e envie-a para o terço como fundo de ecrã.',
      wallpaper: 'Pesquise na galeria e deslize o dedo para rever as imagens selecionadas antes de as enviar.',
      card: 'Nos dispositivos com cartão SD, ative as imagens que quiser e guarde as outras no arquivo.',
      wifi: 'Toque no terço para abrir a vista em direto. Nos dispositivos compatíveis também pode ativar o Wi-Fi aqui.',
      overview: 'Verifique a bateria e acompanhe a oração em direto.',
      upload: 'Selecione um ficheiro para enviar uma fotografia sua ou escolha uma imagem da galeria.',
      intentions: "Escolha uma duração a partir de hoje ou introduza as datas à mão. As intenções expiradas continuam assinaladas e editáveis no painel. Pode eliminar várias intenções de uma vez.",
      settings: 'Ajuste o brilho do ecrã, o volume e os sons de aviso. Prima ▶ para ouvir o tema escolhido no navegador.',
      'history-editor': 'Filtre o histórico e corrija a data, a hora ou o mistério de um registo.',
      'intention-editor': 'Escreva a sua intenção e veja na pré-visualização como ficará no ecrã do terço.',
      prayers: 'Em «Mistérios individuais», escolha a imagem de início e as imagens I a V. Se o pacote SD estiver ativo, verá as imagens do pacote.',
      avg: 'Descubra que mistérios reza com mais frequência e quanto tempo demora, em média, a rezar o terço.'
    }
  }
};

export function featureTours(dialog: HTMLDialogElement) {
  assistantExamples(copy);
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
    const isRosary = root.id === 'rosary-tour';
    const isHome = root.id === 'automation-tour';
    const examples = ['light','reminder','battery'] as const;
    const views = isHome ? examples : isRosary ? rosaryScreens : !isApp ? dashboard
      : root.classList.contains('app-gallery') ? companionViews : app;
    const frames = root.querySelector<HTMLElement>('.sr-frames')!;
    const initial = frames.querySelectorAll<HTMLButtonElement>('button');
    // Keep each screenshot on its own element, as in the header portraits.
    const first = trio(0,views.length);
    const cards = views.map((view,i) => {
      const button = initial[first.indexOf(i)] ?? document.createElement('button');
      if (!button.parentElement) {
        button.type = 'button';
        button.dataset.slot = 'back';
        button.append(new Image());
        frames.append(button);
      }
      const img = button.querySelector('img')!;
      return {view,button,img};
    });
    const thumbnails = new Map<number, HTMLImageElement>();
    if (isApp && root.classList.contains('app-gallery')) {
      const strip = document.createElement('div');
      strip.className = 'sr-app-examples';
      for (const i of [1,2,5,8,11,14]) {
        const button = document.createElement('button');
        const image = new Image(550,1143);
        image.loading='lazy';
        thumbnails.set(i,image);
        button.type='button';
        button.append(image);
        button.onclick=()=>{
          active=image;
          show(image);
          dialog.showModal();
          schedule();
        };
        strip.append(button);
      }
      document.querySelector('.changelog')?.after(strip);
    }
    const caption = root.querySelector<HTMLElement>('.sr-tour-caption')!;
    const counter = root.querySelector<HTMLElement>('output')!;
    const back = root.querySelector<HTMLButtonElement>('[data-back]')!;
    const play = root.querySelector<HTMLButtonElement>('[data-play]')!;
    const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
    let index = 0;
    let requested = 0;
    let generation = 0;
    let lang: Locale = 'en';
    let published = '';
    let nearTour = false;
    const ready = new Set<string>();
    const pendingSets = new Set<string>();
    async function preparePortraits(language: Locale) {
      if (!published || !nearTour || ready.has(language) || pendingSets.has(language)) return;
      pendingSets.add(language);
      try {
        // Keep navigation and zoom on the local set until all twelve screens decode.
        await Promise.all(rosaryScreens.map(async view => {
          const image = new Image();
          image.src = portraitUrl(language,view,published);
          await image.decode();
          if (image.naturalWidth !== 368 || image.naturalHeight !== 448) throw Error(view);
        }));
        ready.add(language);
        if (lang === language) refresh();
      } catch {
        // A missing screen or an incomplete deployment leaves the local tour intact.
      } finally {
        pendingSets.delete(language);
      }
    }
    let visible = false;
    let paused = !!reduced?.matches;
    let timer: number | undefined;
    function schedule() {
      window.clearTimeout(timer);
      if (!visible || paused || document.hidden || dialog.open || root.querySelector('.sr-frames:focus-within')) return;
      timer = window.setTimeout(() => step(1), 8000);
    }
    const wrap = (i: number) => (i + views.length) % views.length;
    const deviceCopy = () => rosaryCopy[lang as keyof typeof rosaryCopy] ?? rosaryCopy.en;
    const home = () => automationCopy[lang as keyof typeof automationCopy] ?? automationCopy.en;
    const label = (view:typeof views[number]) => {
      const t=home();
      return ({...copy[lang]!.slides,...deviceCopy().slides, light:t[6],reminder:t[8],battery:t[10]})[view];
    };
    function load(i: number) {
      const {view,img} = cards[i]!;
      const mode = document.documentElement.dataset.srTheme === 'dark' ? 'dark' : 'light';
      const src = isRosary ? (ready.has(lang) ? portraitUrl(lang,view,published)
        : 'design/rosary/'+lang+'-'+view+'.webp')
        : 'design/'+(isHome ? 'automations' : isApp ? 'companion' : 'dashboard')+'/'+lang+'-'+mode+'-'+view+'.webp';
      if (img.getAttribute('src') !== src) img.src = src;
      img.alt = label(view);
      return img;
    }
    function preloadNext() {
      if (!visible || paused || document.hidden) return;
      for (const i of trio(wrap(index+1),views.length)) {
        if (cards[i]!.button.inert) load(i).loading = 'eager';
      }
    }
    function render() {
      const t = copy[lang]!;
      for (const [i,image] of thumbnails) {
        const source = load(i);
        image.src=source.src;
        image.alt=source.alt;
        image.title=source.alt;
      }
      const [prev,forward,pause,resume] = t.controls;
      if (isRosary) {
        const device = deviceCopy();
        document.querySelector('#rosary-heading')!.textContent = device.title;
        document.querySelector('#rosary-copy')!.textContent = device.body;
        const link = document.querySelector<HTMLAnchorElement>('#rosary-action')!;
        link.textContent = device.open;
        link.search = '?lang='+lang+'&device=esp32-s3-touch-amoled-1-8-portrait';
      } else if (isHome) {
        const words=home();
        const separator = lang === 'fr' ? ' : ' : ': ';
        document.querySelector('#automation-title')!.textContent = words[5]+separator+words[6+2*index]!;
        document.querySelector('#automation-copy')!.textContent=words[7+2*index]!;
        const element=document.querySelector<HTMLAnchorElement>('#automation-link')!;
        element.href='https://drlechk.github.io/smartrosary-ha/'+lang+'.html#'+examples[index];
        element.textContent=words[12];
      } else if (!isApp) {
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
      caption.textContent = label(views[index]!);
      counter.textContent = (index+1)+' / '+views.length;
      const positions = trio(index,views.length);
      cards.forEach(({button},i) => {
        const slot = ['center','left','right'][positions.indexOf(i)] ?? 'back';
        if (slot !== 'back') {
          const img = load(i);
          if (active === img && dialog.open) show(img);
        }
        // Park the next hidden screens on the side they will enter from.
        if (slot === 'back') {
          const ahead = wrap(i - index);
          button.dataset.wing = ahead <= views.length / 2 ? 'right' : 'left';
        }
        button.dataset.slot = slot;
        button.inert = slot === 'back';
        button.setAttribute('aria-current',String(slot === 'center'));
      });
      preloadNext();
      schedule();
    }
    async function step(delta: number) {
      window.clearTimeout(timer);
      const token = ++generation;
      const target = requested = wrap(requested+delta);
      // Decode the new trio before changing position. Ignore stale loads when
      // the visitor taps repeatedly, changes language or opens the zoom view.
      const pending = trio(target,views.length).map(load).filter(img => !img.complete && img.decode);
      if (pending.length) {
        await Promise.all(pending.map(img => {
          img.loading = 'eager';
          return img.decode().catch(() => undefined);
        }));
      }
      if (token !== generation) return;
      index = target;
      render();
      if (!reduced?.matches) {
        caption.getAnimations?.().forEach(animation => animation.cancel());
        caption.animate?.([{opacity:0},{opacity:1}], {duration:480,easing:'ease'});
      }
    }
    function refresh() {
      ++generation;
      requested = index;
      render();
    }
    back.onclick = () => step(-1);
    next.onclick = () => step(1);
    play.onclick = () => { paused = !paused; refresh(); };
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
    cards.forEach(({img,button}) => {
      button.onclick = () => {
        ++generation;
        requested = index;
        active = img;
        dialog.classList.toggle('sr-wide', !isApp && !isRosary);
        dialog.classList.toggle('sr-device-zoom',isRosary);
        show(img);
        dialog.showModal();
        schedule();
      };
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = !!entry?.isIntersecting;
        preloadNext();
        schedule();
      }).observe(root);
    }
    root.addEventListener('focusin',schedule);
    root.addEventListener('focusout',() => queueMicrotask(schedule));
    dialog.addEventListener('close',schedule);
    document.addEventListener('visibilitychange',schedule);
    document.addEventListener('sr-theme',refresh);
    reduced?.addEventListener?.('change',() => {paused = !!reduced.matches;refresh();});
    translated(value => {
      lang = copy[value] ? value : 'en';
      refresh();
      if (isRosary) void preparePortraits(lang);
    });
    if (isRosary && location.origin === 'https://drlechk.github.io' && typeof window.fetch === 'function') {
      const label = document.querySelector('#rosary-version');
      if (!label) continue;
      void publishedVersion().then(version => {
        if (!version) return;
        label.textContent = published = version;
        void preparePortraits(lang);
      });
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
          if (!entries.some(entry => entry.isIntersecting)) return;
          observer.disconnect();
          nearTour = true;
          void preparePortraits(lang);
        }, {rootMargin:'600px'});
        observer.observe(root);
      } else nearTour = true;
    }
  }
}
