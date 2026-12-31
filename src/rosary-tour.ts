// Device screens are rendered by LVGL. The firmware uses the same OLED colors in both site themes.
export const rosaryScreens = [
  'mysteries', 'parts1', 'scheduledIntention',
  'decade', 'peace', 'mercy',
  'menu', 'statsHistory', 'menuSettings', 'quick', 'quickBrightness', 'gallery',
  'theme', 'touch', 'sd'
] as const;

export const rosaryCopy = {
  "de": {
    "title": "Ein Blick auf den Rosary",
    "body": "Wähle ein Geheimnis, lies dein Anliegen und schau im Verlauf nach, was du schon gebetet hast. Hier siehst du die neue Oberfläche auf dem rechteckigen Rosary.",
    "open": "Zum Gerätehandbuch",
    "slides": {
      "mysteries": "Wähle die Geheimnisse für dein Gebet. Weitere Gebete findest du beim Scrollen.",
      "parts1": "Beginne von vorn oder steige direkt bei einem der fünf Geheimnisse ein.",
      "scheduledIntention": "Tippe unter „Weitere Gebete“ auf „Anliegen (Auto)“. Der vollständige Text des geplanten Anliegens öffnet sich direkt. Wische nach oben, um weiterzulesen.",
      "decade": "Beim Beten leuchten die Perlen nacheinander auf. So siehst du, wie weit du im Gesätz bist.",
      "peace": "Bei der Friedenskrone aus Međugorje folgen die Perlen den sieben Gebetsgruppen.",
      "mercy": "Die Barmherzigkeitskorone betest du vor dem Bild des Barmherzigen Jesus. Die hellen Perlen zeigen deinen Fortschritt.",
      "menu": "Vom Gebetsbildschirm führt ein Wisch nach oben zum Menü.",
      "statsHistory": "Die Balken zeigen dir, was du an den einzelnen Tagen gebetet hast.",
      "menuSettings": "Öffne die Einstellungen für Anzeige, Ton oder Energie und passe den Rosary an deinen Alltag an.",
      "quick": "Ziehe auf dem Gebetsbildschirm den oberen Griff herunter. Ziehe direkt am Kreis oder tippe ihn für einen größeren Regler an. Je nach Modell kannst du Ton, Hinweistöne, Vorlesen oder Vibration umschalten. Wische zum Schließen nach oben.",
      "quickBrightness": "Der Regler zeigt 0 bis 100 %. Bei 0 % bleiben 10 % Displayhelligkeit erhalten, damit du den Bildschirm noch siehst. Wische nach rechts, um zurückzukehren.",
      "gallery": "Tippe auf „Hintergrund“. Blättere seitlich oder ziehe den Seitenregler. Tippe auf das gewünschte Bild oder wische nach oben, um das bisherige Bild zu behalten.",
      "theme": "Höre dir die installierten Klangthemen an, bevor du eines auswählst.",
      "touch": "Kalibriere den Touchscreen, wenn er auf Berührungen ungenau reagiert.",
      "sd": "Prüfe den freien Platz auf deiner microSD-Karte und verwalte sie direkt am Rosary."
    }
  },
  "en": {
    "title": "Explore the Rosary",
    "body": "Choose a mystery, read your intention and check what you’ve already prayed. See the new interface on the rectangular Rosary.",
    "open": "Open the device guide",
    "slides": {
      "mysteries": "Choose a set of mysteries. Scroll down to find other prayers.",
      "parts1": "Start at the beginning or go straight to one of the five mysteries.",
      "scheduledIntention": "Under “More prayers”, tap “Intention (Auto)” to open the full text of the scheduled intention. Swipe up to read more.",
      "decade": "The beads light up as you pray, showing your progress through the decade.",
      "peace": "For the Peace Chaplet of Međugorje, the beads follow seven groups of prayers.",
      "mercy": "Pray the Divine Mercy Chaplet with the image of the Merciful Jesus. The lit beads show your progress.",
      "menu": "Swipe up from the prayer screen to open the menu.",
      "statsHistory": "The bars show which prayers you prayed each day.",
      "menuSettings": "Adjust the display, sound and power settings to suit your routine.",
      "quick": "On the prayer screen, pull the top grip down. Drag a circle to adjust the value or tap it for a larger slider. Depending on the model you can toggle sound, cues, reading or vibration. Swipe up to close.",
      "quickBrightness": "The slider shows 0–100%. At 0% the panel still runs at 10% so the screen remains visible. Swipe right to go back.",
      "gallery": "Tap Background. Swipe sideways or drag the page slider. Tap a thumbnail to choose it or swipe up to leave the picture unchanged.",
      "theme": "Listen to the installed sound themes before choosing one.",
      "touch": "Calibrate the touchscreen if it stops responding accurately to taps.",
      "sd": "Check the free space on your microSD card and manage it on the Rosary."
    }
  },
  "pl": {
    "title": "Zobacz, jak działa różaniec",
    "body": "Wybierz tajemnicę, przeczytaj intencję i sprawdź w historii, co już udało Ci się odmówić. Tak wygląda nowy interfejs prostokątnego różańca.",
    "open": "Otwórz instrukcję urządzenia",
    "slides": {
      "mysteries": "Wybierz część różańca. Przewiń w dół, aby zobaczyć inne modlitwy.",
      "parts1": "Zacznij od początku lub przejdź od razu do jednej z pięciu tajemnic.",
      "scheduledIntention": "W sekcji „Inne modlitwy” dotknij „Intencja (Auto)”. Od razu otworzy się pełny tekst zaplanowanej intencji. Przesuń palcem w górę, aby czytać dalej.",
      "decade": "Podczas modlitwy zapalają się kolejne paciorki. Widzisz, w którym miejscu dziesiątki jesteś.",
      "peace": "W Koronce Pokoju z Medziugoria paciorki układają się w siedem grup modlitw.",
      "mercy": "Odmawiaj Koronkę do Miłosierdzia Bożego przed obrazem Jezusa Miłosiernego. Rozświetlone paciorki wskazują postęp modlitwy.",
      "menu": "Przesuń palcem w górę na ekranie modlitwy, aby otworzyć menu.",
      "statsHistory": "Słupki pokazują, jakie modlitwy były odmawiane w poszczególne dni.",
      "menuSettings": "Dostosuj ustawienia wyświetlacza, dźwięku i zasilania do swoich potrzeb.",
      "quick": "Na ekranie modlitwy pociągnij górny uchwyt w dół. Przesuń palcem po kole lub dotknij go, aby otworzyć duży suwak. Zależnie od modelu możesz włączyć dźwięk, sygnały, czytanie lub wibracje. Przesuń w górę, aby zamknąć.",
      "quickBrightness": "Suwak pokazuje 0–100%. Przy 0% ekran zachowuje jasność 10%, aby pozostał widoczny. Przesuń w prawo, aby wrócić.",
      "gallery": "Dotknij tła. Przesuwaj palcem na boki lub użyj suwaka stron. Dotknij miniatury, aby ją wybrać, albo przesuń w górę, aby zachować bieżące tło.",
      "theme": "Odsłuchaj zainstalowane motywy dźwiękowe i wybierz ulubiony.",
      "touch": "Skalibruj ekran dotykowy, jeśli przestanie precyzyjnie reagować na dotyk.",
      "sd": "Sprawdź ilość wolnego miejsca i zarządzaj kartą microSD na różańcu."
    }
  },
  "fr": {
    "title": "Découvrez le chapelet",
    "body": "Choisissez un mystère, lisez votre intention et retrouvez vos prières dans l’historique. Voici la nouvelle interface du chapelet rectangulaire.",
    "open": "Consulter le guide",
    "slides": {
      "mysteries": "Choisissez une série de mystères. Faites défiler pour découvrir les autres prières.",
      "parts1": "Commencez au début ou passez directement à l’un des cinq mystères.",
      "scheduledIntention": "Dans « Autres prières », touchez « Intention (Auto) » pour ouvrir directement le texte intégral de l’intention prévue. Balayez vers le haut pour poursuivre la lecture.",
      "decade": "Les grains s’illuminent au fil de la prière pour vous situer dans la dizaine.",
      "peace": "Pour le chapelet de la paix de Međugorje, les grains suivent les sept groupes de prières.",
      "mercy": "Priez le chapelet de la Divine Miséricorde devant l’image de Jésus miséricordieux. Les grains éclairés indiquent votre progression.",
      "menu": "Balayez l’écran de prière vers le haut pour ouvrir le menu.",
      "statsHistory": "Les barres indiquent les prières récitées chaque jour.",
      "menuSettings": "Adaptez l’affichage, le son et l’alimentation à vos habitudes.",
      "quick": "Sur l’écran de prière, tirez la poignée supérieure vers le bas. Faites glisser le doigt sur le cercle ou touchez-le pour agrandir le curseur. Selon le modèle, activez le son, les signaux, la lecture ou les vibrations. Balayez vers le haut pour fermer.",
      "quickBrightness": "Le curseur indique 0 à 100 %. À 0 %, l’écran conserve une luminosité de 10 % pour rester visible. Balayez vers la droite pour revenir.",
      "gallery": "Touchez le fond. Balayez de côté ou déplacez le curseur de page. Touchez une miniature pour la choisir ou balayez vers le haut pour conserver le fond actuel.",
      "theme": "Écoutez les thèmes sonores installés avant de faire votre choix.",
      "touch": "Étalonnez l’écran tactile si vos gestes deviennent imprécis.",
      "sd": "Vérifiez l’espace libre et gérez votre carte microSD sur le chapelet."
    }
  },
  "es": {
    "title": "Descubre el rosario",
    "body": "Elige un misterio, lee tu intención y consulta lo que ya has rezado. Así se ve la nueva interfaz del rosario rectangular.",
    "open": "Abrir el manual",
    "slides": {
      "mysteries": "Elige un grupo de misterios. Desplázate hacia abajo para ver otras oraciones.",
      "parts1": "Empieza desde el principio o ve directamente a uno de los cinco misterios.",
      "scheduledIntention": "En «Más oraciones», toca «Intención (Auto)» para abrir el texto completo de la intención programada. Desliza hacia arriba para seguir leyendo.",
      "decade": "Las cuentas se iluminan al rezar para que sepas por dónde vas en la decena.",
      "peace": "En la Corona de la Paz de Međugorje, las cuentas siguen siete grupos de oraciones.",
      "mercy": "Reza la Coronilla de la Divina Misericordia ante la imagen de Jesús Misericordioso. Las cuentas iluminadas indican tu avance.",
      "menu": "Desliza hacia arriba en la pantalla de oración para abrir el menú.",
      "statsHistory": "Las barras muestran qué has rezado cada día.",
      "menuSettings": "Adapta la pantalla, el sonido y el consumo de energía a tu rutina.",
      "quick": "En la pantalla de oración, baja el tirador superior. Desliza el dedo sobre el círculo o tócalo para ampliar el control. Según el modelo, activa el sonido, los avisos, la lectura o la vibración. Desliza hacia arriba para cerrar.",
      "quickBrightness": "El control indica del 0 al 100 %. Al 0 %, la pantalla conserva un brillo del 10 % para seguir visible. Desliza hacia la derecha para volver.",
      "gallery": "Toca el fondo. Desliza hacia los lados o mueve el control de página. Toca una miniatura para elegirla o desliza hacia arriba para conservar el fondo actual.",
      "theme": "Escucha los temas de sonido instalados antes de elegir uno.",
      "touch": "Calibra la pantalla táctil si deja de responder con precisión.",
      "sd": "Consulta el espacio libre y gestiona la tarjeta microSD desde el rosario."
    }
  },
  "pt": {
    "title": "Conhece o rosário",
    "body": "Escolhe um mistério, lê a tua intenção e consulta o que já rezaste. Vê a nova interface do rosário retangular.",
    "open": "Abrir o manual",
    "slides": {
      "mysteries": "Escolhe um grupo de mistérios. Desliza para ver outras orações.",
      "parts1": "Começa do princípio ou passa diretamente a um dos cinco mistérios.",
      "scheduledIntention": "Em «Mais orações», toca em «Intenção (Auto)» para abrir diretamente o texto da intenção agendada. Desliza para cima para continuar a ler.",
      "decade": "As contas iluminam-se à medida que rezas e mostram em que ponto da dezena estás.",
      "peace": "Na Coroa da Paz de Međugorje, as contas acompanham os sete grupos de orações.",
      "mercy": "Reza o Terço da Divina Misericórdia diante da imagem de Jesus Misericordioso. As contas iluminadas mostram o teu progresso.",
      "menu": "Desliza para cima no ecrã de oração para abrir o menu.",
      "statsHistory": "As barras mostram o que rezaste em cada dia.",
      "menuSettings": "Ajusta o ecrã, o som e a energia à tua rotina.",
      "quick": "No ecrã de oração, puxe a pega superior para baixo. Deslize o dedo sobre o círculo ou toque para ampliar o controlo. Conforme o modelo, ative o som, os avisos, a leitura ou a vibração. Deslize para cima para fechar.",
      "quickBrightness": "O controlo indica 0 a 100 %. A 0 %, o ecrã mantém 10 % de brilho para continuar visível. Deslize para a direita para voltar.",
      "gallery": "Toque no fundo. Deslize para os lados ou mova o controlo de página. Toque numa miniatura para a escolher ou deslize para cima para manter o fundo atual.",
      "theme": "Ouve os temas sonoros instalados antes de escolher um.",
      "touch": "Calibra o ecrã tátil se deixar de responder com precisão.",
      "sd": "Consulta o espaço livre e gere o cartão microSD no rosário."
    }
  }
} as const;

// Preserve two firmware digits, including trailing zeros such as 2.20 and 3.00.
export async function publishedVersion(): Promise<string | undefined> {
  try {
    const response = await fetch('/smartrosary-web-installer/manifest.json', {
      cache:'no-cache', signal:AbortSignal.timeout(6000)
    });
    if (!response.ok) return;
    const {version} = await response.json();
    if (typeof version === 'string' && /^v[1-9]\d*\.\d{2}$/.test(version)) return version.slice(1);
  } catch {
    // The static label remains available offline.
  }
}

export function portraitUrl(lang:string, view:string, version:string) {
  return '/smartrosary-howto/howto/screens/'+lang+'/portrait/'+view+'.webp?v='+version;
}
