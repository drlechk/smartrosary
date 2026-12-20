// Device screens are rendered by LVGL. The firmware uses the same OLED colors in both site themes.
export const rosaryScreens = [
  'mysteries', 'parts1', 'scheduledIntention',
  'menu', 'statsHistory', 'menuSettings',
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
      "scheduledIntention": "Bei „Anliegen (Auto)“ siehst du vor dem Beten, welches Anliegen und welches Geheimnis heute anstehen.",
      "menu": "Vom Gebetsbildschirm führt ein Wisch nach oben zum Menü.",
      "statsHistory": "Die Balken zeigen dir, was du an den einzelnen Tagen gebetet hast.",
      "menuSettings": "Öffne die Einstellungen für Anzeige, Ton oder Energie und passe den Rosary an deinen Alltag an.",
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
      "scheduledIntention": "With automatic intentions, you can check today’s intention and mystery before you pray.",
      "menu": "Swipe up from the prayer screen to open the menu.",
      "statsHistory": "The bars show which prayers you prayed each day.",
      "menuSettings": "Adjust the display, sound and power settings to suit your routine.",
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
      "scheduledIntention": "Przed modlitwą sprawdź, jaką intencję i tajemnicę wybrał na dziś harmonogram.",
      "menu": "Przesuń palcem w górę na ekranie modlitwy, aby otworzyć menu.",
      "statsHistory": "Słupki pokazują, jakie modlitwy były odmawiane w poszczególne dni.",
      "menuSettings": "Dostosuj ustawienia wyświetlacza, dźwięku i zasilania do swoich potrzeb.",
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
      "scheduledIntention": "Vérifiez l’intention et le mystère prévus aujourd’hui avant de prier.",
      "menu": "Balayez l’écran de prière vers le haut pour ouvrir le menu.",
      "statsHistory": "Les barres indiquent les prières récitées chaque jour.",
      "menuSettings": "Adaptez l’affichage, le son et l’alimentation à vos habitudes.",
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
      "scheduledIntention": "Antes de rezar, comprueba la intención y el misterio previstos para hoy.",
      "menu": "Desliza hacia arriba en la pantalla de oración para abrir el menú.",
      "statsHistory": "Las barras muestran qué has rezado cada día.",
      "menuSettings": "Adapta la pantalla, el sonido y el consumo de energía a tu rutina.",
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
      "scheduledIntention": "Antes de rezar, confirma a intenção e o mistério previstos para hoje.",
      "menu": "Desliza para cima no ecrã de oração para abrir o menu.",
      "statsHistory": "As barras mostram o que rezaste em cada dia.",
      "menuSettings": "Ajusta o ecrã, o som e a energia à tua rotina.",
      "theme": "Ouve os temas sonoros instalados antes de escolher um.",
      "touch": "Calibra o ecrã tátil se deixar de responder com precisão.",
      "sd": "Consulta o espaço livre e gere o cartão microSD no rosário."
    }
  }
} as const;
