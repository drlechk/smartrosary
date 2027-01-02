// Generated from src/main.ts. Run npm run compile after editing.
"use strict";
(() => {
  // src/keywords.json
  var keywords_default = {
    en: "Digital Rosary, Electronic Rosary, Electric Rosary, Smart Rosary",
    de: "Digitaler Rosenkranz, Elektronischer Rosenkranz, Elektrischer Rosenkranz, Smarter Rosenkranz, Intelligenter Rosenkranz, Smart Rosary",
    pl: "R\xF3\u017Caniec cyfrowy, R\xF3\u017Caniec elektroniczny, R\xF3\u017Caniec elektryczny, R\xF3\u017Caniec inteligentny, Smart Rosary",
    fr: "Chapelet num\xE9rique, Chapelet \xE9lectronique, Chapelet \xE9lectrique, Chapelet intelligent, Smart Rosary",
    es: "Rosario digital, Rosario electr\xF3nico, Rosario el\xE9ctrico, Rosario inteligente, Smart Rosary",
    pt: "Ter\xE7o digital, Ter\xE7o eletr\xF3nico, Ter\xE7o el\xE9trico, Ter\xE7o inteligente, Smart Rosary"
  };

  // src/theme.ts
  var modes = {
    en: ["Light mode", "Dark mode"],
    pl: ["Tryb jasny", "Tryb ciemny"],
    de: ["Heller Modus", "Dunkler Modus"],
    fr: ["Mode clair", "Mode sombre"],
    es: ["Modo claro", "Modo oscuro"],
    pt: ["Modo claro", "Modo escuro"],
    it: ["Modalit\xE0 chiara", "Modalit\xE0 scura"],
    la: ["Modus clarus", "Modus obscurus"]
  };
  function locale() {
    const language = document.documentElement.lang.split("-")[0] ?? "";
    return Object.hasOwn(modes, language) ? language : "en";
  }
  function translated(render) {
    render(locale());
    new MutationObserver(() => render(locale())).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"]
    });
  }
  function enableTheme() {
    const root = document.documentElement;
    const previous = document.querySelector("#themeToggle");
    const button = document.querySelector("#sr-mode");
    if (!button) return;
    const preference = matchMedia("(prefers-color-scheme: dark)");
    const key = "dashboard-theme";
    let saved = null;
    try {
      saved = localStorage.getItem(key);
    } catch {
    }
    if (saved !== "light" && saved !== "dark") saved = null;
    let dark = false;
    function refreshLabel(lang) {
      if (!button) return;
      button.title = modes[lang][dark ? 0 : 1];
      button.setAttribute("aria-label", button.title);
      button.textContent = dark ? "\u2600" : "\u263E";
    }
    function apply() {
      dark = saved ? saved === "dark" : preference.matches;
      const mode = dark ? "dark" : "light";
      root.dataset.srTheme = mode;
      root.dataset.theme = mode;
      root.classList.toggle("theme-light", !dark);
      document.body.classList.toggle("theme-light", !dark);
      document.body.classList.toggle("dark", dark);
      refreshLabel(locale());
      document.dispatchEvent(new CustomEvent("sr-theme", { detail: mode }));
    }
    apply();
    previous?.setAttribute("hidden", "");
    button.hidden = false;
    translated(refreshLabel);
    button.addEventListener("click", () => {
      saved = dark ? "light" : "dark";
      try {
        localStorage.setItem(key, saved);
      } catch {
      }
      apply();
    });
    preference.addEventListener("change", () => {
      if (!saved) apply();
    });
  }

  // src/smart-home.ts
  var automationCopy = {
    "de": [
      "Zum Ger\xE4t",
      "Im Alltag",
      "Apps & Dashboard",
      "Smart Home",
      "Einrichten",
      "Automationen f\xFCr zu Hause",
      "Licht zum Gebet",
      "Erkennt Home Assistant das dritte lichtreiche Ges\xE4tz, stellt es die Abendlampe auf 35\u202F%.",
      "Erinnerung um 20 Uhr",
      "Fehlt heute der Abruf oder ein passender Eintrag zum Tagesanliegen, erscheint eine Erinnerung. Auf Wunsch spricht sie dein Echo.",
      "Akku unter 20 %",
      "Unterschreitet der Akku die Grenze, erinnert dich Home Assistant ans Aufladen.",
      "Vorlage ansehen"
    ],
    "en": [
      "The device",
      "Daily life",
      "Apps & dashboard",
      "Smart home",
      "Setup",
      "Home automations",
      "Prayer light",
      "When Home Assistant detects the third luminous mystery, it sets the evening lamp to 35%.",
      "8 pm reminder",
      "If today\u2019s sync or a matching entry for the daily intention is missing, a reminder appears. You can also have Echo announce it.",
      "Battery below 20%",
      "Home Assistant reminds you to charge your rosary when the battery drops below the threshold.",
      "View blueprint"
    ],
    "fr": [
      "Appareil",
      "Au quotidien",
      "Applications",
      "Domotique",
      "Installation",
      "Automatisations \xE0 la maison",
      "Lumi\xE8re de pri\xE8re",
      "Quand Home Assistant d\xE9tecte le troisi\xE8me myst\xE8re lumineux, la lampe du soir passe \xE0 35\u202F%.",
      "Rappel \xE0 20 h",
      "En l\u2019absence de synchronisation ou de pri\xE8re correspondant \xE0 l\u2019intention du jour, un rappel appara\xEEt. Echo peut aussi le lire.",
      "Batterie sous 20 %",
      "Home Assistant te rappelle de recharger ton chapelet d\xE8s que la batterie passe sous le seuil.",
      "Voir le mod\xE8le"
    ],
    "es": [
      "Dispositivo",
      "D\xEDa a d\xEDa",
      "Aplicaciones",
      "Casa inteligente",
      "Configuraci\xF3n",
      "Automatizaciones en casa",
      "Luz para rezar",
      "Cuando Home Assistant detecta el tercer misterio luminoso, ajusta la l\xE1mpara al 35\u202F%.",
      "Recordatorio a las 20:00",
      "Si faltan datos de hoy o un registro para la intenci\xF3n del d\xEDa, se muestra un aviso. Echo tambi\xE9n puede leerlo.",
      "Bater\xEDa por debajo del 20 %",
      "Home Assistant te recuerda cargar el rosario al bajar del l\xEDmite.",
      "Ver plantilla"
    ],
    "pl": [
      "Urz\u0105dzenie",
      "Na co dzie\u0144",
      "Aplikacje",
      "Inteligentny dom",
      "Konfiguracja",
      "Automatyzacje w domu",
      "\u015Awiat\u0142o do modlitwy",
      "Po wykryciu trzeciej tajemnicy \u015Bwiat\u0142a Home Assistant ustawia jasno\u015B\u0107 lampy na 35%.",
      "Przypomnienie o 20:00",
      "Je\u015Bli brakuje dzisiejszego odczytu lub wpisu pasuj\u0105cego do intencji dnia, pojawi si\u0119 przypomnienie. Mo\u017Ce je te\u017C odczyta\u0107 Echo.",
      "Bateria poni\u017Cej 20%",
      "Gdy poziom baterii spadnie poni\u017Cej progu, Home Assistant przypomni o \u0142adowaniu.",
      "Zobacz schemat"
    ],
    "pt": [
      "Dispositivo",
      "Dia a dia",
      "Aplica\xE7\xF5es",
      "Casa inteligente",
      "Configurar",
      "Automa\xE7\xF5es em casa",
      "Luz para rezar",
      "Quando o Home Assistant deteta o terceiro mist\xE9rio luminoso, ajusta o candeeiro para 35%.",
      "Lembrete \xE0s 20:00",
      "Se faltar uma leitura de hoje ou um registo para a inten\xE7\xE3o do dia, surge um lembrete. O Echo tamb\xE9m o pode ler.",
      "Bateria abaixo de 20%",
      "O Home Assistant lembra-te de carregar o ter\xE7o quando a bateria passa abaixo do limite.",
      "Ver modelo"
    ]
  };
  var copy = {
    de: ["F\xFCr Smart-Home-Fans", "Mit Home Assistant kann jedes Familienmitglied den eigenen Gebetsverlauf auf einer Karte sehen. Die Wochenbalken zeigen in Farbe, welche Geheimnisse ihr gebetet habt. Verbindet eure Rosenkr\xE4nze per Bluetooth und entscheidet gemeinsam, welche Karten ihr auf dem Familien-Dashboard zeigen m\xF6chtet.", "Smart Rosary \xFCber HACS einrichten", "Wanddisplay mit vier Gebetskarten und der Haussteuerung in Home Assistant"],
    en: ["For smart home enthusiasts", "With Home Assistant, each family member can see their prayer history on a separate card. The weekly bars show the mysteries each person prayed in different colors. Pair each rosary via Bluetooth and choose together which cards to share on your family dashboard.", "Set up Smart Rosary with HACS", "Wall display with four prayer cards and home controls in Home Assistant"],
    pl: ["Dla mi\u0142o\u015Bnik\xF3w inteligentnego domu", "W Home Assistant ka\u017Cdy cz\u0142onek rodziny mo\u017Ce zobaczy\u0107 histori\u0119 swojej modlitwy na osobnej karcie. Kolorowe s\u0142upki na wykresie tygodniowym pokazuj\u0105 odm\xF3wione tajemnice. Po\u0142\u0105czcie r\xF3\u017Ca\u0144ce przez Bluetooth i wsp\xF3lnie wybierzcie karty do rodzinnego panelu.", "Skonfiguruj Smart Rosary przez HACS", "Panel \u015Bcienny z czterema kartami modlitwy i sterowaniem domem w Home Assistant"],
    fr: ["Pour les passionn\xE9s de domotique", "Avec Home Assistant, chacun peut consulter son historique de pri\xE8re sur une carte. Les barres color\xE9es de la semaine indiquent les myst\xE8res pri\xE9s par chacun. Associez vos chapelets en Bluetooth et choisissez ensemble les cartes \xE0 afficher sur le tableau de bord familial.", "Configurer Smart Rosary avec HACS", "\xC9cran mural avec quatre cartes de pri\xE8re et les commandes de la maison dans Home Assistant"],
    es: ["Para los amantes de la dom\xF3tica", "Con Home Assistant, cada miembro de la familia puede ver su historial de oraci\xF3n en una tarjeta. Las barras de colores de la semana muestran los misterios que ha rezado cada uno. Vinculad los rosarios por Bluetooth y elegid juntos qu\xE9 tarjetas compartir en el panel familiar.", "Configurar Smart Rosary con HACS", "Panel de pared con cuatro tarjetas de oraci\xF3n y controles de la casa en Home Assistant"],
    pt: ["Para quem gosta de dom\xF3tica", "Com o Home Assistant, cada familiar pode ver o seu hist\xF3rico de ora\xE7\xE3o num cart\xE3o. As barras coloridas da semana mostram os mist\xE9rios que cada pessoa rezou. Liguem os ter\xE7os por Bluetooth e escolham em conjunto os cart\xF5es a mostrar no painel da fam\xEDlia.", "Configurar o Smart Rosary com HACS", "Painel de parede com quatro cart\xF5es de ora\xE7\xE3o e controlos da casa no Home Assistant"]
  };
  function smartHome() {
    const section = document.querySelector("#smart-home");
    if (!section) return;
    const code = locale();
    const lang = code === "la" || code === "it" ? "en" : code;
    const labels3 = automationCopy[lang];
    document.querySelectorAll(".sr-chapters a").forEach((a, i) => a.textContent = labels3[i]);
    const [title, body, label, alt] = copy[lang];
    section.querySelector("h2").textContent = title;
    section.querySelector("p").textContent = body;
    const guide = section.querySelector(".sr-home-guide");
    guide.href = "https://drlechk.github.io/smartrosary-ha/" + lang + ".html";
    guide.querySelector("span").textContent = label;
    const screen = section.querySelector(".sr-panel-screen");
    const theme = document.documentElement.dataset.srTheme === "dark" ? "dark" : "light";
    screen.alt = alt;
    screen.src = "design/home-assistant/" + lang + "-" + theme + ".webp";
    section.querySelector(".sr-panel").href = screen.getAttribute("src");
  }
  document.addEventListener("sr-theme", smartHome);

  // src/disclosure.ts
  var copy2 = {
    de: ["KI", "Mit KI erstellte Illustration", "Fehlt deine Sprache?", "E-Mail-Adresse anzeigen", "Schlag uns deine Sprache auf GitHub vor."],
    en: ["AI", "AI-generated illustration", "Is your language missing?", "Show email address", "Suggest your language on GitHub."],
    fr: ["IA", "Illustration g\xE9n\xE9r\xE9e par IA", "Votre langue manque \xE0 la liste\xA0?", "Afficher l\u2019adresse e-mail", "Proposez votre langue sur GitHub."],
    es: ["IA", "Ilustraci\xF3n generada con IA", "\xBFFalta tu idioma?", "Mostrar direcci\xF3n de correo", "Prop\xF3n tu idioma en GitHub."],
    pt: ["IA", "Ilustra\xE7\xE3o gerada por IA", "Falta a tua l\xEDngua?", "Mostrar endere\xE7o de e-mail", "Sugere a tua l\xEDngua no GitHub."],
    pl: ["AI", "Ilustracja wygenerowana przez AI", "Brakuje Twojego j\u0119zyka?", "Poka\u017C adres e-mail", "Zaproponuj sw\xF3j j\u0119zyk na GitHubie."]
  };
  function initDisclosures() {
    translated((lang) => {
      const [badge, description, prompt, show, propose] = copy2[lang] ?? copy2.en;
      for (const mark of document.querySelectorAll(".sr-ai")) {
        mark.textContent = badge;
        mark.title = description;
        mark.setAttribute("aria-label", description);
      }
      const invitation = document.querySelector(".sr-language-request span");
      if (invitation) invitation.textContent = prompt;
      const proposal = document.querySelector(".sr-language-request a");
      if (proposal) proposal.textContent = propose;
      for (const button of document.querySelectorAll("button[data-show-email]")) {
        button.textContent = show;
      }
    });
    document.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest("[data-show-email], #iosContactLink");
      if (!target) return;
      const address = atob("ZHJsZWNoa28=") + "@" + atob("Z21haWwuY29t");
      if (target instanceof HTMLAnchorElement) {
        target.href = "mailto:" + address + "?subject=Smart%20Rosary%20iOS%20TestFlight";
        return;
      }
      const link = document.createElement("a");
      link.href = "mailto:" + address;
      link.textContent = address;
      link.className = "sr-email";
      target.replaceWith(link);
      link.focus({ preventScroll: true });
    });
  }

  // src/share-cards.ts
  var cards = {
    "de": {
      "image": "smartrosary-de-a0f0987509.jpg",
      "title": "Smart Rosary \u2013 Digitaler Rosenkranz",
      "message": "Smart Rosary f\xFChrt dich Perle f\xFCr Perle durch das Gebet. Das Ger\xE4t funktioniert auch ohne Smartphone. Hier findest du die kostenlose Software und die Anleitung.",
      "alt": "Smart Rosary und das Ringdiagramm zur Verteilung der Geheimnisse in der App im Dunkelmodus."
    },
    "en": {
      "image": "smartrosary-en-e1970dd01c.jpg",
      "title": "Smart Rosary \u2013 Digital rosary",
      "message": "Smart Rosary guides you through prayer, one bead at a time. It works without a phone. Get the free software and setup guide.",
      "alt": "Smart Rosary and the doughnut chart showing the breakdown of mysteries in the app in dark mode."
    },
    "pl": {
      "image": "smartrosary-pl-14823afbe1.jpg",
      "title": "Smart Rosary \u2013 Cyfrowy r\xF3\u017Caniec",
      "message": "Smart Rosary prowadzi Ci\u0119 przez modlitw\u0119, paciorek po paciorku. Dzia\u0142a r\xF3wnie\u017C bez telefonu. Pobierz bezp\u0142atne oprogramowanie i zobacz, jak je zainstalowa\u0107.",
      "alt": "Smart Rosary i wykres pier\u015Bcieniowy z podzia\u0142em tajemnic w aplikacji w trybie ciemnym."
    },
    "fr": {
      "image": "smartrosary-fr-3db2976c14.jpg",
      "title": "Smart Rosary \u2013 Chapelet num\xE9rique",
      "message": "Smart Rosary vous accompagne dans la pri\xE8re, grain apr\xE8s grain, m\xEAme sans t\xE9l\xE9phone. D\xE9couvrez le logiciel gratuit et le guide d\u2019installation.",
      "alt": "Smart Rosary et le diagramme en anneau de la r\xE9partition des myst\xE8res dans l\u2019application en mode sombre."
    },
    "es": {
      "image": "smartrosary-es-48c96c66c3.jpg",
      "title": "Smart Rosary \u2013 Rosario digital",
      "message": "Smart Rosary te acompa\xF1a en la oraci\xF3n, cuenta a cuenta, incluso sin tel\xE9fono. Descubre el software gratuito y la gu\xEDa de instalaci\xF3n.",
      "alt": "Smart Rosary y el gr\xE1fico de anillo con la distribuci\xF3n de los misterios en la aplicaci\xF3n en modo oscuro."
    },
    "pt": {
      "image": "smartrosary-pt-93546667fc.jpg",
      "title": "Smart Rosary \u2013 Ter\xE7o digital",
      "message": "O Smart Rosary acompanha a sua ora\xE7\xE3o, conta a conta, mesmo sem telem\xF3vel. Conhe\xE7a o software gratuito e o guia de instala\xE7\xE3o.",
      "alt": "Smart Rosary e o gr\xE1fico em anel com a distribui\xE7\xE3o dos mist\xE9rios na aplica\xE7\xE3o em modo escuro."
    }
  };

  // src/share.ts
  var labels = {
    de: {
      heading: "Teile Smart Rosary mit deinen Freunden",
      mail: "E-Mail",
      copy: "Link kopieren",
      more: "Weitere Apps",
      save: "Bild speichern",
      post: "Beitrag",
      story: "Story",
      caption: "Text kopieren",
      open: "Instagram \xF6ffnen",
      guide: "W\xE4hle ein Format und kopiere den Text. Teile das Bild \xFCber dein Ger\xE4t oder speichere es f\xFCr Instagram.",
      send: "Bild teilen",
      close: "Schlie\xDFen",
      done: "Kopiert",
      manual: "Bitte den markierten Text kopieren."
    },
    pl: {
      heading: "Podziel si\u0119 Smart Rosary ze znajomymi",
      mail: "E-mail",
      copy: "Kopiuj link",
      more: "Inne aplikacje",
      save: "Zapisz obraz",
      post: "Post",
      story: "Relacja",
      caption: "Kopiuj opis",
      open: "Otw\xF3rz Instagram",
      guide: "Wybierz format i skopiuj opis. Udost\u0119pnij obraz z urz\u0105dzenia lub zapisz go na Instagram.",
      send: "Udost\u0119pnij obraz",
      close: "Zamknij",
      done: "Skopiowano",
      manual: "Skopiuj zaznaczony tekst."
    },
    en: {
      heading: "Share Smart Rosary with your friends",
      mail: "Email",
      copy: "Copy link",
      more: "More apps",
      save: "Save image",
      post: "Post",
      story: "Story",
      caption: "Copy caption",
      open: "Open Instagram",
      guide: "Choose a format and copy the caption. Share the image from your device or save it for Instagram.",
      send: "Share image",
      close: "Close",
      done: "Copied",
      manual: "Copy the selected text."
    },
    fr: {
      heading: "Partagez Smart Rosary avec vos amis",
      mail: "E-mail",
      copy: "Copier le lien",
      more: "Autres applis",
      save: "Enregistrer l\u2019image",
      post: "Publication",
      story: "Story",
      caption: "Copier le texte",
      open: "Ouvrir Instagram",
      guide: "Choisissez le format et copiez le texte. Partagez l\u2019image depuis votre appareil ou enregistrez-la pour Instagram.",
      send: "Partager l\u2019image",
      close: "Fermer",
      done: "Copi\xE9",
      manual: "Copiez le texte s\xE9lectionn\xE9."
    },
    es: {
      heading: "Comparte Smart Rosary con tus amigos",
      mail: "Correo",
      copy: "Copiar enlace",
      more: "Otras apps",
      save: "Guardar imagen",
      post: "Publicaci\xF3n",
      story: "Historia",
      caption: "Copiar texto",
      open: "Abrir Instagram",
      guide: "Elige el formato y copia el texto. Comparte la imagen desde tu dispositivo o gu\xE1rdala para Instagram.",
      send: "Compartir imagen",
      close: "Cerrar",
      done: "Copiado",
      manual: "Copia el texto seleccionado."
    },
    pt: {
      heading: "Partilhe o Smart Rosary com os seus amigos",
      mail: "E-mail",
      copy: "Copiar liga\xE7\xE3o",
      more: "Outras apps",
      save: "Guardar imagem",
      post: "Publica\xE7\xE3o",
      story: "Hist\xF3ria",
      caption: "Copiar texto",
      open: "Abrir Instagram",
      guide: "Escolha o formato e copie o texto. Partilhe a imagem a partir do seu dispositivo ou guarde-a para o Instagram.",
      send: "Partilhar imagem",
      close: "Fechar",
      done: "Copiado",
      manual: "Copie o texto selecionado."
    }
  };
  var base = "https://drlechk.github.io/smartrosary/";
  function shareLinks(lang) {
    const { title, message } = cards[lang];
    const url = base + "wa/" + lang + "/";
    const text = message + "\n" + url;
    const query = (endpoint, params) => endpoint + "?" + new URLSearchParams(params).toString().replaceAll("+", "%20");
    return {
      whatsapp: query("https://wa.me/", { text }),
      facebook: query("https://www.facebook.com/sharer/sharer.php", { u: url }),
      pinterest: query("https://www.pinterest.com/pin/create/button/", {
        url,
        media: base + "design/share/pin-" + lang + ".jpg",
        description: message
      }),
      telegram: query("https://t.me/share/url", { url, text: message }),
      linkedin: query("https://www.linkedin.com/sharing/share-offsite/", { url }),
      threads: query("https://www.threads.com/intent/post", { text }),
      bluesky: query("https://bsky.app/intent/compose", { text }),
      x: query("https://x.com/intent/tweet", { url, text: message }),
      reddit: query("https://www.reddit.com/submit", { url, title }),
      email: query("mailto:", { subject: title, body: text })
    };
  }
  var filmEditions = [
    { path: "film/pl/with-quotes/", directPath: "wa/pl/film/z-cytatami/", label: "Z cytatami" },
    { path: "film/pl/without-quotes/", directPath: "wa/pl/film/bez-cytatow/", label: "Bez dodatkowych cytat\xF3w" }
  ];
  var filmCopy = {
    pl: ["M\xF3dlmy si\u0119.", "Wsz\u0119dzie.", "Obejrzyj film \u201EM\xF3dlmy si\u0119\u201D", "Udost\u0119pnij film przez WhatsApp"],
    de: ["Lasst uns beten.", "\xDCberall.", "Film ansehen", "\xDCber WhatsApp teilen"],
    en: ["Let us pray.", "Everywhere.", "Watch the film", "Share on WhatsApp"],
    fr: ["Prions.", "Partout.", "Voir le film", "Partager sur WhatsApp"],
    it: ["Preghiamo.", "Ovunque.", "Guarda il film", "Condividi su WhatsApp"],
    es: ["Oremos.", "En todas partes.", "Ver el v\xEDdeo", "Compartir por WhatsApp"],
    pt: ["Oremos.", "Em toda a parte.", "Ver o filme", "Partilhar no WhatsApp"]
  };
  function showFilms(links, locale2) {
    links.replaceChildren();
    links.hidden = locale2 === "la";
    if (locale2 === "la") return;
    links.lang = locale2;
    const [title, everywhere, action, share] = filmCopy[locale2];
    const heading = document.createElement("h3");
    const secondLine = document.createElement("em");
    secondLine.textContent = everywhere;
    heading.append(title, document.createElement("br"), secondLine);
    links.append(heading);
    const fullTitle = title + " " + everywhere;
    const editions = locale2 === "pl" ? filmEditions : [{ path: "film/" + locale2 + "/with-quotes/", label: action }];
    for (const { path, label } of editions) {
      const row = document.createElement("div");
      const play = document.createElement("a");
      play.href = document.location.protocol === "file:" ? path + "index.html" : path;
      play.setAttribute("aria-label", locale2 === "pl" ? "Obejrzyj film \xB7 " + fullTitle + " \xB7 " + label : action + " \xB7 " + fullTitle);
      play.textContent = label;
      const send = document.createElement("a");
      send.href = "https://wa.me/?text=" + encodeURIComponent(base + path);
      send.target = "_blank";
      send.rel = "noopener noreferrer";
      send.setAttribute("aria-label", share + " \xB7 " + label);
      const icon = document.createElement("img");
      icon.src = "design/share/whatsapp.svg";
      icon.alt = "";
      icon.width = icon.height = 21;
      send.append(icon, "WhatsApp");
      row.append(play, send);
      links.append(row);
    }
  }
  function initSharing() {
    const section = document.querySelector("#share");
    if (!section) return;
    const get = (selector) => section.querySelector(selector);
    const dialog = get("#sr-instagram-dialog");
    const native = get("#sr-native");
    const send = get("#ig-share");
    const status = get(".sr-share-status");
    const igStatus = get("dialog [role=status]");
    const value = get("#sr-copy-value");
    const caption = get("textarea");
    const film = document.createElement("div");
    film.className = "sr-film-links";
    get(".sr-networks").after(film);
    let lang = "pl";
    let attachment;
    let request = 0;
    async function copy6(field, output) {
      try {
        await navigator.clipboard.writeText(field.value);
        output.textContent = labels[lang].done;
      } catch {
        field.hidden = false;
        field.focus();
        field.select();
        output.textContent = labels[lang].manual;
      }
    }
    async function prepare2(format) {
      const current = ++request;
      attachment = void 0;
      send.hidden = true;
      const path = "design/share/" + format + "-" + lang + ".jpg";
      const download = get("#ig-save");
      download.href = path;
      download.download = "SmartRosary-" + lang + "-" + format + ".jpg";
      const preview = get("dialog img");
      preview.src = path;
      preview.alt = cards[lang].alt;
      dialog.querySelectorAll("[data-format]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.format === format)));
      if (!navigator.share || !navigator.canShare) return;
      try {
        const res = await fetch(path);
        if (!res.ok) return;
        const data = await res.blob();
        if (current !== request || data.type !== "image/jpeg") return;
        const file = new File([data], download.download, { type: data.type });
        if (navigator.canShare({ files: [file] })) {
          attachment = file;
          send.hidden = false;
        }
      } catch {
      }
    }
    get("#sr-copy").onclick = () => copy6(value, status);
    get("#ig-copy").onclick = () => copy6(caption, igStatus);
    get("#sr-instagram").onclick = () => {
      igStatus.textContent = "";
      void prepare2("post");
      dialog.showModal();
    };
    get("[data-dismiss]").onclick = () => dialog.close();
    get("[data-format=post]").onclick = () => prepare2("post");
    get("[data-format=story]").onclick = () => prepare2("story");
    send.onclick = async () => {
      if (!attachment) return;
      try {
        await navigator.share({ files: [attachment] });
      } catch (error) {
        if (error.name !== "AbortError") send.hidden = true;
      }
    };
    native.hidden = typeof navigator.share !== "function";
    native.onclick = async () => {
      try {
        await navigator.share({ title: cards[lang].title, text: cards[lang].message, url: value.value });
      } catch (error) {
        if (error.name !== "AbortError") {
          value.hidden = false;
          value.select();
          status.textContent = labels[lang].manual;
        }
      }
    };
    translated((locale2) => {
      lang = locale2 === "it" || locale2 === "la" ? "en" : locale2;
      const t = labels[lang];
      const card = cards[lang];
      section.querySelectorAll("[data-share-label]").forEach((node) => {
        node.textContent = t[node.dataset.shareLabel];
      });
      showFilms(film, locale2);
      const urls = shareLinks(lang);
      section.querySelectorAll("[data-social]").forEach((a) => {
        a.href = urls[a.dataset.social];
      });
      section.querySelectorAll("[data-icon-label]").forEach((node) => {
        node.title = t[node.dataset.iconLabel];
        node.setAttribute("aria-label", node.title);
      });
      get("#sr-card-save").href = "wa/" + lang + "/" + card.image;
      get("[data-dismiss]").setAttribute("aria-label", t.close);
      value.setAttribute("aria-label", t.copy);
      caption.setAttribute("aria-label", t.caption);
      value.value = base + "wa/" + lang + "/";
      caption.value = card.message + "\n\n" + value.value;
      status.textContent = "";
      value.hidden = true;
      if (dialog.open) dialog.close();
      section.hidden = false;
    });
  }

  // src/parish.ts
  var parishName = {
    pl: "Polska Misja Katolicka w D\xFCsseldorfie",
    de: "Polnische Katholische Mission D\xFCsseldorf",
    en: "Polish Catholic Mission in D\xFCsseldorf",
    es: "Misi\xF3n Cat\xF3lica Polaca de D\xFCsseldorf",
    fr: "Mission catholique polonaise de D\xFCsseldorf",
    pt: "Miss\xE3o Cat\xF3lica Polaca de D\xFCsseldorf"
  };

  // src/biography.ts
  var labels2 = {
    de: ["Mehr erfahren", "\xDCber diese Gruppe"],
    en: ["Learn more", "About this group"],
    pl: ["Dowiedz si\u0119 wi\u0119cej", "O tej grupie"],
    fr: ["En savoir plus", "\xC0 propos de ce groupe"],
    es: ["M\xE1s informaci\xF3n", "Sobre este grupo"],
    pt: ["Saber mais", "Sobre este grupo"],
    it: ["Scopri di pi\xF9", "Su questo gruppo"]
  };
  function officialArticle(url) {
    if (typeof url !== "string" || !/^https:\/\/(?:www\.causesanti\.va\/it\/santi-e-beati\/[a-z0-9-]+|www\.vaticannews\.va\/(?:it|en|de|es|fr|pt|pl)\/[a-z0-9\/-]+|www\.vatican\.va\/news_services\/liturgy\/saints\/[a-z0-9_-]+)\.html$/.test(url)) return;
    const source = url.startsWith("https://www.vaticannews.va/") ? "Vatican News" : url.startsWith("https://www.causesanti.va/") ? "causesanti.va" : "vatican.va";
    const lang = source === "vatican.va" ? "es" : url.split("/")[3];
    return { url, source, lang };
  }
  function showBiography(img, link, entry, lang) {
    const article = officialArticle(entry?.infoUrl);
    link.hidden = !article;
    img.classList.toggle("sr-linked-picture", !!article);
    img.onclick = null;
    link.removeAttribute("href");
    link.textContent = "";
    if (!article) return;
    const text = labels2[lang] ?? labels2.en;
    link.href = article.url;
    link.hreflang = article.lang;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = (entry?.infoGroup ? text[1] : text[0]) + " \xB7 " + article.source + " (" + article.lang.toUpperCase() + ") \u2197";
    link.setAttribute("aria-label", img.alt + " \xB7 " + link.textContent);
    img.onclick = () => link.click();
  }

  // src/wallpaper-rotation.ts
  var controls = {
    de: ["Bildwechsel pausieren", "Bildwechsel fortsetzen"],
    en: ["Pause wallpaper rotation", "Resume wallpaper rotation"],
    pl: ["Wstrzymaj zmian\u0119 tapet", "Wzn\xF3w zmian\u0119 tapet"],
    fr: ["Suspendre le d\xE9filement", "Reprendre le d\xE9filement"],
    es: ["Pausar la rotaci\xF3n de fondos", "Reanudar la rotaci\xF3n de fondos"],
    pt: ["Pausar a rota\xE7\xE3o de fundos", "Retomar a rota\xE7\xE3o de fundos"]
  };
  function rotateWallpapers(section, lang, prepare2, reveal) {
    const grid = section.querySelector(".sr-motifs");
    const cards2 = [...grid.querySelectorAll("[data-motif]")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    const options = { signal: events.signal };
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "sr-rotation";
    section.querySelector(".sr-variants").append(toggle);
    const labels3 = controls[lang] ?? controls.en;
    let timer;
    let generation = 0;
    let visible = false;
    let hovering = false;
    const animations = /* @__PURE__ */ new Set();
    function cancel() {
      generation++;
      clearTimeout(timer);
      animations.forEach((a) => a.cancel());
      animations.clear();
    }
    function schedule() {
      cancel();
      const paused = section.dataset.paused === "true";
      toggle.hidden = reduced.matches;
      toggle.dataset.paused = String(paused);
      toggle.title = labels3[paused ? 1 : 0];
      toggle.setAttribute("aria-label", toggle.title);
      if (paused || reduced.matches || !visible || document.hidden || hovering || grid.matches(":focus-within")) return;
      const token = generation;
      timer = window.setTimeout(async () => {
        if (document.querySelector("dialog[open]")) return schedule();
        const next = await prepare2().catch(() => []);
        if (token !== generation) return;
        if (next.length !== cards2.length || document.querySelector("dialog[open]")) return schedule();
        await Promise.all(cards2.map(async (card, i) => {
          const turn = async (from, to, delay, easing) => {
            const transform = (angle) => "perspective(650px) rotateY(" + angle + "deg)";
            const animation = card.animate(
              [{ transform: transform(from) }, { transform: transform(to) }],
              { duration: 340, delay, easing }
            );
            animations.add(animation);
            await animation.finished.catch(() => {
            });
            animations.delete(animation);
          };
          await turn(0, 90, i * 75, "ease-in");
          if (token !== generation) return;
          reveal(i, next[i]);
          await turn(-90, 0, 0, "ease-out");
        }));
        if (token === generation) schedule();
      }, 12e3);
    }
    toggle.onclick = () => {
      const resume = section.dataset.paused === "true";
      section.dataset.paused = String(!resume);
      if (resume) delete section.dataset.selected;
      schedule();
    };
    grid.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") {
        hovering = true;
        schedule();
      }
    }, options);
    grid.addEventListener("pointerleave", () => {
      hovering = false;
      schedule();
    }, options);
    grid.addEventListener("focusin", cancel, options);
    grid.addEventListener("focusout", () => queueMicrotask(() => {
      if (!events.signal.aborted) schedule();
    }), options);
    document.addEventListener("visibilitychange", schedule, options);
    reduced.addEventListener("change", schedule, options);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry || events.signal.aborted) return;
      visible = entry.intersectionRatio >= 0.35;
      schedule();
    }, { threshold: 0.35 });
    observer.observe(grid);
    schedule();
    return {
      schedule,
      dispose() {
        events.abort();
        observer.disconnect();
        cancel();
        toggle.remove();
      }
    };
  }

  // src/gallery-names.ts
  var names = {
    "de": {
      "joyful": "Freudenreiche Geheimnisse",
      "luminous": "Lichtreiche Geheimnisse",
      "sorrowful": "Schmerzhafte Geheimnisse",
      "glorious": "Glorreiche Geheimnisse",
      "jezus": "Barmherziger Jesus",
      "acutis": "Hl. Carlo Acutis",
      "jp2": "Hl. Johannes Paul II.",
      "faustina": "Hl. Faustina Kowalska",
      "bernadette": "Hl. Bernadette Soubirous",
      "therese": "Hl. Th\xE9r\xE8se von Lisieux",
      "bosco": "Hl. Don Bosco",
      "pio": "Hl. Pater Pio",
      "teresa": "Hl. Mutter Teresa",
      "kolbe": "Hl. Maximilian Kolbe",
      "kolbe41": "Hl. Maximilian Kolbe \xB7 Auschwitz",
      "joseph": "Hl. Josef von Nazaret",
      "peter": "Hl. Petrus",
      "paul": "Hl. Paulus",
      "magdalene": "Hl. Maria Magdalena",
      "augustine": "Hl. Augustinus von Hippo",
      "nicholas": "Hl. Nikolaus von Myra",
      "benedict": "Hl. Benedikt von Nursia",
      "francis": "Hl. Franz von Assisi",
      "anthony": "Hl. Antonius von Padua",
      "clare": "Hl. Klara von Assisi",
      "catherine": "Hl. Katharina von Siena",
      "avila": "Hl. Teresa von \xC1vila",
      "adalbert": "Hl. Adalbert von Prag",
      "jadwiga": "Hl. Hedwig von Polen",
      "stanislaus": "Hl. Stanislaus von Krakau"
    },
    "en": {
      "joyful": "Joyful Mysteries",
      "luminous": "Luminous Mysteries",
      "sorrowful": "Sorrowful Mysteries",
      "glorious": "Glorious Mysteries",
      "jezus": "Divine Mercy",
      "acutis": "St. Carlo Acutis",
      "jp2": "St. John Paul II",
      "faustina": "St. Faustina Kowalska",
      "bernadette": "St. Bernadette Soubirous",
      "therese": "St. Th\xE9r\xE8se of Lisieux",
      "bosco": "St. John Bosco",
      "pio": "St. Padre Pio",
      "teresa": "St. Mother Teresa",
      "kolbe": "St. Maximilian Kolbe",
      "kolbe41": "St. Maximilian Kolbe \xB7 Auschwitz",
      "joseph": "St. Joseph of Nazareth",
      "peter": "St. Peter the Apostle",
      "paul": "St. Paul the Apostle",
      "magdalene": "St. Mary Magdalene",
      "augustine": "St. Augustine of Hippo",
      "nicholas": "St. Nicholas of Myra",
      "benedict": "St. Benedict of Nursia",
      "francis": "St. Francis of Assisi",
      "anthony": "St. Anthony of Padua",
      "clare": "St. Clare of Assisi",
      "catherine": "St. Catherine of Siena",
      "avila": "St. Teresa of \xC1vila",
      "adalbert": "St. Adalbert of Prague",
      "jadwiga": "St. Jadwiga of Poland",
      "stanislaus": "St. Stanislaus of Krak\xF3w"
    },
    "pl": {
      "joyful": "Tajemnice radosne",
      "luminous": "Tajemnice \u015Bwiat\u0142a",
      "sorrowful": "Tajemnice bolesne",
      "glorious": "Tajemnice chwalebne",
      "jezus": "Jezus Mi\u0142osierny",
      "acutis": "\u015Bw. Carlo Acutis",
      "jp2": "\u015Bw. Jan Pawe\u0142 II",
      "faustina": "\u015Bw. Faustyna Kowalska",
      "bernadette": "\u015Bw. Bernadetta Soubirous",
      "therese": "\u015Bw. Teresa z Lisieux",
      "bosco": "\u015Bw. Jan Bosko",
      "pio": "\u015Bw. Ojciec Pio",
      "teresa": "\u015Bw. Matka Teresa",
      "kolbe": "\u015Bw. Maksymilian Kolbe",
      "kolbe41": "\u015Bw. Maksymilian Kolbe \xB7 Auschwitz",
      "joseph": "\u015Bw. J\xF3zef z Nazaretu",
      "peter": "\u015Bw. Piotr Aposto\u0142",
      "paul": "\u015Bw. Pawe\u0142 Aposto\u0142",
      "magdalene": "\u015Bw. Maria Magdalena",
      "augustine": "\u015Bw. Augustyn z Hippony",
      "nicholas": "\u015Bw. Miko\u0142aj z Miry",
      "benedict": "\u015Bw. Benedykt z Nursji",
      "francis": "\u015Bw. Franciszek z Asy\u017Cu",
      "anthony": "\u015Bw. Antoni z Padwy",
      "clare": "\u015Bw. Klara z Asy\u017Cu",
      "catherine": "\u015Bw. Katarzyna ze Sieny",
      "avila": "\u015Bw. Teresa z \xC1vili",
      "adalbert": "\u015Bw. Wojciech",
      "jadwiga": "\u015Bw. Jadwiga Kr\xF3lowa",
      "stanislaus": "\u015Bw. Stanis\u0142aw ze Szczepanowa"
    },
    "fr": {
      "joyful": "Myst\xE8res joyeux",
      "luminous": "Myst\xE8res lumineux",
      "sorrowful": "Myst\xE8res douloureux",
      "glorious": "Myst\xE8res glorieux",
      "jezus": "J\xE9sus mis\xE9ricordieux",
      "acutis": "St Carlo Acutis",
      "jp2": "St Jean-Paul II",
      "faustina": "Ste Faustine Kowalska",
      "bernadette": "Ste Bernadette Soubirous",
      "therese": "Ste Th\xE9r\xE8se de Lisieux",
      "bosco": "St Jean Bosco",
      "pio": "St Padre Pio",
      "teresa": "Ste M\xE8re Teresa",
      "kolbe": "St Maximilien Kolbe",
      "kolbe41": "St Maximilien Kolbe \xB7 Auschwitz",
      "joseph": "St Joseph de Nazareth",
      "peter": "St Pierre ap\xF4tre",
      "paul": "St Paul ap\xF4tre",
      "magdalene": "Ste Marie Madeleine",
      "augustine": "St Augustin d\u2019Hippone",
      "nicholas": "St Nicolas de Myre",
      "benedict": "St Beno\xEEt de Nursie",
      "francis": "St Fran\xE7ois d\u2019Assise",
      "anthony": "St Antoine de Padoue",
      "clare": "Ste Claire d\u2019Assise",
      "catherine": "Ste Catherine de Sienne",
      "avila": "Ste Th\xE9r\xE8se d\u2019Avila",
      "adalbert": "St Adalbert de Prague",
      "jadwiga": "Ste Hedwige de Pologne",
      "stanislaus": "St Stanislas de Cracovie"
    },
    "es": {
      "joyful": "Misterios gozosos",
      "luminous": "Misterios luminosos",
      "sorrowful": "Misterios dolorosos",
      "glorious": "Misterios gloriosos",
      "jezus": "Jes\xFAs misericordioso",
      "acutis": "S. Carlo Acutis",
      "jp2": "S. Juan Pablo II",
      "faustina": "Sta. Faustina Kowalska",
      "bernadette": "Sta. Bernadette Soubirous",
      "therese": "Sta. Teresa de Lisieux",
      "bosco": "S. Juan Bosco",
      "pio": "S. Padre P\xEDo",
      "teresa": "Sta. Madre Teresa",
      "kolbe": "S. Maximiliano Kolbe",
      "kolbe41": "S. Maximiliano Kolbe \xB7 Auschwitz",
      "joseph": "S. Jos\xE9 de Nazaret",
      "peter": "S. Pedro ap\xF3stol",
      "paul": "S. Pablo ap\xF3stol",
      "magdalene": "Sta. Mar\xEDa Magdalena",
      "augustine": "S. Agust\xEDn de Hipona",
      "nicholas": "S. Nicol\xE1s de Mira",
      "benedict": "S. Benito de Nursia",
      "francis": "S. Francisco de As\xEDs",
      "anthony": "S. Antonio de Padua",
      "clare": "Sta. Clara de As\xEDs",
      "catherine": "Sta. Catalina de Siena",
      "avila": "Sta. Teresa de \xC1vila",
      "adalbert": "S. Adalberto de Praga",
      "jadwiga": "Sta. Eduviges de Polonia",
      "stanislaus": "S. Estanislao de Cracovia"
    },
    "pt": {
      "joyful": "Mist\xE9rios gozosos",
      "luminous": "Mist\xE9rios luminosos",
      "sorrowful": "Mist\xE9rios dolorosos",
      "glorious": "Mist\xE9rios gloriosos",
      "jezus": "Jesus misericordioso",
      "acutis": "S. Carlo Acutis",
      "jp2": "S. Jo\xE3o Paulo II",
      "faustina": "Sta. Faustina Kowalska",
      "bernadette": "Sta. Bernadette Soubirous",
      "therese": "Sta. Teresa de Lisieux",
      "bosco": "S. Jo\xE3o Bosco",
      "pio": "S. Padre Pio",
      "teresa": "Sta. Madre Teresa",
      "kolbe": "S. Maximiliano Kolbe",
      "kolbe41": "S. Maximiliano Kolbe \xB7 Auschwitz",
      "joseph": "S. Jos\xE9 de Nazar\xE9",
      "peter": "S. Pedro Ap\xF3stolo",
      "paul": "S. Paulo Ap\xF3stolo",
      "magdalene": "Sta. Maria Madalena",
      "augustine": "S. Agostinho de Hipona",
      "nicholas": "S. Nicolau de Mira",
      "benedict": "S. Bento de N\xFArsia",
      "francis": "S. Francisco de Assis",
      "anthony": "S. Ant\xF3nio de P\xE1dua",
      "clare": "Sta. Clara de Assis",
      "catherine": "Sta. Catarina de Sena",
      "avila": "Sta. Teresa de \xC1vila",
      "adalbert": "S. Adalberto de Praga",
      "jadwiga": "Sta. Jadwiga da Pol\xF3nia",
      "stanislaus": "S. Estanislau de Crac\xF3via"
    }
  };

  // src/wallpapers.ts
  var copy3 = {
    de: ["Ein Bild f\xFCr dein Gebet", "Auf dem Weg nach Lourdes oder F\xE1tima? W\xE4hle den Wallfahrtsort als Hintergrund. Wenn du einen Heiligen um F\xFCrsprache bittest, kann dich sein Bild beim Beten begleiten.", "Malerisch", "Grafisch", "Johannes Paul II.", "Im Dashboard ausw\xE4hlen", "Verbinde deinen Rosenkranz und \xF6ffne die Bildergalerie. Dort ist dein Motiv schon ausgew\xE4hlt."],
    pl: ["Obraz do Twojej modlitwy", "Pielgrzymujesz do Lourdes lub Fatimy? Ustaw sanktuarium jako t\u0142o. Gdy prosisz \u015Bwi\u0119tego o wstawiennictwo, jego wizerunek mo\u017Ce Ci towarzyszy\u0107 w modlitwie.", "Malarskie", "Graficzne", "Jan Pawe\u0142 II", "Wybierz w panelu", "Po\u0142\u0105cz r\xF3\u017Caniec i otw\xF3rz galeri\u0119 tapet. Tw\xF3j obraz b\u0119dzie ju\u017C zaznaczony."],
    en: ["A picture for your prayer", "On pilgrimage to Lourdes or F\xE1tima? Choose the shrine as your wallpaper. When you ask a saint to intercede for you, their image can accompany your prayer.", "Painted", "Graphic", "John Paul II", "Choose in the dashboard", "Connect your rosary and open the wallpaper gallery. Your picture will already be selected."],
    fr: ["Une image pour votre pri\xE8re", "En p\xE8lerinage \xE0 Lourdes ou \xE0 F\xE1tima ? Choisissez le sanctuaire comme fond d\u2019\xE9cran. Si vous demandez \xE0 un saint d\u2019interc\xE9der pour vous, son image peut accompagner votre pri\xE8re.", "Peinture", "Graphique", "Jean-Paul II", "Choisir dans le tableau de bord", "Connectez votre chapelet et ouvrez la galerie de fonds. Votre image sera d\xE9j\xE0 s\xE9lectionn\xE9e."],
    es: ["Una imagen para tu oraci\xF3n", "\xBFPeregrinas a Lourdes o F\xE1tima? Elige el santuario como fondo. Si pides la intercesi\xF3n de un santo, su imagen puede acompa\xF1arte al rezar.", "Pict\xF3rico", "Gr\xE1fico", "Juan Pablo II", "Elegir en el panel", "Conecta tu rosario y abre la galer\xEDa de fondos. Tu imagen ya estar\xE1 seleccionada."],
    pt: ["Uma imagem para a tua ora\xE7\xE3o", "Vais em peregrina\xE7\xE3o a Lourdes ou F\xE1tima? Escolhe o santu\xE1rio como fundo. Se pedires a intercess\xE3o de um santo, a sua imagem pode acompanhar a tua ora\xE7\xE3o.", "Pintura", "Gr\xE1fico", "Jo\xE3o Paulo II", "Escolher no painel", "Liga o teu ros\xE1rio e abre a galeria de fundos. A tua imagem j\xE1 estar\xE1 selecionada."]
  };
  var requests = {
    de: ["Fehlt dir eine Heilige oder ein Heiliger?", "Schlag uns auf GitHub ein Motiv vor.", "Wir versuchen, es in die Galerie aufzunehmen."],
    en: ["Is a saint missing?", "Suggest a wallpaper on GitHub.", "We\u2019ll do our best to add it to the gallery."],
    pl: ["Brakuje Ci wizerunku \u015Bwi\u0119tej lub \u015Bwi\u0119tego?", "Zaproponuj go na GitHubie.", "Postaramy si\u0119 doda\u0107 go do galerii."],
    fr: ["Il manque une sainte ou un saint ?", "Proposez une illustration sur GitHub.", "Nous essaierons de l\u2019ajouter \xE0 la galerie."],
    es: ["\xBFEchas en falta a alguna santa o alg\xFAn santo?", "Prop\xF3n una imagen en GitHub.", "Intentaremos a\xF1adirla a la galer\xEDa."],
    pt: ["Falta alguma santa ou algum santo?", "Sugere uma imagem no GitHub.", "Vamos tentar inclu\xED-la na galeria."]
  };
  function sampleMotifs(pictures, count) {
    const groups = /* @__PURE__ */ new Map();
    for (const { id, category, sources } of pictures) {
      if (!category || !sources["368x448"] || id.endsWith("-graphic")) continue;
      if (!groups.has(category)) groups.set(category, []);
      groups.get(category).push(id);
    }
    function draw2(pool) {
      return pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
    }
    const chosen = Array.from(groups.values(), draw2);
    const rest = [...groups.values()].flat();
    while (chosen.length < count && rest.length) chosen.push(draw2(rest));
    return Array.from({ length: Math.min(count, chosen.length) }, () => draw2(chosen));
  }
  var selection;
  var rotation;
  function wallpaperPreview(lang, pictures = [], fallbackLabels = []) {
    const section = document.getElementById("wallpapers");
    if (!section) return;
    rotation?.dispose();
    rotation = void 0;
    const [title, body, painted, graphic, pope, action, help] = copy3[lang] ?? copy3.en;
    section.querySelector("h2").textContent = title;
    section.querySelector("p").textContent = body;
    section.querySelector("small").textContent = help;
    const request = requests[lang] ?? requests.en;
    section.querySelectorAll(".sr-saint-request > *").forEach((el, i) => el.textContent = request[i]);
    const preview = section.querySelector("figure img");
    const link = section.querySelector(":scope > div > a");
    const items = section.querySelectorAll("[data-motif]");
    const styles = section.querySelectorAll("[data-style]");
    const names2 = { lourdes: "Lourdes", fatima: "F\xE1tima", czestochowa: "Cz\u0119stochowa", acutis: names[lang]?.acutis ?? "St. Carlo Acutis", jp2: names[lang]?.jp2 ?? "St. " + pope, faustina: names[lang]?.faustina ?? "St. Faustina Kowalska" };
    const catalog = new Map(pictures.map((p) => [p.id, p]));
    if (pictures.length && !selection) {
      const sample = sampleMotifs(pictures, items.length);
      if (sample.length === items.length && !section.dataset.selected) selection = sample;
    }
    if (selection) items.forEach((button, i) => button.dataset.motif = selection[i]);
    function display(img, id) {
      const suffix = section.dataset.variant === "graphic" ? "-graphic" : "";
      const pic = catalog.get(id + suffix) ?? catalog.get(id);
      const key = pic?.id ?? id + suffix;
      const title2 = pic?.title ?? names2[id];
      const src = pic?.sources["368x448"] ?? "design/wallpapers/" + key + ".webp";
      if (img.getAttribute("src") !== src) {
        const alternate = pic?.sources["466"] ?? pic?.sources["240"];
        img.onerror = alternate ? () => {
          img.onerror = null;
          img.src = alternate;
        } : null;
        img.src = src;
      }
      const fallback = fallbackLabels[["fatima", "czestochowa", "lourdes"].includes(id) ? 1 : 4];
      return { title: title2, key, pic, category: pic ? pic.categoryTitles.join(" \xB7 ") : fallback };
    }
    function render() {
      const current = section.dataset.selected || items[0].dataset.motif;
      const mode = section.dataset.variant || "painted";
      const suffix = mode === "graphic" ? "-graphic" : "";
      for (const button of styles) {
        button.setAttribute("aria-pressed", String(button.dataset.style === mode));
        button.textContent = button.dataset.style === "graphic" ? graphic : painted;
      }
      for (const button of items) {
        const id = button.dataset.motif;
        button.setAttribute("aria-pressed", String(id === current));
        button.querySelector("span").textContent = display(button.querySelector("img"), id).title;
      }
      const selected = display(preview, current);
      preview.alt = selected.title;
      const hasStyles = !catalog.size || catalog.has(current + "-graphic");
      const caption = section.querySelector("figcaption [aria-live]");
      caption.setAttribute("aria-live", section.dataset.selected ? "polite" : "off");
      caption.textContent = selected.title + (hasStyles ? " \xB7 " + (suffix ? graphic : painted) : "");
      if (selected.category) {
        const categories2 = document.createElement("span");
        categories2.className = "sr-motif-category";
        categories2.textContent = selected.category;
        caption.append(categories2);
      }
      const article = document.createElement("a");
      article.className = "sr-biography";
      showBiography(preview, article, selected.pic, lang);
      if (!article.hidden) caption.append(article);
      link.textContent = action;
      const url = new URL(link.href);
      url.searchParams.set("lang", lang);
      url.searchParams.set("wallpaper", selected.key);
      link.href = url.href;
    }
    for (const button of items) button.onclick = () => {
      section.dataset.selected = button.dataset.motif;
      section.dataset.paused = "true";
      rotation?.schedule();
      render();
    };
    for (const button of styles) button.onclick = () => {
      section.dataset.variant = button.dataset.style;
      rotation?.schedule();
      render();
    };
    render();
    if (!selection || !("IntersectionObserver" in window) || !Element.prototype.animate) return;
    rotation = rotateWallpapers(section, lang, async () => {
      const current = new Set(selection);
      const next = sampleMotifs(pictures.filter((p) => !current.has(p.id)), items.length);
      await Promise.all(next.map((id) => {
        const img = new Image();
        display(img, id);
        return img.decode();
      }));
      return next;
    }, (index, id) => {
      selection[index] = id;
      items[index].dataset.motif = id;
      render();
    });
  }

  // src/gallery.ts
  var strings = {
    de: {
      category: "Kategorie",
      show: "Galerie \xF6ffnen",
      open: "Alle Hintergr\xFCnde ansehen",
      title: "Hintergrundgalerie",
      search: "Name, Ort oder Motiv suchen",
      style: "Stil",
      categories: ["Alle", "Maria", "Jesus", "Geheimnisse", "Heilige", "Pfarrei"],
      styles: ["Alle Stile", "Malerisch", "Grafisch"],
      close: "Schlie\xDFen",
      next: "N\xE4chstes Bild",
      previous: "Vorheriges Bild",
      format: "Bildformat",
      count: "Bilder",
      empty: "Keine passenden Bilder gefunden.",
      reset: "Filter zur\xFCcksetzen",
      loading: "Bilder werden geladen \u2026",
      error: "Die Bilder konnten nicht geladen werden.",
      retry: "Erneut versuchen"
    },
    pl: {
      category: "Kategoria",
      show: "Otw\xF3rz galeri\u0119",
      open: "Zobacz wszystkie tapety",
      title: "Galeria tapet",
      search: "Szukaj imienia, miejsca lub motywu",
      style: "Styl",
      categories: ["Wszystkie", "Maryja", "Jezus", "Tajemnice", "\u015Awi\u0119ci", "Parafia"],
      styles: ["Wszystkie style", "Malarskie", "Graficzne"],
      close: "Zamknij",
      next: "Nast\u0119pny obraz",
      previous: "Poprzedni obraz",
      format: "Format obrazu",
      count: "Obrazy",
      empty: "Brak pasuj\u0105cych obraz\xF3w.",
      reset: "Wyczy\u015B\u0107 filtry",
      loading: "\u0141adowanie obraz\xF3w\u2026",
      error: "Nie uda\u0142o si\u0119 wczyta\u0107 obraz\xF3w.",
      retry: "Spr\xF3buj ponownie"
    },
    en: {
      category: "Category",
      show: "Open gallery",
      open: "View all wallpapers",
      title: "Wallpaper gallery",
      search: "Search by name, place or subject",
      style: "Style",
      categories: ["All", "Mary", "Jesus", "Mysteries", "Saints", "Parish"],
      styles: ["All styles", "Painted", "Graphic"],
      close: "Close",
      next: "Next image",
      previous: "Previous image",
      format: "Image format",
      count: "Images",
      empty: "No matching images.",
      reset: "Clear filters",
      loading: "Loading images\u2026",
      error: "Could not load the images.",
      retry: "Try again"
    },
    fr: {
      category: "Cat\xE9gorie",
      show: "Voir la galerie",
      open: "Voir tous les fonds d\u2019\xE9cran",
      title: "Galerie de fonds d\u2019\xE9cran",
      search: "Nom, lieu ou th\xE8me",
      style: "Style",
      categories: ["Tous", "Marie", "J\xE9sus", "Myst\xE8res", "Saints", "Paroisse"],
      styles: ["Tous les styles", "Peinture", "Graphique"],
      close: "Fermer",
      next: "Image suivante",
      previous: "Image pr\xE9c\xE9dente",
      format: "Format de l\u2019image",
      count: "Images",
      empty: "Aucune image ne correspond.",
      reset: "R\xE9initialiser les filtres",
      loading: "Chargement des images\u2026",
      error: "Impossible de charger les images.",
      retry: "R\xE9essayer"
    },
    es: {
      category: "Categor\xEDa",
      show: "Abrir galer\xEDa",
      open: "Ver todos los fondos de pantalla",
      title: "Galer\xEDa de fondos",
      search: "Buscar por nombre, lugar o tema",
      style: "Estilo",
      categories: ["Todos", "Mar\xEDa", "Jes\xFAs", "Misterios", "Santos", "Parroquia"],
      styles: ["Todos los estilos", "Pict\xF3rico", "Gr\xE1fico"],
      close: "Cerrar",
      next: "Imagen siguiente",
      previous: "Imagen anterior",
      format: "Formato de imagen",
      count: "Im\xE1genes",
      empty: "No se han encontrado im\xE1genes.",
      reset: "Quitar filtros",
      loading: "Cargando im\xE1genes\u2026",
      error: "No se pudieron cargar las im\xE1genes.",
      retry: "Reintentar"
    },
    pt: {
      category: "Categoria",
      show: "Abrir galeria",
      open: "Ver todos os fundos de ecr\xE3",
      title: "Galeria de fundos",
      search: "Pesquisar nome, lugar ou tema",
      style: "Estilo",
      categories: ["Todos", "Maria", "Jesus", "Mist\xE9rios", "Santos", "Par\xF3quia"],
      styles: ["Todos os estilos", "Pintura", "Gr\xE1fico"],
      close: "Fechar",
      next: "Imagem seguinte",
      previous: "Imagem anterior",
      format: "Formato da imagem",
      count: "Imagens",
      empty: "N\xE3o foram encontradas imagens.",
      reset: "Limpar filtros",
      loading: "A carregar imagens\u2026",
      error: "N\xE3o foi poss\xEDvel carregar as imagens.",
      retry: "Tentar novamente"
    }
  };
  var places = {
    fatima: "F\xE1tima",
    guadalupe: "Guadalupe",
    czestochowa: "Cz\u0119stochowa",
    medjugorje: "Me\u0111ugorje",
    neviges: "Neviges",
    gietrzwald: "Gietrzwa\u0142d",
    lasalette: "La Salette",
    lourdes: "Lourdes"
  };
  var sizes = ["368x448", "466", "448x368", "240"];
  var repository = "https://raw.githubusercontent.com/drlechk/smartrosary-wallpaper/main/";
  function collectImages(data, base2) {
    const entries = /* @__PURE__ */ new Map();
    for (const size of sizes) {
      for (const row of data[size] ?? []) {
        if (row.id === "zywyrozaniec" || !/^[\w-]+$/.test(row.id) || typeof row.label !== "string") continue;
        const address = new URL(row.url, base2);
        if (!address.href.startsWith(base2) || !address.pathname.endsWith(".png")) continue;
        const item = entries.get(row.id) ?? { id: row.id, label: row.label, infoUrl: row.infoUrl, infoGroup: row.infoGroup, category: row.category, name: row.name, names: row.names, sources: {} };
        item.category ??= row.category;
        if (row.hero !== void 0 && (size === "466" || item.hero === void 0)) item.hero = row.hero;
        if (size === "466") {
          item.name = row.name ?? item.name;
          item.names = row.names ?? item.names;
        }
        item.sources[size] = address.href;
        entries.set(row.id, item);
      }
    }
    return [...entries.values()];
  }
  var categories = [];
  function categoryRows(data) {
    if (data?.version !== 1 || !Array.isArray(data.categories)) return [];
    const seen = /* @__PURE__ */ new Set(["all"]);
    return data.categories.filter((row) => {
      if (!/^[a-z][a-z0-9_-]*$/.test(row?.id || "") || seen.has(row.id) || typeof row.names?.en !== "string" || row.include && !Array.isArray(row.include)) return false;
      seen.add(row.id);
      return true;
    });
  }
  function groupLabels(lang, groups = categories) {
    const local2 = strings[lang].categories;
    return groups.length ? [local2[0], ...groups.map((g) => g.names[lang] || g.names.en)] : local2;
  }
  async function loadGallery() {
    try {
      const options = { cache: "no-cache", referrerPolicy: "no-referrer" };
      const [response, groups] = await Promise.all([
        fetch(repository + "manifest.json", { ...options, signal: AbortSignal.timeout(9e3) }),
        fetch(repository + "categories.json", { ...options, signal: AbortSignal.timeout(4e3) }).then((r) => r.ok ? r.json() : null).then(categoryRows).catch(() => [])
      ]);
      if (!response.ok) return [];
      const entries = collectImages(await response.json(), repository);
      if (entries.length) categories = groups;
      return entries;
    } catch {
      return [];
    }
  }
  function fold(input) {
    return input.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("\u0142", "l").replaceAll("\u0111", "d");
  }
  function describe(entry, lang, groups = categories) {
    const id = entry.id.replace(/-graphic$/, "");
    const style = id === entry.id ? 1 : 2;
    const legacy = entry.category === "mary" ? 1 : entry.category === "jesus" ? 2 : entry.category === "mysteries" ? 3 : entry.category === "saints" ? 4 : entry.category === "community" ? 5 : id === "pmkdus" ? 5 : places[id] ? 1 : id === "jezus" ? 2 : ["joyful", "luminous", "sorrowful", "glorious"].includes(id) ? 3 : names.en?.[id] ? 4 : 0;
    const key = entry.category ?? ["", "mary", "jesus", "mysteries", "saints", "community"][legacy];
    const memberships = groups.length ? groups.flatMap((g, i) => g.id === key || g.include?.includes(id) ? [i + 1] : []) : [legacy];
    const category = memberships[0] ?? 0;
    const title = id === "pmkdus" ? parishName[lang] : places[id] ?? entry.names?.[lang] ?? entry.name ?? names[lang]?.[id] ?? entry.label.split(" \xB7 ")[0];
    const t = strings[lang];
    const labels3 = groupLabels(lang, groups);
    const categoryTitles = memberships.flatMap((i) => i && labels3[i] ? [labels3[i]] : []);
    const keywords = fold([
      title,
      id,
      entry.label,
      ...categoryTitles,
      t.styles[style],
      ...Object.values(entry.names ?? {}),
      ...Object.values(names).map((list) => list[id])
    ].join(" "));
    return { ...entry, category, memberships, categoryTitles, style, title, keywords };
  }
  function create(parent, tag, cls = "", text = "") {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    el.textContent = text;
    parent.append(el);
    return el;
  }
  function popup(cls, heading, closeLabel) {
    const dialog = create(document.body, "dialog", "sr-gallery " + cls);
    const header = create(dialog, "div", "sr-pop-head");
    const title = create(header, "h2", "", heading);
    title.id = cls + "-title";
    dialog.setAttribute("aria-labelledby", title.id);
    const badge = document.querySelector(".sr-wallpapers .sr-ai");
    if (badge) header.append(badge.cloneNode(true));
    const close = create(header, "button", "", "\xD7");
    close.setAttribute("aria-label", closeLabel);
    close.onclick = () => dialog.close();
    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    return { dialog, title };
  }
  function showImage(img, entry, size) {
    img.alt = entry.title;
    img.src = entry.sources[size];
  }
  function view(pictures, index, t, lang) {
    const { dialog, title } = popup("sr-view", "", t.close);
    const stage = create(dialog, "div", "sr-stage");
    const previous = create(stage, "button", "", "\u2039");
    const img = create(stage, "img");
    const next = create(stage, "button", "", "\u203A");
    previous.setAttribute("aria-label", t.previous);
    next.setAttribute("aria-label", t.next);
    previous.disabled = next.disabled = pictures.length < 2;
    const article = create(dialog, "a", "sr-biography");
    const bottom = create(dialog, "div", "sr-view-bottom");
    const caption = create(bottom, "span");
    caption.setAttribute("aria-live", "polite");
    const format = create(bottom, "select");
    const position = create(bottom, "output");
    format.setAttribute("aria-label", t.format);
    let preferred = "368x448";
    function move(delta) {
      index = (index + delta + pictures.length) % pictures.length;
      const picture = pictures[index];
      const available = sizes.filter((s) => picture.sources[s]);
      const size = available.includes(preferred) ? preferred : available[0];
      title.textContent = picture.title;
      caption.textContent = [...picture.categoryTitles, t.styles[picture.style]].join(" \xB7 ");
      position.textContent = index + 1 + " / " + pictures.length;
      format.replaceChildren(...available.map((s) => new Option(s.includes("x") ? s.replace("x", " \xD7 ") : "\u25CB " + s, s)));
      format.value = size;
      format.disabled = available.length === 1;
      showImage(img, picture, size);
      showBiography(img, article, picture, lang);
      img.classList.toggle("sr-round", size === "240" || size === "466");
    }
    format.onchange = () => {
      preferred = format.value;
      move(0);
    };
    previous.onclick = () => move(-1);
    next.onclick = () => move(1);
    dialog.onkeydown = (event) => {
      if (event.target === format) return;
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    let start = 0;
    img.ontouchstart = (e) => {
      start = e.touches[0].clientX;
    };
    img.ontouchend = (e) => {
      const distance = e.changedTouches[0].clientX - start;
      if (Math.abs(distance) > 50) {
        if (e.cancelable) e.preventDefault();
        move(distance > 0 ? -1 : 1);
      }
    };
    move(0);
    dialog.showModal();
  }
  var pending;
  function getCatalog() {
    return pending ??= loadGallery().then((items) => {
      if (!items.length) pending = void 0;
      return items;
    });
  }
  function categoryPicker(parent, lang) {
    const picker = create(parent, "select", "sr-category-picker");
    picker.setAttribute("aria-label", strings[lang].category);
    return picker;
  }
  function browse(lang, initial = 0) {
    const t = strings[lang];
    const { dialog } = popup("sr-browse", t.title, t.close);
    const tools = create(dialog, "div", "sr-filters");
    const search = create(create(tools, "label", "sr-wall-search"), "input");
    search.type = "search";
    search.enterKeyHint = "search";
    search.onkeydown = (event) => {
      if (event.key === "Enter" && !event.isComposing) search.blur();
    };
    search.placeholder = t.search;
    search.setAttribute("aria-label", t.search);
    const picker = categoryPicker(tools, lang);
    picker.hidden = true;
    const styles = create(tools, "select");
    styles.setAttribute("aria-label", t.style);
    t.styles.forEach((s, i) => styles.add(new Option(s, String(i))));
    const tabs = create(dialog, "div", "sr-categories");
    let category = initial;
    picker.onchange = () => {
      category = Number(picker.value);
      filter();
    };
    const buttons = [];
    function buildTabs() {
      buttons.length = 0;
      tabs.replaceChildren();
      picker.replaceChildren();
      picker.hidden = false;
      groupLabels(lang).forEach((label, i) => {
        picker.add(new Option(label, String(i)));
        const button = create(tabs, "button", "", label);
        const badge = create(button, "b", "sr-count");
        badge.setAttribute("aria-hidden", "true");
        button.onclick = () => {
          category = i;
          filter();
        };
        buttons.push({ button, badge, label });
      });
      tabs.append(count);
    }
    const count = create(tabs, "span");
    count.setAttribute("role", "status");
    const grid = create(dialog, "div", "sr-wall-grid");
    const notice = create(dialog, "div", "sr-notice");
    const message = create(notice, "p");
    message.setAttribute("role", "status");
    const action = create(notice, "button");
    let items = [];
    function filter() {
      if (!items.length) return;
      picker.value = String(category);
      const words = fold(search.value.trim()).split(/\s+/);
      const style = Number(styles.value);
      const matches = items.filter((pic) => (!style || pic.style === style) && words.every((word) => pic.keywords.includes(word)));
      buttons.forEach(({ button, badge, label }, i) => {
        button.setAttribute("aria-pressed", String(i === category));
        const n = i ? matches.filter((pic) => pic.memberships.includes(i)).length : matches.length;
        const qty = "(" + n + ")";
        badge.textContent = qty;
        picker.options[i].textContent = label + " " + qty;
        button.setAttribute("aria-description", t.count + " \xB7 " + n);
      });
      const results = category ? matches.filter((pic) => pic.memberships.includes(category)) : matches;
      count.textContent = t.count + " \xB7 " + results.length;
      grid.hidden = !results.length;
      notice.hidden = !!results.length;
      message.textContent = t.empty;
      action.textContent = t.reset;
      action.onclick = () => {
        category = 0;
        search.value = "";
        styles.value = "0";
        filter();
        search.focus();
      };
      grid.replaceChildren();
      results.forEach((pic, i) => {
        const card = create(grid, "button");
        const img = create(card, "img");
        img.loading = "lazy";
        img.decoding = "async";
        showImage(img, pic, pic.sources["240"] ? "240" : sizes.find((s) => pic.sources[s]));
        img.alt = "";
        create(card, "strong", "", pic.title);
        create(card, "span", "", t.styles[pic.style]);
        card.onclick = () => view(results, i, t, lang);
      });
      grid.scrollTop = 0;
      if (dialog.scrollTop && results.length) {
        const overlap = tools.getBoundingClientRect().bottom - grid.getBoundingClientRect().top;
        if (overlap > 0) dialog.scrollTop -= overlap;
      }
    }
    async function load() {
      action.hidden = true;
      message.textContent = t.loading;
      const catalog = await getCatalog();
      if (!dialog.open) return;
      action.hidden = false;
      if (!catalog.length) {
        message.textContent = t.error;
        action.textContent = t.retry;
        action.onclick = load;
        return;
      }
      buildTabs();
      const compare = new Intl.Collator(lang);
      items = catalog.map((entry) => describe(entry, lang)).sort((a, b) => a.category - b.category || compare.compare(a.title, b.title) || a.style - b.style);
      filter();
    }
    search.oninput = filter;
    styles.onchange = filter;
    grid.hidden = true;
    filter();
    dialog.showModal();
    void load();
  }
  function initGallery() {
    const open = document.querySelector("#browse-wallpapers");
    if (!open) return;
    const summary = create(open.parentElement, "div", "sr-counts");
    open.before(summary);
    const total = create(open, "b", "sr-count");
    let initialized = false;
    translated((locale2) => {
      const lang = locale2 === "it" || locale2 === "la" ? "en" : locale2;
      if (!initialized) wallpaperPreview(lang, [], groupLabels(lang, []));
      open.querySelector("span").textContent = strings[lang].open;
      open.onclick = () => browse(lang);
      open.hidden = false;
      void getCatalog().then((entries) => {
        if (!entries.length) return;
        const pictures = entries.map((e) => describe(e, lang));
        initialized = true;
        wallpaperPreview(lang, pictures, groupLabels(lang, []));
        total.textContent = "(" + pictures.length + ")";
        summary.replaceChildren();
        const picker = categoryPicker(summary, lang);
        const show = create(summary, "button", "sr-open-category", strings[lang].show);
        show.type = "button";
        show.setAttribute("aria-haspopup", "dialog");
        show.onclick = () => browse(lang, Number(picker.value));
        groupLabels(lang).forEach((label, i) => {
          const n = i ? pictures.filter((pic) => pic.memberships.includes(i)).length : pictures.length;
          if (!n) return;
          picker.add(new Option(label + " (" + n + ")", String(i)));
          if (!i) return;
          const link = create(summary, "button", "", label);
          link.type = "button";
          link.setAttribute("aria-haspopup", "dialog");
          create(link, "b", "sr-count", "(" + n + ")");
          link.onclick = () => browse(lang, i);
        });
      });
    });
  }

  // src/hero-prayers.ts
  var headings = {
    de: { mysteries: "Betrachtung der", mary: "Zeit f\xFCr", saints: "Beten mit", jesus: "Jesus Christus" },
    pl: { mysteries: "Rozwa\u017Canie tajemnic", mary: "Czas na", saints: "M\xF3dl si\u0119 ze", jesus: "Jezus Chrystus" },
    en: { mysteries: "Meditating on the mysteries of the", mary: "Time for", saints: "Pray with", jesus: "Jesus Christ" },
    fr: { mysteries: "M\xE9ditation des myst\xE8res du", mary: "Un temps pour", saints: "Prier avec", jesus: "J\xE9sus-Christ" },
    es: { mysteries: "Meditaci\xF3n de los misterios del", mary: "Tiempo de", saints: "Reza con", jesus: "Jesucristo" },
    pt: { mysteries: "Medita\xE7\xE3o dos mist\xE9rios do", mary: "Tempo de", saints: "Reze com", jesus: "Jesus Cristo" }
  };
  var mysterySets = ["joyful", "luminous", "sorrowful", "glorious"];
  var shrine = (id, place, country, text) => ({ id, category: "mary", place, country, text });
  var regions = /* @__PURE__ */ new Map();
  function heroPlace(motif, lang) {
    if (!motif.place || !motif.country) return "";
    let names2 = regions.get(lang);
    if (!names2) {
      names2 = new Intl.DisplayNames(lang, { type: "region" });
      regions.set(lang, names2);
    }
    const place = motif.id === "pmkdus" ? parishName[lang] : motif.place;
    return place + " \xB7 " + names2.of(motif.country);
  }
  var saint = (id, gender, text, blessed = false) => ({ id, category: "saints", gender, text, blessed });
  var christ = (id, text) => ({ id, category: "jesus", text });
  var mysteryCaptions = {
    de: ["freudenreiches Geheimnis", "lichtreiches Geheimnis", "schmerzhaftes Geheimnis", "glorreiches Geheimnis"],
    pl: ["tajemnica radosna", "tajemnica \u015Bwiat\u0142a", "tajemnica bolesna", "tajemnica chwalebna"],
    en: ["Joyful Mystery", "Luminous Mystery", "Sorrowful Mystery", "Glorious Mystery"],
    fr: ["myst\xE8re joyeux", "myst\xE8re lumineux", "myst\xE8re douloureux", "myst\xE8re glorieux"],
    es: ["misterio gozoso", "misterio luminoso", "misterio doloroso", "misterio glorioso"],
    pt: ["mist\xE9rio gozoso", "mist\xE9rio luminoso", "mist\xE9rio doloroso", "mist\xE9rio glorioso"]
  };
  var ordinals = {
    de: ["1.", "2.", "3.", "4.", "5."],
    pl: ["I", "II", "III", "IV", "V"],
    en: ["First", "Second", "Third", "Fourth", "Fifth"],
    fr: ["Premier", "Deuxi\xE8me", "Troisi\xE8me", "Quatri\xE8me", "Cinqui\xE8me"],
    es: ["Primer", "Segundo", "Tercer", "Cuarto", "Quinto"],
    pt: ["Primeiro", "Segundo", "Terceiro", "Quarto", "Quinto"]
  };
  function mysteryCaption(motif, lang) {
    if (!motif.mysterySet) return "";
    const label = mysteryCaptions[lang][mysterySets.indexOf(motif.mysterySet)];
    const numeral = /^(I{1,3}|IV|V)\.\s/.exec(motif.names?.[lang] ?? "")?.[1];
    const prefix = numeral && ordinals[lang][ordinals.pl.indexOf(numeral)];
    return [prefix, label].filter(Boolean).join(" ");
  }
  function heroTitle(motif, lang) {
    const opening = headings[lang][motif.category];
    const [name, , afterHeading = ""] = motif.text[lang];
    const custom = motif.opening?.[lang];
    if (custom) return [custom, name];
    if (motif.category !== "saints") return [opening + afterHeading, name];
    const female = motif.gender === "f";
    const prefix = motif.blessed ? {
      de: "sel.",
      pl: "b\u0142.",
      en: "Bl.",
      fr: female ? "Bse" : "Bx",
      es: female ? "Bta." : "Bto.",
      pt: "B."
    }[lang] : {
      de: "hl.",
      pl: "\u015Bw.",
      en: "St.",
      fr: female ? "Ste" : "St",
      es: female ? "Sta." : "S.",
      pt: female ? "Sta." : "S."
    }[lang];
    const article = lang === "de" ? female ? " der" : " dem" : "";
    if (lang === "pl" && motif.blessed) return ["M\xF3dl si\u0119 z", prefix + "\xA0" + name];
    return [opening + article, prefix + "\xA0" + name];
  }
  var motifs = [
    shrine("pmkdus", "PMK D\xFCsseldorf", "DE", {
      de: ["Heimat", "Maria, K\xF6nigin der Polen im Ausland, lass uns in unserer Pfarrei f\xFCreinander da sein."],
      pl: ["modlitw\u0119 za Poloni\u0119", "Maryjo, Kr\xF3lowo Polonii Zagranicznej, pom\xF3\u017C nam tworzy\u0107 w naszej parafii dom dla ka\u017Cdego."],
      en: ["belonging", "Mary, Queen of Poles abroad, help us make our parish a home for everyone."],
      fr: ["accueillir", "Marie, Reine des Polonais \xE0 l\u2019\xE9tranger, aide-nous \xE0 accueillir chacun dans notre paroisse."],
      es: ["acoger", "Mar\xEDa, Reina de los polacos en el extranjero, ay\xFAdanos a hacer de nuestra parroquia un hogar para todos."],
      pt: ["acolher", "Maria, Rainha dos polacos no estrangeiro, ajuda-nos a fazer da nossa par\xF3quia uma casa para todos."]
    }),
    shrine("fatima", "F\xE1tima", "PT", {
      de: ["Hoffnung", "Maria, lass aus jedem Ave Maria eine Bitte um Frieden werden."],
      pl: ["nadziej\u0119", "Maryjo, niech ka\u017Cde Zdrowa\u015B Maryjo b\u0119dzie pro\u015Bb\u0105 o pok\xF3j."],
      en: ["hope", "Mary, let every Hail Mary become a prayer for peace."],
      fr: ["esp\xE9rer", "Marie, que chaque Je vous salue Marie soit une pri\xE8re pour la paix."],
      es: ["esperanza", "Mar\xEDa, que cada avemar\xEDa sea una oraci\xF3n por la paz."],
      pt: ["esperan\xE7a", "Maria, que cada ave-maria seja uma ora\xE7\xE3o pela paz."]
    }),
    shrine("guadalupe", "Guadalupe", "MX", {
      de: ["Vertrauen", "Maria, erinnere mich daran, dass ich bei dir geborgen bin."],
      pl: ["ufno\u015B\u0107", "Maryjo, przypomnij mi, \u017Ce jestem pod Twoj\u0105 opiek\u0105."],
      en: ["trust", "Mary, remind me that I am safe in your care."],
      fr: ["la confiance", "Marie, rappelle-moi que je suis sous ta protection."],
      es: ["confianza", "Mar\xEDa, recu\xE9rdame que estoy bajo tu amparo."],
      pt: ["confian\xE7a", "Maria, lembra-me que estou sob a tua prote\xE7\xE3o."]
    }),
    shrine("lourdes", "Lourdes", "FR", {
      de: ["Stille", "Maria, sei bei denen, die heute auf eine Diagnose warten."],
      pl: ["cisz\u0119", "Maryjo, b\u0105d\u017A przy tych, kt\xF3rzy dzi\u015B czekaj\u0105 na diagnoz\u0119."],
      en: ["stillness", "Mary, stay with those waiting for a diagnosis today."],
      fr: ["le silence", "Marie, reste aupr\xE8s de ceux qui attendent un diagnostic."],
      es: ["silencio", "Mar\xEDa, acompa\xF1a a quienes hoy esperan un diagn\xF3stico."],
      pt: ["sil\xEAncio", "Maria, acompanha quem hoje espera um diagn\xF3stico."]
    }),
    shrine("czestochowa", "Cz\u0119stochowa", "PL", {
      de: ["Geborgenheit", "Schwarze Madonna, nimm meine Familie unter deinen Schutz."],
      pl: ["blisko\u015B\u0107", "Czarna Madonno, we\u017A moj\u0105 rodzin\u0119 pod swoj\u0105 opiek\u0119."],
      en: ["comfort", "Black Madonna, hold my family close and keep us safe."],
      fr: ["le r\xE9confort", "Vierge noire, prends ma famille sous ta protection."],
      es: ["consuelo", "Virgen Negra, acoge a mi familia bajo tu protecci\xF3n."],
      pt: ["consolo", "Virgem Negra, acolhe a minha fam\xEDlia sob a tua prote\xE7\xE3o."]
    }),
    shrine("mariazell", "Mariazell", "AT", {
      de: ["Dankbarkeit", "Maria, danke f\xFCr die Menschen, die ein St\xFCck Weg mit mir gehen."],
      pl: ["wdzi\u0119czno\u015B\u0107", "Maryjo, dzi\u0119kuj\u0119 za ludzi, kt\xF3rzy id\u0105 ze mn\u0105 przez \u017Cycie."],
      en: ["gratitude", "Mary, thank you for the people who walk beside me."],
      fr: ["dire merci", "Marie, merci pour ceux qui font un bout de chemin avec moi."],
      es: ["dar gracias", "Mar\xEDa, gracias por quienes caminan a mi lado."],
      pt: ["gratid\xE3o", "Maria, agrade\xE7o por quem caminha ao meu lado."]
    }),
    shrine("aparecida", "Aparecida", "BR", {
      de: ["Zuversicht", "Maria, steh denen bei, die heute mit leeren H\xE4nden heimkehren."],
      pl: ["otuch\u0119", "Maryjo, b\u0105d\u017A przy tych, kt\xF3rzy dzi\u015B wracaj\u0105 z pustymi r\u0119kami."],
      en: ["courage", "Mary, be with all who come home empty-handed today."],
      fr: ["le courage", "Marie, accompagne ceux qui rentrent les mains vides ce soir."],
      es: ["\xE1nimo", "Mar\xEDa, acompa\xF1a a quienes hoy vuelven a casa con las manos vac\xEDas."],
      pt: ["\xE2nimo", "Maria, acompanha quem hoje volta para casa de m\xE3os vazias."]
    }),
    shrine("knock", "Knock", "IE", {
      de: ["N\xE4he", "Maria, bleib bei mir, wenn mir die Worte zum Beten fehlen."],
      pl: ["obecno\u015B\u0107", "Maryjo, zosta\u0144 przy mnie, gdy brakuje mi s\u0142\xF3w do modlitwy."],
      en: ["closeness", "Mary, stay beside me when I cannot find the words to pray."],
      fr: ["\xEAtre l\xE0", "Marie, reste pr\xE8s de moi quand les mots me manquent pour prier."],
      es: ["cercan\xEDa", "Mar\xEDa, qu\xE9date conmigo cuando me falten palabras para rezar."],
      pt: ["proximidade", "Maria, fica comigo quando me faltarem palavras para rezar."]
    }),
    shrine("gietrzwald", "Gietrzwa\u0142d", "PL", {
      de: ["Gebet", "Maria, hilf mir, heute eine Perle lang ganz bei Jesus zu sein."],
      pl: ["modlitw\u0119", "Maryjo, pom\xF3\u017C mi przy tym paciorku skupi\u0107 si\u0119 tylko na Jezusie."],
      en: ["prayer", "Mary, help me give Jesus my full attention for this one bead."],
      fr: ["prier", "Marie, que je sois tout \xE0 J\xE9sus le temps d\u2019un grain du chapelet."],
      es: ["oraci\xF3n", "Mar\xEDa, ay\xFAdame a pensar solo en Jes\xFAs al pasar esta cuenta."],
      pt: ["ora\xE7\xE3o", "Maria, ajuda-me a pensar s\xF3 em Jesus ao passar esta conta do ter\xE7o."]
    }),
    shrine("loreto", "Loreto", "IT", {
      de: ["Familie", "Maria, lass an unserem Tisch immer Platz f\xFCr einen Gast sein."],
      pl: ["dom", "Maryjo, niech przy naszym stole zawsze b\u0119dzie miejsce dla go\u015Bcia."],
      en: ["home", "Mary, may there always be room for a guest at our table."],
      fr: ["accueillir", "Marie, qu\u2019il y ait toujours une place \xE0 notre table pour un invit\xE9."],
      es: ["acoger", "Mar\xEDa, que siempre haya sitio para un invitado en nuestra mesa."],
      pt: ["acolher", "Maria, que sempre haja lugar para mais algu\xE9m \xE0 nossa mesa."]
    }),
    shrine("montserrat", "Montserrat", "ES", {
      de: ["Weitblick", "Maria, lass mich \xFCber die Sorgen dieses Tages hinausblicken."],
      pl: ["refleksj\u0119", "Maryjo, pom\xF3\u017C mi spojrze\u0107 dalej ni\u017C dzisiejsze troski."],
      en: ["perspective", "Mary, help me see beyond the worries of this day."],
      fr: ["voir plus loin", "Marie, aide-moi \xE0 voir au-del\xE0 des soucis de ce jour."],
      es: ["mirar lejos", "Mar\xEDa, ay\xFAdame a ver m\xE1s all\xE1 de las preocupaciones de hoy."],
      pt: ["olhar adiante", "Maria, ajuda-me a ver al\xE9m das preocupa\xE7\xF5es de hoje."]
    }),
    shrine("kibeho", "Kibeho", "RW", {
      de: ["Vers\xF6hnung", "Maria, gib mir den Mut, um Verzeihung zu bitten."],
      pl: ["pojednanie", "Maryjo, dodaj mi odwagi, by poprosi\u0107 o przebaczenie."],
      en: ["reconciliation", "Mary, give me the courage to ask for forgiveness."],
      fr: ["le pardon", "Marie, donne-moi le courage de demander pardon."],
      es: ["reconciliaci\xF3n", "Mar\xEDa, dame la valent\xEDa de pedir perd\xF3n."],
      pt: ["reconcilia\xE7\xE3o", "Maria, d\xE1-me coragem para pedir perd\xE3o."]
    }),
    shrine("velankanni", "Velankanni", "IN", {
      de: ["F\xFCrsorge", "Maria, st\xE4rke alle, die diese Nacht an einem Krankenbett wachen."],
      pl: ["trosk\u0119", "Maryjo, umocnij tych, kt\xF3rzy tej nocy czuwaj\u0105 przy chorych."],
      en: ["care", "Mary, give strength to those keeping watch at a bedside tonight."],
      fr: ["prendre soin", "Marie, soutiens ceux qui veillent cette nuit au chevet d\u2019un malade."],
      es: ["cuidar", "Mar\xEDa, fortalece a quienes esta noche velan junto a un enfermo."],
      pt: ["cuidar", "Maria, fortalece quem passa esta noite \xE0 cabeceira de um doente."]
    }),
    shrine("einsiedeln", "Einsiedeln", "CH", {
      de: ["Einkehr", "Maria, hilf mir zu h\xF6ren, was im Alltag so leicht untergeht."],
      pl: ["skupienie", "Maryjo, pom\xF3\u017C mi us\u0142ysze\u0107 to, co ginie w codziennym zgie\u0142ku."],
      en: ["reflection", "Mary, help me hear what the bustle of daily life drowns out."],
      fr: ["se recueillir", "Marie, aide-moi \xE0 entendre ce que couvre le bruit du quotidien."],
      es: ["recogimiento", "Mar\xEDa, ay\xFAdame a escuchar lo que el ruido de cada d\xEDa oculta."],
      pt: ["recolhimento", "Maria, ajuda-me a ouvir o que o barulho do dia a dia abafa."]
    }),
    shrine("banneux", "Banneux", "BE", {
      de: ["Mitgef\xFChl", "Maria, zeig mir, wer heute meine Hilfe braucht und nicht darum bittet."],
      pl: ["wsp\xF3\u0142czucie", "Maryjo, poka\u017C mi, kto dzi\u015B potrzebuje pomocy, cho\u0107 o ni\u0105 nie prosi."],
      en: ["compassion", "Mary, show me who needs my help today but cannot ask."],
      fr: ["la compassion", "Marie, montre-moi qui a besoin de mon aide sans oser la demander."],
      es: ["compasi\xF3n", "Mar\xEDa, mu\xE9strame qui\xE9n necesita mi ayuda y no se atreve a pedirla."],
      pt: ["compaix\xE3o", "Maria, mostra-me quem precisa de ajuda e n\xE3o ousa pedir."]
    }),
    shrine("harissa", "Harissa", "LB", {
      de: ["Frieden", "Maria, breite deine Arme \xFCber die Familien im Libanon aus."],
      pl: ["pok\xF3j", "Maryjo, otocz ramionami rodziny w Libanie."],
      en: ["peace", "Mary, wrap your arms around the families of Lebanon."],
      fr: ["la paix", "Marie, serre dans tes bras les familles du Liban."],
      es: ["paz", "Mar\xEDa, abraza a las familias del L\xEDbano."],
      pt: ["paz", "Maria, abra\xE7a as fam\xEDlias do L\xEDbano."]
    }),
    shrine("lasalette", "La Salette", "FR", {
      de: ["Trost", "Maria, weine mit denen, die ihre Trauer vor anderen verbergen."],
      pl: ["pocieszenie", "Maryjo, p\u0142acz z tymi, kt\xF3rzy ukrywaj\u0105 sw\xF3j smutek przed innymi."],
      en: ["solace", "Mary, weep with those who hide their grief from others."],
      fr: ["la consolation", "Marie, pleure avec ceux qui cachent leur peine aux autres."],
      es: ["consuelo", "Mar\xEDa, llora con quienes esconden su dolor a los dem\xE1s."],
      pt: ["consolo", "Maria, chora com quem esconde a sua dor dos outros."]
    }),
    shrine("vilnius", "Vilnius", "LT", {
      de: ["Erbarmen", "Maria, lass mich heute milder \xFCber andere urteilen."],
      pl: ["mi\u0142osierdzie", "Maryjo, pom\xF3\u017C mi dzi\u015B patrze\u0107 na innych z wi\u0119ksz\u0105 \u0142agodno\u015Bci\u0105."],
      en: ["mercy", "Mary, help me judge others less harshly today."],
      fr: ["la mis\xE9ricorde", "Marie, aide-moi \xE0 porter un regard plus doux sur les autres."],
      es: ["misericordia", "Mar\xEDa, ay\xFAdame a mirar a los dem\xE1s con m\xE1s ternura."],
      pt: ["miseric\xF3rdia", "Maria, ajuda-me a olhar para os outros com mais ternura."]
    }),
    shrine("lujan", "Luj\xE1n", "AR", {
      de: ["Aufbruch", "Maria, begleite alle, die heute fern von zu Hause neu anfangen."],
      pl: ["nowy pocz\u0105tek", "Maryjo, b\u0105d\u017A z tymi, kt\xF3rzy dzi\u015B zaczynaj\u0105 od nowa daleko od domu."],
      en: ["a fresh start", "Mary, walk with those starting over far from home today."],
      fr: ["repartir", "Marie, accompagne ceux qui recommencent leur vie loin de chez eux."],
      es: ["empezar", "Mar\xEDa, acompa\xF1a a quienes hoy empiezan de nuevo lejos de casa."],
      pt: ["recome\xE7ar", "Maria, acompanha quem hoje recome\xE7a a vida longe de casa."]
    }),
    shrine("medjugorje", "Me\u0111ugorje", "BA", {
      de: ["Umkehr", "Maria, begleite mich auf dem Weg zur\xFCck zu deinem Sohn."],
      pl: ["nawr\xF3cenie", "Maryjo, prowad\u017A mnie z powrotem do Twojego Syna."],
      en: ["conversion", "Mary, walk with me on my way back to your Son."],
      fr: ["se convertir", "Marie, accompagne-moi sur le chemin du retour vers ton Fils."],
      es: ["conversi\xF3n", "Mar\xEDa, acomp\xE1\xF1ame de vuelta a tu Hijo."],
      pt: ["convers\xE3o", "Maria, acompanha-me no caminho de volta ao teu Filho."]
    }),
    shrine("neviges", "Neviges", "DE", {
      de: ["Zuflucht", "Maria, gib allen ein Dach, die heute vor verschlossenen T\xFCren stehen."],
      pl: ["schronienie", "Maryjo, daj dach nad g\u0142ow\u0105 tym, kt\xF3rzy dzi\u015B zastali zamkni\u0119te drzwi."],
      en: ["shelter", "Mary, shelter those who have found every door closed today."],
      fr: ["s\u2019abriter", "Marie, abrite ceux qui trouvent toutes les portes ferm\xE9es."],
      es: ["refugio", "Mar\xEDa, cobija a quienes encuentran todas las puertas cerradas."],
      pt: ["ref\xFAgio", "Maria, abriga quem encontra todas as portas fechadas."]
    }),
    shrine("elcobre", "El Cobre", "CU", {
      de: ["N\xE4chstenliebe", "Maria, lass mich die Not meines Nachbarn sehen und handeln."],
      pl: ["mi\u0142o\u015B\u0107 bli\u017Aniego", "Maryjo, pom\xF3\u017C mi dostrzec potrzeb\u0119 s\u0105siada i przyj\u015B\u0107 z pomoc\u0105."],
      en: ["charity", "Mary, help me notice when my neighbour needs a hand and offer mine."],
      fr: ["la charit\xE9", "Marie, aide-moi \xE0 voir les besoins de mon prochain et \xE0 agir."],
      es: ["caridad", "Mar\xEDa, ay\xFAdame a ver la necesidad de mi vecino y a tenderle la mano."],
      pt: ["caridade", "Maria, ajuda-me a perceber quem precisa de uma m\xE3o e a estender a minha."]
    }),
    shrine("lavang", "La Vang", "VN", {
      de: ["Schutz", "Maria, sei den Familien nahe, die auf der Flucht zusammenbleiben wollen."],
      pl: ["opiek\u0119", "Maryjo, czuwaj nad rodzinami, kt\xF3re w drodze na uchod\u017Astwo pragn\u0105 by\u0107 razem."],
      en: ["protection", "Mary, keep families together as they flee danger."],
      fr: ["se prot\xE9ger", "Marie, veille sur les familles qui fuient et veulent rester unies."],
      es: ["protecci\xF3n", "Mar\xEDa, mant\xE9n unidas a las familias que huyen del peligro."],
      pt: ["prote\xE7\xE3o", "Maria, mant\xE9m unidas as fam\xEDlias que fogem do perigo."]
    }),
    shrine("manaoag", "Manaoag", "PH", {
      de: ["Zuh\xF6ren", "Maria, hilf mir, einen leisen Ruf um Hilfe zu h\xF6ren."],
      pl: ["s\u0142uchanie", "Maryjo, pom\xF3\u017C mi us\u0142ysze\u0107 ciche wo\u0142anie o pomoc."],
      en: ["listening", "Mary, help me hear a quiet cry for help."],
      fr: ["\xE9couter", "Marie, aide-moi \xE0 entendre un appel discret au secours."],
      es: ["escuchar", "Mar\xEDa, ay\xFAdame a escuchar a quien pide ayuda en voz baja."],
      pt: ["escutar", "Maria, ajuda-me a ouvir quem pede socorro em voz baixa."]
    }),
    shrine("algiers", "Notre-Dame d\u2019Afrique", "DZ", {
      de: ["Begegnung", "Maria, \xF6ffne mein Herz f\xFCr Menschen, die anders glauben als ich."],
      pl: ["spotkanie", "Maryjo, otw\xF3rz moje serce na ludzi innej wiary."],
      en: ["encounter", "Mary, open my heart to people whose faith differs from mine."],
      fr: ["se rencontrer", "Marie, ouvre mon c\u0153ur \xE0 ceux qui croient autrement que moi."],
      es: ["encuentro", "Mar\xEDa, abre mi coraz\xF3n a quienes tienen otra fe."],
      pt: ["encontro", "Maria, abre o meu cora\xE7\xE3o a quem tem outra f\xE9."]
    }),
    shrine("lichen", "Liche\u0144", "PL", {
      de: ["Erinnerung", "Maria, ich nenne dir die Namen derer, die mir heute fehlen."],
      pl: ["pami\u0119\u0107", "Maryjo, wymieniam przed Tob\u0105 imiona tych, za kt\xF3rymi dzi\u015B t\u0119skni\u0119."],
      en: ["remembrance", "Mary, I bring you the names of those I miss today."],
      fr: ["se souvenir", "Marie, je te confie les noms de ceux qui me manquent aujourd\u2019hui."],
      es: ["recordar", "Mar\xEDa, te conf\xEDo los nombres de quienes hoy echo de menos."],
      pt: ["lembrar", "Maria, entrego-te os nomes daqueles de quem hoje sinto saudade."]
    }),
    shrine("walsingham", "Walsingham", "GB", {
      de: ["Gastfreundschaft", "Maria, lass sich der Fremde bei uns schon an der T\xFCr willkommen f\xFChlen."],
      pl: ["go\u015Bcinno\u015B\u0107", "Maryjo, niech nieznajomy ju\u017C od progu czuje si\u0119 u nas mile widziany."],
      en: ["hospitality", "Mary, may a stranger feel welcome from the moment we open the door."],
      fr: ["l\u2019hospitalit\xE9", "Marie, que l\u2019\xE9tranger se sente accueilli d\xE8s le seuil de notre maison."],
      es: ["hospitalidad", "Mar\xEDa, que el desconocido se sienta bienvenido desde la puerta."],
      pt: ["hospitalidade", "Maria, que o desconhecido se sinta bem-vindo desde a porta."]
    }),
    shrine("sydney", "Sydney", "AU", {
      de: ["Beistand", "Maria, schick mir heute jemanden, dem ich eine Last abnehmen kann."],
      pl: ["wsparcie", "Maryjo, postaw dzi\u015B na mojej drodze kogo\u015B, komu mog\u0119 ul\u017Cy\u0107."],
      en: ["support", "Mary, lead me to someone whose burden I can ease today."],
      fr: ["s\u2019entraider", "Marie, conduis-moi vers quelqu\u2019un dont je peux all\xE9ger le fardeau."],
      es: ["acompa\xF1ar", "Mar\xEDa, gu\xEDame hacia alguien cuya carga pueda aliviar hoy."],
      pt: ["apoiar", "Maria, guia-me at\xE9 algu\xE9m cujo fardo eu possa aliviar hoje."]
    }),
    shrine("zaragoza", "Zaragoza", "ES", {
      de: ["Halt", "Maria, sei mir eine feste S\xE4ule, wenn meine Pl\xE4ne ins Wanken geraten."],
      pl: ["oparcie", "Maryjo, b\u0105d\u017A mi oparciem, gdy chwiej\u0105 si\u0119 moje plany."],
      en: ["strength", "Mary, be my pillar when my plans begin to crumble."],
      fr: ["tenir bon", "Marie, sois mon appui quand mes projets vacillent."],
      es: ["firmeza", "Virgen del Pilar, sost\xE9nme cuando mis planes se tambaleen."],
      pt: ["firmeza", "Maria, sustenta-me quando os meus planos vacilarem."]
    }),
    shrine("akita", "Akita", "JP", {
      de: ["F\xFCrbitte", "Maria, ich bete heute f\xFCr einen Menschen, mit dem ich mich schwertue."],
      pl: ["wstawiennictwo", "Maryjo, modl\u0119 si\u0119 dzi\u015B za osob\u0119, z kt\xF3r\u0105 trudno mi si\u0119 porozumie\u0107."],
      en: ["intercession", "Mary, today I pray for someone I find hard to love."],
      fr: ["interc\xE9der", "Marie, je prie aujourd\u2019hui pour une personne que j\u2019ai du mal \xE0 aimer."],
      es: ["interceder", "Mar\xEDa, hoy rezo por alguien a quien me cuesta amar."],
      pt: ["interceder", "Maria, hoje rezo por algu\xE9m que tenho dificuldade em amar."]
    }),
    shrine("sheshan", "Sheshan", "CN", {
      de: ["Einheit", "Maria, verbinde uns im Gebet mit den Christen in China."],
      pl: ["jedno\u015B\u0107", "Maryjo, z\u0142\u0105cz nas w modlitwie z chrze\u015Bcijanami w Chinach."],
      en: ["unity", "Mary, unite us in prayer with Christians in China."],
      fr: ["l\u2019unit\xE9", "Marie, unis-nous dans la pri\xE8re aux chr\xE9tiens de Chine."],
      es: ["unidad", "Mar\xEDa, \xFAnenos en oraci\xF3n a los cristianos de China."],
      pt: ["unidade", "Maria, une-nos em ora\xE7\xE3o aos crist\xE3os da China."]
    }),
    shrine("pompeii", "Pompei", "IT", {
      de: ["Rosenkranzgebet", "Maria, nimm jede Bitte an, die ich Perle f\xFCr Perle vor dich bringe."],
      pl: ["r\xF3\u017Caniec", "Maryjo, przyjmij ka\u017Cd\u0105 pro\u015Bb\u0119, kt\xF3r\u0105 przynosz\u0119 Ci paciorek po paciorku."],
      en: ["the Rosary", "Mary, receive each intention I bring you, bead by bead."],
      fr: ["le rosaire", "Marie, accueille chaque intention que je te confie, grain apr\xE8s grain."],
      es: ["el rosario", "Mar\xEDa, acoge cada intenci\xF3n que te conf\xEDo, cuenta a cuenta."],
      pt: ["o ter\xE7o", "Maria, acolhe cada inten\xE7\xE3o que te confio, conta por conta."]
    }),
    shrine("syracuse", "Siracusa", "IT", {
      de: ["Tr\xE4nen", "Maria, bei dir muss ich meine Tr\xE4nen nicht zur\xFCckhalten."],
      pl: ["\u0142zy", "Maryjo, przy Tobie nie musz\u0119 powstrzymywa\u0107 \u0142ez."],
      en: ["tears", "Mary, with you I need not hold back my tears."],
      fr: ["les larmes", "Marie, aupr\xE8s de toi je peux laisser couler mes larmes."],
      es: ["l\xE1grimas", "Mar\xEDa, a tu lado puedo dejar que broten mis l\xE1grimas."],
      pt: ["l\xE1grimas", "Maria, junto de ti posso deixar correr as l\xE1grimas."]
    }),
    shrine("altoet", "Alt\xF6tting", "DE", {
      de: ["Heimkehr", "Maria, f\xFChre die Menschen sicher heim, auf die wir heute warten."],
      pl: ["powr\xF3t", "Maryjo, przyprowad\u017A bezpiecznie do domu tych, na kt\xF3rych dzi\u015B czekamy."],
      en: ["coming home", "Mary, bring home safely the people we are waiting for today."],
      fr: ["le retour", "Marie, ram\xE8ne sains et saufs ceux que nous attendons aujourd\u2019hui."],
      es: ["volver", "Mar\xEDa, trae a salvo a casa a quienes esperamos hoy."],
      pt: ["voltar", "Maria, traz de volta em seguran\xE7a aqueles que esperamos hoje."]
    }),
    shrine("beauraing", "Beauraing", "BE", {
      de: ["Herzensg\xFCte", "Maria mit dem goldenen Herzen, mach mein Herz gro\xDFz\xFCgig."],
      pl: ["dobro\u0107", "Maryjo o z\u0142otym sercu, uczy\u0144 moje serce hojnym."],
      en: ["kindness", "Mary of the golden heart, make my heart generous."],
      fr: ["la bont\xE9", "Marie au c\u0153ur d\u2019or, rends mon c\u0153ur g\xE9n\xE9reux."],
      es: ["bondad", "Mar\xEDa de coraz\xF3n de oro, haz generoso mi coraz\xF3n."],
      pt: ["bondade", "Maria de cora\xE7\xE3o de ouro, torna generoso o meu cora\xE7\xE3o."]
    }),
    shrine("pontmain", "Pontmain", "FR", {
      de: ["Ausdauer", "Maria, hilf mir weiterzubeten, auch wenn ich noch keine Antwort sehe."],
      pl: ["wytrwa\u0142o\u015B\u0107", "Maryjo, pom\xF3\u017C mi trwa\u0107 w modlitwie, gdy nie widz\u0119 jeszcze odpowiedzi."],
      en: ["perseverance", "Mary, help me keep praying while I wait for an answer."],
      fr: ["pers\xE9v\xE9rer", "Marie, aide-moi \xE0 continuer de prier quand la r\xE9ponse tarde."],
      es: ["perseverar", "Mar\xEDa, ay\xFAdame a seguir rezando mientras espero una respuesta."],
      pt: ["perseverar", "Maria, ajuda-me a continuar a rezar enquanto espero uma resposta."]
    }),
    shrine("paris", "Rue du Bac \xB7 Paris", "FR", {
      de: ["Gnade", "Maria, mit offenen H\xE4nden bitte ich um die Gnade f\xFCr diesen Tag."],
      pl: ["\u0142ask\u0119", "Maryjo, z otwartymi d\u0142o\u0144mi prosz\u0119 o \u0142ask\u0119 na ten dzie\u0144."],
      en: ["grace", "Mary, with open hands I ask for the grace I need today."],
      fr: ["la gr\xE2ce", "Marie, les mains ouvertes, je demande la gr\xE2ce de ce jour."],
      es: ["gracia", "Mar\xEDa, con las manos abiertas pido la gracia que necesito hoy."],
      pt: ["gra\xE7a", "Maria, de m\xE3os abertas, pe\xE7o a gra\xE7a de que preciso hoje."]
    }),
    shrine("lepuy", "Le Puy-en-Velay", "FR", {
      de: ["Pilgerschaft", "Maria, segne den ersten Schritt aller, die heute als Pilger aufbrechen."],
      pl: ["pielgrzymk\u0119", "Maryjo, pob\u0142ogos\u0142aw pierwszy krok tych, kt\xF3rzy dzi\u015B ruszaj\u0105 na pielgrzymk\u0119."],
      en: ["pilgrimage", "Mary, bless the first step of every pilgrim setting out today."],
      fr: ["le p\xE8lerinage", "Marie, b\xE9nis le premier pas des p\xE8lerins qui partent aujourd\u2019hui."],
      es: ["peregrinar", "Mar\xEDa, bendice el primer paso de quienes hoy salen de peregrinaci\xF3n."],
      pt: ["peregrinar", "Maria, aben\xE7oa o primeiro passo de quem hoje parte em peregrina\xE7\xE3o."]
    }),
    shrine("rocamadour", "Rocamadour", "FR", {
      de: ["Mut", "Maria, gib mir Kraft f\xFCr die n\xE4chste Stufe, wenn der Weg steil wird."],
      pl: ["odwag\u0119", "Maryjo, daj mi si\u0142\u0119 na kolejny stopie\u0144, gdy droga staje si\u0119 stroma."],
      en: ["courage", "Mary, give me strength for one more step when the path grows steep."],
      fr: ["oser", "Marie, donne-moi la force de gravir encore une marche quand la pente se raidit."],
      es: ["valor", "Mar\xEDa, dame fuerzas para subir un pelda\xF1o m\xE1s cuando el camino se empine."],
      pt: ["coragem", "Maria, d\xE1-me for\xE7a para subir mais um degrau quando o caminho for \xEDngreme."]
    }),
    shrine("siluva", "\u0160iluva", "LT", {
      de: ["Glauben", "Maria, wecke neu in mir das Vertrauen, mit dem ich als Kind gebetet habe."],
      pl: ["wiar\u0119", "Maryjo, obud\u017A we mnie dzieci\u0119c\u0105 ufno\u015B\u0107 w modlitwie."],
      en: ["faith", "Mary, renew the trust with which I prayed as a child."],
      fr: ["croire", "Marie, ravive en moi la confiance de mes pri\xE8res d\u2019enfant."],
      es: ["creer", "Mar\xEDa, renueva en m\xED la confianza de mis oraciones de infancia."],
      pt: ["crer", "Maria, renova em mim a confian\xE7a das minhas ora\xE7\xF5es de crian\xE7a."]
    }),
    shrine("mariabist", "Marija Bistrica", "HR", {
      de: ["Gemeinschaft", "Maria, bring uns als Familie wieder zum gemeinsamen Gebet zusammen."],
      pl: ["wsp\xF3lnot\u0119", "Maryjo, zgromad\u017A nasz\u0105 rodzin\u0119 na wsp\xF3lnej modlitwie."],
      en: ["fellowship", "Mary, bring our family together again in prayer."],
      fr: ["la communion", "Marie, rassemble \xE0 nouveau notre famille pour prier."],
      es: ["comunidad", "Mar\xEDa, re\xFAne de nuevo a nuestra familia para rezar."],
      pt: ["comunh\xE3o", "Maria, re\xFAne de novo a nossa fam\xEDlia em ora\xE7\xE3o."]
    }),
    shrine("zarvany", "Zarvanytsia", "UA", {
      de: ["Frieden", "Maria, beh\xFCte die Kinder der Ukraine und schenke ihnen eine ruhige Nacht."],
      pl: ["pok\xF3j", "Maryjo, strze\u017C dzieci Ukrainy i daj im spokojn\u0105 noc."],
      en: ["peace", "Mary, protect the children of Ukraine and grant them a quiet night."],
      fr: ["la paix", "Marie, prot\xE8ge les enfants d\u2019Ukraine et donne-leur une nuit paisible."],
      es: ["paz", "Mar\xEDa, protege a los ni\xF1os de Ucrania y dales una noche tranquila."],
      pt: ["paz", "Maria, protege as crian\xE7as da Ucr\xE2nia e d\xE1-lhes uma noite tranquila."]
    }),
    shrine("levoca", "Levo\u010Da", "SK", {
      de: ["Weggef\xE4hrten", "Maria, zeige mir, wer auf dem Weg zur\xFCckbleibt und mich braucht."],
      pl: ["towarzyszy", "Maryjo, poka\u017C mi, kto zostaje w tyle i potrzebuje mojej pomocy."],
      en: ["companions", "Mary, show me who is falling behind and needs a companion."],
      fr: ["cheminer", "Marie, montre-moi qui reste en arri\xE8re et a besoin de moi."],
      es: ["caminar juntos", "Mar\xEDa, mu\xE9strame qui\xE9n se queda atr\xE1s y necesita compa\xF1\xEDa."],
      pt: ["caminhar juntos", "Maria, mostra-me quem fica para tr\xE1s e precisa de companhia."]
    }),
    shrine("kalwaria", "Kalwaria Zebrzydowska", "PL", {
      de: ["Beistand", "Maria, lehre mich, bei einem leidenden Menschen auszuharren."],
      pl: ["blisko\u015B\u0107", "Maryjo, naucz mnie trwa\u0107 przy cz\u0142owieku, kt\xF3ry cierpi."],
      en: ["presence", "Mary, teach me to stay beside someone who is suffering."],
      fr: ["\xEAtre l\xE0", "Marie, apprends-moi \xE0 rester aupr\xE8s de celui qui souffre."],
      es: ["acompa\xF1ar", "Mar\xEDa, ens\xE9\xF1ame a permanecer junto a quien sufre."],
      pt: ["acompanhar", "Maria, ensina-me a permanecer ao lado de quem sofre."]
    }),
    shrine("nazareth", "Nazareth", "IL", {
      de: ["ein Ja", "Maria, hilf mir, Gottes Ruf auch im ganz gew\xF6hnlichen Alltag zu h\xF6ren."],
      pl: ["zgod\u0119", "Maryjo, pom\xF3\u017C mi us\u0142ysze\u0107 g\u0142os Boga w zwyk\u0142ych sprawach dnia."],
      en: ["saying yes", "Mary, help me hear God\u2019s call in the ordinary tasks of today."],
      fr: ["dire oui", "Marie, aide-moi \xE0 entendre l\u2019appel de Dieu dans les t\xE2ches du jour."],
      es: ["decir s\xED", "Mar\xEDa, ay\xFAdame a o\xEDr la llamada de Dios en las tareas de cada d\xEDa."],
      pt: ["dizer sim", "Maria, ajuda-me a ouvir o chamado de Deus nas tarefas de cada dia."]
    }),
    shrine("carmel", "Haifa", "IL", {
      de: ["Sammlung", "Maria, sammle meine zerstreuten Gedanken zum Gebet."],
      pl: ["skupienie", "Maryjo, zbierz moje rozproszone my\u015Bli do modlitwy."],
      en: ["quiet", "Mary, gather my scattered thoughts into prayer."],
      fr: ["se recueillir", "Marie, rassemble mes pens\xE9es dispers\xE9es pour la pri\xE8re."],
      es: ["recogimiento", "Mar\xEDa, recoge mis pensamientos dispersos para la oraci\xF3n."],
      pt: ["recolhimento", "Maria, re\xFAne os meus pensamentos dispersos para a ora\xE7\xE3o."]
    }),
    shrine("zeitoun", "Zeitoun", "EG", {
      de: ["Licht", "Maria, zeig mir in dieser Nacht ein Zeichen der Hoffnung."],
      pl: ["\u015Bwiat\u0142o", "Maryjo, uka\u017C mi tej nocy znak nadziei."],
      en: ["light", "Mary, show me a sign of hope in the night."],
      fr: ["la lumi\xE8re", "Marie, montre-moi dans la nuit un signe d\u2019esp\xE9rance."],
      es: ["luz", "Mar\xEDa, mu\xE9strame en la noche una se\xF1al de esperanza."],
      pt: ["luz", "Maria, mostra-me nesta noite um sinal de esperan\xE7a."]
    }),
    shrine("yama", "Yamoussoukro", "CI", {
      de: ["Frieden", "Maria, segne die Menschen, die zwischen verfeindeten Nachbarn vermitteln."],
      pl: ["pok\xF3j", "Maryjo, b\u0142ogos\u0142aw tym, kt\xF3rzy godz\u0105 zwa\u015Bnionych s\u0105siad\xF3w."],
      en: ["peace", "Mary, bless those who bring feuding neighbours together."],
      fr: ["la paix", "Marie, b\xE9nis ceux qui rapprochent des voisins en conflit."],
      es: ["paz", "Mar\xEDa, bendice a quienes ayudan a reconciliar a vecinos enfrentados."],
      pt: ["paz", "Maria, aben\xE7oa quem ajuda a reconciliar vizinhos em conflito."]
    }),
    shrine("kiwamir", "Kiwamirembe", "UG", {
      de: ["Verst\xE4ndigung", "Maria, bewahre mich vor dem Wort, das den Streit neu entfacht."],
      pl: ["porozumienie", "Maryjo, powstrzymaj mnie przed s\u0142owem, kt\xF3re na nowo rozpali sp\xF3r."],
      en: ["understanding", "Mary, keep me from saying the word that would rekindle a quarrel."],
      fr: ["le dialogue", "Marie, retiens le mot qui rallumerait la dispute."],
      es: ["entendernos", "Mar\xEDa, ay\xFAdame a callar la palabra que reavivar\xEDa la pelea."],
      pt: ["o di\xE1logo", "Maria, ajuda-me a calar a palavra que reacenderia a discuss\xE3o."]
    }),
    shrine("meryemana", "Meryem Ana Evi", "TR", {
      de: ["Ruhe", "Maria, lass mich bei dir wie in einem stillen Haus ausruhen."],
      pl: ["odpoczynek", "Maryjo, pozw\xF3l mi odpocz\u0105\u0107 przy Tobie jak w zaciszu domu."],
      en: ["rest", "Mary, let me rest with you as in a quiet home."],
      fr: ["le repos", "Marie, laisse-moi me reposer pr\xE8s de toi comme dans une maison paisible."],
      es: ["descanso", "Mar\xEDa, d\xE9jame descansar contigo como en un hogar tranquilo."],
      pt: ["descanso", "Maria, deixa-me descansar junto de ti como numa casa tranquila."]
    }),
    shrine("chiquin", "Chiquinquir\xE1", "CO", {
      de: ["Erneuerung", "Maria, gib den verblassten Farben meines Glaubens neuen Glanz."],
      pl: ["odnow\u0119", "Maryjo, przywr\xF3\u0107 blask wyblak\u0142ym barwom mojej wiary."],
      en: ["renewal", "Mary, restore the faded colours of my faith."],
      fr: ["le renouveau", "Marie, ravive les couleurs effac\xE9es de ma foi."],
      es: ["renovaci\xF3n", "Mar\xEDa, devuelve el brillo a los colores apagados de mi fe."],
      pt: ["renova\xE7\xE3o", "Maria, devolve o brilho \xE0s cores desbotadas da minha f\xE9."]
    }),
    shrine("lajas", "Las Lajas", "CO", {
      de: ["Br\xFCcken", "Maria, hilf mir, die Kluft zwischen uns mit einem ersten Wort zu \xFCberbr\xFCcken."],
      pl: ["mosty", "Maryjo, pom\xF3\u017C mi pierwszym s\u0142owem przerzuci\u0107 most nad tym, co nas dzieli."],
      en: ["bridges", "Mary, help me bridge the distance between us with a first word."],
      fr: ["b\xE2tir des ponts", "Marie, aide-moi \xE0 franchir d\u2019un premier mot la distance entre nous."],
      es: ["tender puentes", "Mar\xEDa, ay\xFAdame a salvar con una palabra la distancia que nos separa."],
      pt: ["criar pontes", "Maria, ajuda-me a vencer com uma palavra a dist\xE2ncia entre n\xF3s."]
    }),
    shrine("copacabana", "Copacabana", "BO", {
      de: ["Geleit", "Maria, begleite alle, die heute auf dem Wasser unterwegs sind."],
      pl: ["bezpieczn\u0105 drog\u0119", "Maryjo, miej w opiece wszystkich, kt\xF3rzy dzi\u015B p\u0142yn\u0105 po wodzie."],
      en: ["safe passage", "Mary, watch over everyone travelling by water today."],
      fr: ["traverser", "Marie, veille sur tous ceux qui naviguent aujourd\u2019hui."],
      es: ["viajar", "Mar\xEDa, cuida de quienes hoy navegan."],
      pt: ["viajar", "Maria, protege todos os que hoje navegam."]
    }),
    shrine("cartago", "Cartago", "CR", {
      de: ["Demut", "Maria, lass mich das Kleine achten, an dem ich sonst vorbeigehe."],
      pl: ["pokor\u0119", "Maryjo, naucz mnie ceni\u0107 to, co ma\u0142e i tak \u0142atwe do przeoczenia."],
      en: ["humility", "Mary, help me cherish the little things I walk past each day."],
      fr: ["l\u2019humilit\xE9", "Marie, apprends-moi \xE0 aimer les petites choses que je n\xE9glige."],
      es: ["humildad", "Mar\xEDa, ens\xE9\xF1ame a apreciar lo peque\xF1o que suelo pasar por alto."],
      pt: ["humildade", "Maria, ensina-me a valorizar as pequenas coisas que costumo ignorar."]
    }),
    shrine("quebec", "Cap-de-la-Madeleine", "CA", {
      de: ["Treue", "Maria, hilf mir, auch morgen wieder zum Rosenkranz zu greifen."],
      pl: ["wierno\u015B\u0107", "Maryjo, pom\xF3\u017C mi jutro zn\xF3w si\u0119gn\u0105\u0107 po r\xF3\u017Caniec."],
      en: ["faithfulness", "Mary, help me pick up my rosary again tomorrow."],
      fr: ["la fid\xE9lit\xE9", "Marie, aide-moi \xE0 reprendre mon chapelet demain."],
      es: ["fidelidad", "Mar\xEDa, ay\xFAdame a volver a tomar el rosario ma\xF1ana."],
      pt: ["fidelidade", "Maria, ajuda-me a pegar no ter\xE7o de novo amanh\xE3."]
    }),
    shrine("champion", "Champion \xB7 Wisconsin", "US", {
      de: ["Weitergeben", "Maria, gib mir einfache Worte, wenn ein Kind nach Gott fragt."],
      pl: ["dzielenie si\u0119", "Maryjo, daj mi proste s\u0142owa, gdy dziecko pyta o Boga."],
      en: ["sharing", "Mary, give me simple words when a child asks about God."],
      fr: ["transmettre", "Marie, inspire-moi des mots simples quand un enfant m\u2019interroge sur Dieu."],
      es: ["compartir", "Mar\xEDa, dame palabras sencillas cuando un ni\xF1o me pregunte por Dios."],
      pt: ["partilhar", "Maria, d\xE1-me palavras simples quando uma crian\xE7a perguntar por Deus."]
    }),
    saint("francis", "m", {
      de: ["Franziskus", "Herr, zeig mir, wo ich heute den ersten Schritt zum Frieden tun kann."],
      pl: ["Franciszkiem", "Panie, poka\u017C mi, gdzie dzi\u015B mog\u0119 zrobi\u0107 pierwszy krok ku zgodzie."],
      en: ["Francis", "Lord, show me where I can take the first step towards peace today."],
      fr: ["Fran\xE7ois", "Seigneur, montre-moi o\xF9 faire le premier pas vers la paix."],
      es: ["Francisco", "Se\xF1or, mu\xE9strame d\xF3nde puedo dar hoy el primer paso hacia la paz."],
      pt: ["Francisco", "Senhor, mostra-me onde posso dar hoje o primeiro passo para a paz."]
    }),
    saint("clare", "f", {
      de: ["Klara von Assisi", "Jesus, lass mich in der Stille vor dir zur Ruhe kommen."],
      pl: ["Klar\u0105 z Asy\u017Cu", "Jezu, pozw\xF3l mi odpocz\u0105\u0107 w ciszy przed Tob\u0105."],
      en: ["Clare of Assisi", "Jesus, let me rest in the silence of your presence."],
      fr: ["Claire d\u2019Assise", "J\xE9sus, donne-moi de go\xFBter le silence en ta pr\xE9sence."],
      es: ["Clara de As\xEDs", "Jes\xFAs, d\xE9jame descansar en silencio ante ti."],
      pt: ["Clara de Assis", "Jesus, deixa-me descansar em sil\xEAncio na tua presen\xE7a."]
    }),
    saint("bernadette", "f", {
      de: ["Bernadette", "Herr, gib mir den Mut, auch dann die Wahrheit zu sagen, wenn mir keiner glaubt."],
      pl: ["Bernadet\u0105", "Panie, daj mi odwag\u0119 m\xF3wi\u0107 prawd\u0119, nawet gdy nikt mi nie wierzy."],
      en: ["Bernadette", "Lord, give me courage to tell the truth even when no one believes me."],
      fr: ["Bernadette", "Seigneur, aide-moi \xE0 dire la v\xE9rit\xE9 m\xEAme si personne ne me croit."],
      es: ["Bernadette", "Se\xF1or, dame valor para decir la verdad aunque nadie me crea."],
      pt: ["Bernadete", "Senhor, d\xE1-me coragem para dizer a verdade mesmo que ningu\xE9m acredite em mim."]
    }),
    saint("faustina", "f", {
      de: ["Faustina", "Jesus, ich vertraue dir auch das an, was ich mir selbst schwer vergeben kann."],
      pl: ["Faustyn\u0105", "Jezu, powierzam Ci tak\u017Ce to, czego trudno mi sobie wybaczy\u0107."],
      en: ["Faustina", "Jesus, I entrust to you even what I find hard to forgive in myself."],
      fr: ["Faustine", "J\xE9sus, je te confie m\xEAme ce que j\u2019ai du mal \xE0 me pardonner."],
      es: ["Faustina", "Jes\xFAs, te conf\xEDo incluso lo que me cuesta perdonarme."],
      pt: ["Faustina", "Jesus, confio a ti at\xE9 aquilo que me custa perdoar em mim."]
    }),
    saint("joseph", "m", {
      de: ["Josef", "Herr, segne die H\xE4nde, die Tag f\xFCr Tag f\xFCr andere arbeiten."],
      pl: ["J\xF3zefem", "Panie, b\u0142ogos\u0142aw d\u0142oniom, kt\xF3re ka\u017Cdego dnia pracuj\u0105 dla innych."],
      en: ["Joseph", "Lord, bless the hands that work for others day after day."],
      fr: ["Joseph", "Seigneur, b\xE9nis les mains qui travaillent chaque jour pour les autres."],
      es: ["Jos\xE9", "Se\xF1or, bendice las manos que d\xEDa a d\xEDa trabajan por los dem\xE1s."],
      pt: ["Jos\xE9", "Senhor, aben\xE7oa as m\xE3os que trabalham pelos outros todos os dias."]
    }),
    saint("therese", "f", {
      de: ["Th\xE9r\xE8se", "Jesus, zeig mir eine kleine Geste, die heute jemandem guttut."],
      pl: ["Teres\u0105 z Lisieux", "Jezu, podpowiedz mi drobny gest, kt\xF3ry dzi\u015B kogo\u015B ucieszy."],
      en: ["Th\xE9r\xE8se", "Jesus, show me one small kindness I can offer today."],
      fr: ["Th\xE9r\xE8se", "J\xE9sus, inspire-moi un petit geste qui fera du bien \xE0 quelqu\u2019un."],
      es: ["Teresita", "Jes\xFAs, insp\xEDrame un peque\xF1o gesto que hoy alegre a alguien."],
      pt: ["Teresinha", "Jesus, inspira-me um pequeno gesto que alegre algu\xE9m hoje."]
    }),
    saint("benedict", "m", {
      de: ["Benedikt", "Gott, gib meinem Tag einen guten Rhythmus von Arbeit und Gebet."],
      pl: ["Benedyktem", "Bo\u017Ce, nadaj mojemu dniu dobry rytm pracy i modlitwy."],
      en: ["Benedict", "God, give my day a gentle rhythm of work and prayer."],
      fr: ["Beno\xEEt", "Seigneur, donne \xE0 ma journ\xE9e un juste rythme de travail et de pri\xE8re."],
      es: ["Benito", "Se\xF1or, ay\xFAdame a encontrar tiempo para el trabajo y la oraci\xF3n."],
      pt: ["Bento", "Senhor, ajuda-me a encontrar tempo para o trabalho e a ora\xE7\xE3o."]
    }),
    saint("hildegard", "f", {
      de: ["Hildegard", "Sch\xF6pfer, lass mich im kleinsten Blatt deine Lebenskraft erkennen."],
      pl: ["Hildegard\u0105", "Stw\xF3rco, daj mi dostrzec Twoj\u0105 \u017Cyciodajn\u0105 moc w najmniejszym li\u015Bciu."],
      en: ["Hildegard", "Creator, let me see your life-giving power in the smallest leaf."],
      fr: ["Hildegarde", "Cr\xE9ateur, fais-moi voir ta force de vie dans la plus petite feuille."],
      es: ["Hildegarda", "Creador, d\xE9jame ver tu fuerza vital en la hoja m\xE1s peque\xF1a."],
      pt: ["Hildegarda", "Criador, deixa-me ver a tua for\xE7a de vida na menor das folhas."]
    }),
    saint("anthony", "m", {
      de: ["Antonius", "Herr, hilf mir, den Menschen wiederzufinden, den ich aus den Augen verloren habe."],
      pl: ["Antonim", "Panie, pom\xF3\u017C mi odnowi\u0107 wi\u0119\u017A z kim\u015B, kogo od dawna nie widuj\u0119."],
      en: ["Anthony", "Lord, help me reconnect with someone I have lost touch with."],
      fr: ["Antoine", "Seigneur, aide-moi \xE0 retrouver une personne perdue de vue."],
      es: ["Antonio", "Se\xF1or, ay\xFAdame a reencontrarme con alguien de quien me alej\xE9."],
      pt: ["Ant\xF4nio", "Senhor, ajuda-me a reencontrar algu\xE9m de quem me afastei."]
    }),
    saint("dominic", "m", {
      de: ["Dominikus", "Jesus, lass mich beim Rosenkranz dein Leben mit Marias Augen sehen."],
      pl: ["Dominikiem", "Jezu, pozw\xF3l mi w r\xF3\u017Ca\u0144cu patrze\u0107 na Twoje \u017Cycie oczami Maryi."],
      en: ["Dominic", "Jesus, as I pray the Rosary, let me see your life through Mary\u2019s eyes."],
      fr: ["Dominique", "J\xE9sus, au fil du rosaire, fais-moi voir ta vie avec les yeux de Marie."],
      es: ["Domingo", "Jes\xFAs, al rezar el rosario, d\xE9jame ver tu vida con los ojos de Mar\xEDa."],
      pt: ["Domingos", "Jesus, ao rezar o ter\xE7o, deixa-me ver a tua vida com os olhos de Maria."]
    }),
    saint("bakhita", "f", {
      de: ["Bakhita", "Gott, \xF6ffne mir die Augen f\xFCr Menschen, denen die Freiheit genommen wird."],
      pl: ["Bakhit\u0105", "Bo\u017Ce, otw\xF3rz mi oczy na ludzi, kt\xF3rym odbiera si\u0119 wolno\u015B\u0107."],
      en: ["Bakhita", "God, open my eyes to people whose freedom is taken from them."],
      fr: ["Bakhita", "Seigneur, ouvre mes yeux sur ceux que l\u2019on prive de libert\xE9."],
      es: ["Bakhita", "Dios m\xEDo, abre mis ojos a quienes se ven privados de libertad."],
      pt: ["Bakhita", "Senhor, abre os meus olhos para quem perdeu a liberdade."]
    }),
    saint("charbel", "m", {
      de: ["Scharbel", "Herr, hilf mir, den L\xE4rm des Tages f\xFCr ein paar Atemz\xFCge loszulassen."],
      pl: ["Szarbelem", "Panie, pozw\xF3l mi na kilka oddech\xF3w zapomnie\u0107 o zgie\u0142ku dnia."],
      en: ["Charbel", "Lord, let the noise of the day fall away for a few quiet breaths."],
      fr: ["Charbel", "Seigneur, apaise le bruit du jour le temps de quelques respirations."],
      es: ["Ch\xE1rbel", "Se\xF1or, acalla el ruido del d\xEDa mientras respiro en tu presencia."],
      pt: ["Charbel", "Senhor, silencia o ru\xEDdo do dia enquanto respiro na tua presen\xE7a."]
    }),
    saint("andrew", "m", {
      de: ["Andreas", "Jesus, zeig mir, wen ich heute zu dir f\xFChren kann."],
      pl: ["Andrzejem", "Jezu, poka\u017C mi, kogo dzi\u015B mog\u0119 przyprowadzi\u0107 do Ciebie."],
      en: ["Andrew", "Jesus, show me whom I can bring to you today."],
      fr: ["Andr\xE9", "J\xE9sus, montre-moi qui je peux conduire \xE0 toi aujourd\u2019hui."],
      es: ["Andr\xE9s", "Jes\xFAs, mu\xE9strame a qui\xE9n puedo acercar hoy a ti."],
      pt: ["Andr\xE9", "Jesus, mostra-me quem posso levar hoje at\xE9 ti."]
    }),
    saint("james", "m", {
      de: ["Jakobus dem \xC4lteren", "Jesus, begleite mich auf dem n\xE4chsten St\xFCck meines Weges."],
      pl: ["Jakubem Starszym", "Jezu, towarzysz mi na kolejnym odcinku drogi."],
      en: ["James the Greater", "Jesus, walk beside me on the next stretch of my journey."],
      fr: ["Jacques le Majeur", "J\xE9sus, marche avec moi \xE0 la prochaine \xE9tape."],
      es: ["Santiago el Mayor", "Jes\xFAs, acomp\xE1\xF1ame en la pr\xF3xima etapa del camino."],
      pt: ["Tiago Maior", "Jesus, acompanha-me na pr\xF3xima etapa do caminho."]
    }),
    saint("john", "m", {
      de: ["Johannes", "Jesus, lass mich bei denen bleiben, die unter dem Kreuz stehen."],
      pl: ["Janem", "Jezu, pom\xF3\u017C mi zosta\u0107 przy tych, kt\xF3rzy stoj\u0105 pod krzy\u017Cem."],
      en: ["John the Apostle", "Jesus, help me stay with those who stand beneath the cross."],
      fr: ["Jean ap\xF4tre", "J\xE9sus, aide-moi \xE0 rester aupr\xE8s de ceux qui sont au pied de la croix."],
      es: ["Juan ap\xF3stol", "Jes\xFAs, ay\xFAdame a quedarme con quienes est\xE1n al pie de la cruz."],
      pt: ["Jo\xE3o Ap\xF3stolo", "Jesus, ajuda-me a ficar com quem est\xE1 aos p\xE9s da cruz."]
    }),
    saint("philip", "m", {
      de: ["Philippus", "Jesus, zeig mir in deinem Blick die G\xFCte des Vaters."],
      pl: ["Filipem", "Jezu, uka\u017C mi w swoim spojrzeniu dobro\u0107 Ojca."],
      en: ["Philip", "Jesus, let me see the Father\u2019s kindness in your eyes."],
      fr: ["Philippe", "J\xE9sus, r\xE9v\xE8le-moi dans ton regard la bont\xE9 du P\xE8re."],
      es: ["Felipe", "Jes\xFAs, d\xE9jame ver en tu mirada la bondad del Padre."],
      pt: ["Filipe", "Jesus, mostra-me no teu olhar a bondade do Pai."]
    }),
    saint("barthol", "m", {
      de: ["Bartholom\xE4us", "Jesus, du kennst mich. Hilf mir, ehrlich zu sprechen."],
      pl: ["Bart\u0142omiejem", "Jezu, Ty mnie znasz. Naucz mnie m\xF3wi\u0107 szczerze."],
      en: ["Bartholomew", "Jesus, you know me. Help me speak honestly."],
      fr: ["Barth\xE9lemy", "J\xE9sus, tu me connais. Apprends-moi \xE0 parler avec sinc\xE9rit\xE9."],
      es: ["Bartolom\xE9", "Jes\xFAs, t\xFA me conoces. Ens\xE9\xF1ame a hablar con sinceridad."],
      pt: ["Bartolomeu", "Jesus, tu conheces-me. Ensina-me a falar com sinceridade."]
    }),
    saint("thomas", "m", {
      de: ["Apostel Thomas", "Mein Herr und mein Gott, bleib mir in meinen Zweifeln nahe."],
      pl: ["Tomaszem Aposto\u0142em", "Pan m\xF3j i B\xF3g m\xF3j, b\u0105d\u017A blisko w moich w\u0105tpliwo\u015Bciach."],
      en: ["Thomas the Apostle", "My Lord and my God, stay close when I doubt."],
      fr: ["Thomas ap\xF4tre", "Mon Seigneur et mon Dieu, reste pr\xE8s de moi dans le doute."],
      es: ["Tom\xE1s ap\xF3stol", "Se\xF1or m\xEDo y Dios m\xEDo, qu\xE9date a mi lado cuando dude."],
      pt: ["Tom\xE9 Ap\xF3stolo", "Meu Senhor e meu Deus, fica perto de mim quando duvido."]
    }),
    saint("matthew", "m", {
      de: ["Matth\xE4us", "Jesus, ruf mich mitten in meiner Arbeit zu dir."],
      pl: ["Mateuszem", "Jezu, wo\u0142aj mnie do siebie po\u015Br\xF3d pracy."],
      en: ["Matthew", "Jesus, call me to you in the middle of my work."],
      fr: ["Matthieu", "J\xE9sus, appelle-moi \xE0 toi au milieu de mon travail."],
      es: ["Mateo", "Jes\xFAs, ll\xE1mame en medio de mi trabajo."],
      pt: ["Mateus", "Jesus, chama-me no meio do meu trabalho."]
    }),
    saint("jamesless", "m", {
      de: ["Jakobus dem J\xFCngeren", "Jesus, segne das Gute, das im Verborgenen geschieht."],
      pl: ["Jakubem M\u0142odszym", "Jezu, pob\u0142ogos\u0142aw dobro czynione w ukryciu."],
      en: ["James the Less", "Jesus, bless the good done in secret."],
      fr: ["Jacques le Mineur", "J\xE9sus, b\xE9nis le bien accompli en secret."],
      es: ["Santiago el Menor", "Jes\xFAs, bendice el bien que se hace en secreto."],
      pt: ["Tiago Menor", "Jesus, aben\xE7oa o bem feito em segredo."]
    }),
    saint("jude", "m", {
      de: ["Judas Thadd\xE4us", "Jesus, ich vertraue dir an, was mir aussichtslos erscheint."],
      pl: ["Jud\u0105 Tadeuszem", "Jezu, powierzam Ci spraw\u0119, kt\xF3ra wydaje mi si\u0119 beznadziejna."],
      en: ["Jude Thaddeus", "Jesus, I entrust to you what seems hopeless to me."],
      fr: ["Jude Thadd\xE9e", "J\xE9sus, je te confie ce qui me semble sans issue."],
      es: ["Judas Tadeo", "Jes\xFAs, te conf\xEDo lo que me parece imposible."],
      pt: ["Judas Tadeu", "Jesus, confio-te aquilo que me parece sem sa\xEDda."]
    }),
    saint("simon", "m", {
      de: ["Simon dem Zeloten", "Jesus, lenke meinen Eifer auf das, was Frieden schafft."],
      pl: ["Szymonem Gorliwym", "Jezu, skieruj moj\u0105 gorliwo\u015B\u0107 ku temu, co s\u0142u\u017Cy pokojowi."],
      en: ["Simon the Zealot", "Jesus, turn my zeal toward the work of peace."],
      fr: ["Simon le Z\xE9lote", "J\xE9sus, oriente mon z\xE8le vers ce qui construit la paix."],
      es: ["Sim\xF3n el Zelote", "Jes\xFAs, orienta mi entusiasmo hacia lo que construye la paz."],
      pt: ["Sim\xE3o, o Zelote", "Jesus, orienta o meu zelo para aquilo que constr\xF3i a paz."]
    }),
    saint("matthias", "m", {
      de: ["Matthias", "Jesus, gib mir Mut, wenn mir eine neue Aufgabe zuf\xE4llt."],
      pl: ["Maciejem", "Jezu, dodaj mi odwagi, gdy powierzysz mi nowe zadanie."],
      en: ["Matthias", "Jesus, give me courage when a new task falls to me."],
      fr: ["Matthias", "J\xE9sus, donne-moi du courage face \xE0 une nouvelle mission."],
      es: ["Mat\xEDas", "Jes\xFAs, dame valor cuando reciba una nueva tarea."],
      pt: ["Matias", "Jesus, d\xE1-me coragem quando receber uma nova miss\xE3o."]
    }),
    saint("barnabas", "m", {
      de: ["Barnabas", "Jesus, schenke mir ein Wort, das einem anderen Mut macht."],
      pl: ["Barnab\u0105", "Jezu, daj mi s\u0142owo, kt\xF3rym dodam komu\u015B otuchy."],
      en: ["Barnabas", "Jesus, give me a word of encouragement for someone today."],
      fr: ["Barnab\xE9", "J\xE9sus, donne-moi une parole qui redonne courage."],
      es: ["Bernab\xE9", "Jes\xFAs, dame una palabra de aliento para quien la necesite."],
      pt: ["Barnab\xE9", "Jesus, d\xE1-me uma palavra de \xE2nimo para quem dela precisa."]
    }),
    saint("peter", "m", {
      de: ["Petrus", "Jesus, reich mir die Hand, wenn mir der Mut ausgeht."],
      pl: ["Piotrem", "Jezu, podaj mi r\u0119k\u0119, gdy brakuje mi odwagi."],
      en: ["Peter", "Jesus, reach out your hand when my courage fails."],
      fr: ["Pierre", "J\xE9sus, tends-moi la main quand le courage me manque."],
      es: ["Pedro", "Jes\xFAs, ti\xE9ndeme la mano cuando me falte valor."],
      pt: ["Pedro", "Jesus, estende-me a m\xE3o quando me faltar coragem."]
    }),
    saint("paul", "m", {
      de: ["Paulus", "Herr, schenke mir ein Wort, das einem anderen Menschen Mut macht."],
      pl: ["Paw\u0142em", "Panie, daj mi s\u0142owo, kt\xF3rym dodam komu\u015B otuchy."],
      en: ["Paul", "Lord, give me words that will lift someone\u2019s spirits."],
      fr: ["Paul", "Seigneur, donne-moi un mot qui redonne courage \xE0 quelqu\u2019un."],
      es: ["Pablo", "Se\xF1or, dame una palabra que pueda animar a alguien."],
      pt: ["Paulo", "Senhor, d\xE1-me uma palavra que leve \xE2nimo a algu\xE9m."]
    }),
    saint("magdalene", "f", {
      de: ["Maria Magdalena", "Jesus, lass mich deine Stimme erkennen, wenn du mich beim Namen rufst."],
      pl: ["Mari\u0105 Magdalen\u0105", "Jezu, daj mi rozpozna\u0107 Tw\xF3j g\u0142os, gdy wo\u0142asz mnie po imieniu."],
      en: ["Mary Magdalene", "Jesus, let me know your voice when you call me by name."],
      fr: ["Marie Madeleine", "J\xE9sus, fais-moi reconna\xEEtre ta voix quand tu m\u2019appelles par mon nom."],
      es: ["Mar\xEDa Magdalena", "Jes\xFAs, ay\xFAdame a reconocer tu voz cuando me llamas por mi nombre."],
      pt: ["Maria Madalena", "Jesus, ajuda-me a reconhecer a tua voz quando me chamas pelo nome."]
    }),
    saint("rita", "f", {
      de: ["Rita", "Gott, ich lege dir ans Herz, wof\xFCr ich selbst keinen Ausweg sehe."],
      pl: ["Rit\u0105", "Bo\u017Ce, powierzam Ci spraw\u0119, w kt\xF3rej nie widz\u0119 wyj\u015Bcia."],
      en: ["Rita", "God, I place in your hands the situation where I see no way forward."],
      fr: ["Rita", "Seigneur, je te confie cette situation qui me para\xEEt sans issue."],
      es: ["Rita", "Se\xF1or, pongo en tus manos esta situaci\xF3n en la que no veo salida."],
      pt: ["Rita", "Senhor, entrego-te esta situa\xE7\xE3o em que n\xE3o vejo sa\xEDda."]
    }),
    saint("avila", "f", {
      de: ["Teresa von \xC1vila", "Jesus, lass mich mit dir sprechen wie mit einem vertrauten Freund."],
      pl: ["Teres\u0105 z \xC1vili", "Jezu, pozw\xF3l mi rozmawia\u0107 z Tob\u0105 jak z bliskim przyjacielem."],
      en: ["Teresa of \xC1vila", "Jesus, let me speak to you as I would to a dear friend."],
      fr: ["Th\xE9r\xE8se d\u2019Avila", "J\xE9sus, apprends-moi \xE0 te parler comme \xE0 un ami proche."],
      es: ["Teresa de \xC1vila", "Jes\xFAs, ens\xE9\xF1ame a hablar contigo como con un amigo cercano."],
      pt: ["Teresa de \xC1vila", "Jesus, ensina-me a falar contigo como com um amigo querido."]
    }),
    saint("augustine", "m", {
      de: ["Augustinus", "Gott, bei dir darf mein unruhiges Herz ausruhen."],
      pl: ["Augustynem", "Bo\u017Ce, przy Tobie moje niespokojne serce mo\u017Ce odpocz\u0105\u0107."],
      en: ["Augustine", "God, let my restless heart find rest in you."],
      fr: ["Augustin", "Seigneur, que mon c\u0153ur inquiet trouve en toi son repos."],
      es: ["Agust\xEDn", "Se\xF1or, que mi coraz\xF3n inquieto encuentre descanso en ti."],
      pt: ["Agostinho", "Senhor, que o meu cora\xE7\xE3o inquieto encontre descanso em ti."]
    }),
    saint("acutis", "m", {
      de: ["Carlo Acutis", "Jesus, erinnere mich beim Blick aufs Handy an die Stille vor dem Tabernakel."],
      pl: ["Carlem Acutisem", "Jezu, gdy patrz\u0119 na telefon, przypomnij mi cisz\u0119 przed tabernakulum."],
      en: ["Carlo Acutis", "Jesus, when I look at my phone, remind me of the stillness before the tabernacle."],
      fr: ["Carlo Acutis", "J\xE9sus, devant mon \xE9cran, rappelle-moi le silence du tabernacle."],
      es: ["Carlo Acutis", "Jes\xFAs, al mirar el m\xF3vil, recu\xE9rdame el silencio ante el sagrario."],
      pt: ["Carlo Acutis", "Jesus, ao olhar o celular, lembra-me do sil\xEAncio diante do sacr\xE1rio."]
    }),
    saint("jp2", "m", {
      de: ["Johannes Paul II", "Christus, hilf mir, dir die T\xFCr zu \xF6ffnen, vor der ich noch z\xF6gere."],
      pl: ["Janem Paw\u0142em II", "Chryste, pom\xF3\u017C mi otworzy\u0107 Ci drzwi, przy kt\xF3rych jeszcze si\u0119 waham."],
      en: ["John Paul II", "Christ, help me open the door I still hesitate to unlock for you."],
      fr: ["Jean-Paul II", "Christ, aide-moi \xE0 t\u2019ouvrir la porte que j\u2019h\xE9site encore \xE0 d\xE9verrouiller."],
      es: ["Juan Pablo II", "Cristo, ay\xFAdame a abrirte la puerta que a\xFAn temo abrir."],
      pt: ["Jo\xE3o Paulo II", "Cristo, ajuda-me a abrir a porta que ainda tenho medo de te abrir."]
    }),
    saint("bosco", "m", {
      de: ["Don Bosco", "Herr, schenk jedem Jugendlichen einen Menschen, der an ihn glaubt."],
      pl: ["Janem Bosko", "Panie, daj ka\u017Cdemu m\u0142odemu cz\u0142owiekowi kogo\u015B, kto w niego wierzy."],
      en: ["John Bosco", "Lord, give every young person someone who believes in them."],
      fr: ["Jean Bosco", "Seigneur, donne \xE0 chaque jeune quelqu\u2019un qui croit en lui."],
      es: ["Juan Bosco", "Se\xF1or, que cada joven tenga a alguien que crea en \xE9l."],
      pt: ["Jo\xE3o Bosco", "Senhor, d\xE1 a cada jovem algu\xE9m que acredite nele."]
    }),
    saint("pio", "m", {
      de: ["Pater Pio", "Jesus, gib mir den Mut, in der Beichte ehrlich auszusprechen, was mich belastet."],
      pl: ["Ojcem Pio", "Jezu, daj mi odwag\u0119 szczerze wyzna\u0107 na spowiedzi to, co mnie obci\u0105\u017Ca."],
      en: ["Padre Pio", "Jesus, help me speak honestly in confession about what weighs on me."],
      fr: ["Padre Pio", "J\xE9sus, donne-moi le courage de dire en confession ce qui me p\xE8se."],
      es: ["Padre P\xEDo", "Jes\xFAs, dame valor para decir en confesi\xF3n lo que me pesa."],
      pt: ["Padre Pio", "Jesus, d\xE1-me coragem para dizer na confiss\xE3o o que me pesa."]
    }),
    saint("teresa", "f", {
      de: ["Mutter Teresa", "Jesus, lass mich dich in dem Menschen erkennen, an dem alle vorbeigehen."],
      pl: ["Matk\u0105 Teres\u0105", "Jezu, pozw\xF3l mi rozpozna\u0107 Ci\u0119 w cz\u0142owieku, kt\xF3rego wszyscy mijaj\u0105."],
      en: ["Mother Teresa", "Jesus, let me recognise you in the person everyone walks past."],
      fr: ["M\xE8re Teresa", "J\xE9sus, fais-moi te reconna\xEEtre en celui que tous ignorent."],
      es: ["Madre Teresa", "Jes\xFAs, d\xE9jame reconocerte en la persona que todos pasan de largo."],
      pt: ["Madre Teresa", "Jesus, faz-me reconhecer-te em quem todos ignoram."]
    }),
    saint("kolbe", "m", {
      de: ["Maximilian Kolbe", "Maria, hilf mir, mit dem, was ich schreibe, Hoffnung zu verbreiten."],
      pl: ["Maksymilianem Kolbem", "Maryjo, pom\xF3\u017C mi nie\u015B\u0107 nadziej\u0119 przez to, co pisz\u0119."],
      en: ["Maximilian Kolbe", "Mary, let the words I write carry hope to others."],
      fr: ["Maximilien Kolbe", "Marie, que mes \xE9crits portent l\u2019esp\xE9rance aux autres."],
      es: ["Maximiliano Kolbe", "Mar\xEDa, que lo que escribo lleve esperanza a los dem\xE1s."],
      pt: ["Maximiliano Kolbe", "Maria, que as minhas palavras escritas levem esperan\xE7a aos outros."]
    }),
    saint("kolbe41", "m", {
      de: ["Maximilian Kolbe", "Gott, im Gedenken an Auschwitz bitten wir um Mut, bedrohten Menschen beizustehen."],
      pl: ["Maksymilianem Kolbem", "Bo\u017Ce, pami\u0119taj\u0105c o Auschwitz, prosimy o odwag\u0119, by broni\u0107 zagro\u017Conych."],
      en: ["Maximilian Kolbe", "God, as we remember Auschwitz, give us courage to stand by those in danger."],
      fr: ["Maximilien Kolbe", "Seigneur, en m\xE9moire d\u2019Auschwitz, donne-nous le courage de d\xE9fendre les menac\xE9s."],
      es: ["Maximiliano Kolbe", "Dios, al recordar Auschwitz, danos valor para defender a quienes corren peligro."],
      pt: ["Maximiliano Kolbe", "Deus, ao recordar Auschwitz, d\xE1-nos coragem para defender quem corre perigo."]
    }),
    saint("nicholas", "m", {
      de: ["Nikolaus", "Herr, zeig mir, wem ich heute im Stillen eine Freude machen kann."],
      pl: ["Miko\u0142ajem", "Panie, poka\u017C mi, komu mog\u0119 dzi\u015B po cichu sprawi\u0107 rado\u015B\u0107."],
      en: ["Nicholas", "Lord, show me someone I can surprise with a quiet gift today."],
      fr: ["Nicolas", "Seigneur, montre-moi \xE0 qui faire un cadeau en secret aujourd\u2019hui."],
      es: ["Nicol\xE1s", "Se\xF1or, mu\xE9strame a qui\xE9n puedo alegrar hoy con un regalo en secreto."],
      pt: ["Nicolau", "Senhor, mostra-me a quem posso alegrar hoje com um presente em segredo."]
    }),
    saint("catherine", "f", {
      de: ["Katharina von Siena", "Herr, gib mir klare Worte, wenn der Friede eine mutige Stimme braucht."],
      pl: ["Katarzyn\u0105 ze Sieny", "Panie, daj mi jasne s\u0142owa, gdy pok\xF3j wymaga odwa\u017Cnego g\u0142osu."],
      en: ["Catherine of Siena", "Lord, give me clear words when peace needs a courageous voice."],
      fr: ["Catherine de Sienne", "Seigneur, donne-moi des mots justes quand la paix exige une voix courageuse."],
      es: ["Catalina de Siena", "Se\xF1or, dame palabras claras cuando la paz necesite una voz valiente."],
      pt: ["Catarina de Sena", "Senhor, d\xE1-me palavras claras quando a paz pedir uma voz corajosa."]
    }),
    saint("adalbert", "m", {
      de: ["Adalbert", "Jesus, lehre mich, deinen Namen in einer fremden Sprache auszusprechen."],
      pl: ["Wojciechem", "Jezu, naucz mnie wypowiada\u0107 Twoje imi\u0119 w obcym j\u0119zyku."],
      en: ["Adalbert", "Jesus, teach me to speak your name in a language new to me."],
      fr: ["Adalbert", "J\xE9sus, apprends-moi \xE0 dire ton nom dans une langue \xE9trang\xE8re."],
      es: ["Adalberto", "Jes\xFAs, ens\xE9\xF1ame a pronunciar tu nombre en otra lengua."],
      pt: ["Adalberto", "Jesus, ensina-me a dizer o teu nome em outra l\xEDngua."]
    }),
    saint("jadwiga", "f", {
      de: ["K\xF6nigin Hedwig", "Gott, lass mich meine M\xF6glichkeiten nutzen, damit andere lernen k\xF6nnen."],
      pl: ["Kr\xF3low\u0105 Jadwig\u0105", "Bo\u017Ce, pom\xF3\u017C mi dzieli\u0107 si\u0119 tym, co mam, by inni mogli si\u0119 uczy\u0107."],
      en: ["Queen Jadwiga", "God, help me use what I have to give others a chance to learn."],
      fr: ["Hedwige de Pologne", "Seigneur, que mes ressources permettent \xE0 d\u2019autres d\u2019\xE9tudier."],
      es: ["Eduviges de Polonia", "Dios, ay\xFAdame a usar mis recursos para que otros puedan estudiar."],
      pt: ["Edviges da Pol\xF4nia", "Deus, ajuda-me a usar o que tenho para que outros possam estudar."]
    }),
    saint("stanislaus", "m", {
      de: ["Stanislaus", "Herr, lass mich vor den M\xE4chtigen nicht schweigen, wenn Unrecht geschieht."],
      pl: ["Stanis\u0142awem", "Panie, nie daj mi milcze\u0107 wobec mo\u017Cnych, gdy dzieje si\u0119 krzywda."],
      en: ["Stanislaus", "Lord, help me speak up to those in power when I see injustice."],
      fr: ["Stanislas", "Seigneur, aide-moi \xE0 d\xE9noncer l\u2019injustice devant les puissants."],
      es: ["Estanislao", "Se\xF1or, que no calle ante los poderosos cuando vea una injusticia."],
      pt: ["Estanislau", "Senhor, que eu n\xE3o me cale diante dos poderosos quando vir uma injusti\xE7a."]
    }),
    saint("aquinas", "m", {
      de: ["Thomas von Aquin", "Gott, schenk mir beim Lernen Geduld und beim Verstehen Demut."],
      pl: ["Tomaszem z Akwinu", "Bo\u017Ce, daj mi cierpliwo\u015B\u0107 w nauce i pokor\u0119, gdy zrozumiem."],
      en: ["Thomas Aquinas", "God, give me patience as I study and humility when I understand."],
      fr: ["Thomas d\u2019Aquin", "Seigneur, donne-moi la patience d\u2019\xE9tudier et l\u2019humilit\xE9 de comprendre."],
      es: ["Tom\xE1s de Aquino", "Dios, dame paciencia al estudiar y humildad al comprender."],
      pt: ["Tom\xE1s de Aquino", "Deus, d\xE1-me paci\xEAncia ao estudar e humildade ao compreender."]
    }),
    saint("albertus", "m", {
      de: ["Albert dem Gro\xDFen", "Sch\xF6pfer, lass mich deine Welt mit Neugier und Ehrfurcht erforschen."],
      pl: ["Albertem Wielkim", "Stw\xF3rco, daj mi poznawa\u0107 Tw\xF3j \u015Bwiat z ciekawo\u015Bci\u0105 i szacunkiem."],
      en: ["Albert the Great", "Creator, let me explore your world with curiosity and reverence."],
      fr: ["Albert le Grand", "Cr\xE9ateur, aide-moi \xE0 explorer ton monde avec curiosit\xE9 et respect."],
      es: ["Alberto Magno", "Creador, ay\xFAdame a explorar tu mundo con curiosidad y respeto."],
      pt: ["Alberto Magno", "Criador, ajuda-me a explorar o teu mundo com curiosidade e respeito."]
    }),
    saint("joan", "f", {
      de: ["Jeanne d\u2019Arc", "Herr, gib mir Mut, meinem Gewissen zu folgen, auch wenn ich allein bin."],
      pl: ["Joann\u0105 d\u2019Arc", "Panie, daj mi odwag\u0119 s\u0142ucha\u0107 sumienia, nawet gdy nikt mnie nie wspiera."],
      en: ["Joan of Arc", "Lord, give me courage to follow my conscience even when I stand alone."],
      fr: ["Jeanne d\u2019Arc", "Seigneur, donne-moi le courage de suivre ma conscience m\xEAme sans appui."],
      es: ["Juana de Arco", "Se\xF1or, dame valor para seguir mi conciencia incluso sin apoyo."],
      pt: ["Joana d\u2019Arc", "Senhor, d\xE1-me coragem para seguir a minha consci\xEAncia mesmo sem apoio."]
    }),
    saint("ignatius", "m", {
      de: ["Ignatius von Loyola", "Jesus, zeig mir am Abend, wann ich dir heute besonders nahe war."],
      pl: ["Ignacym Loyol\u0105", "Jezu, poka\u017C mi wieczorem, kiedy dzi\u015B by\u0142o mi najbli\u017Cej Ciebie."],
      en: ["Ignatius of Loyola", "Jesus, show me tonight when I was closest to you today."],
      fr: ["Ignace de Loyola", "J\xE9sus, montre-moi ce soir quand je me suis le plus approch\xE9 de toi."],
      es: ["Ignacio de Loyola", "Jes\xFAs, mu\xE9strame esta noche cu\xE1ndo estuve hoy m\xE1s cerca de ti."],
      pt: ["In\xE1cio de Loyola", "Jesus, mostra-me esta noite quando estive mais perto de ti hoje."]
    }),
    saint("vianney", "m", {
      de: ["Jean-Marie Vianney", "Jesus, st\xE4rke die Priester, die sich Zeit zum Zuh\xF6ren nehmen."],
      pl: ["Janem Vianneyem", "Jezu, umacniaj kap\u0142an\xF3w, kt\xF3rzy znajduj\u0105 czas, by s\u0142ucha\u0107."],
      en: ["John Vianney", "Jesus, strengthen the priests who make time to listen."],
      fr: ["Jean-Marie Vianney", "J\xE9sus, soutiens les pr\xEAtres qui prennent le temps d\u2019\xE9couter."],
      es: ["Juan Mar\xEDa Vianney", "Jes\xFAs, fortalece a los sacerdotes que dedican tiempo a escuchar."],
      pt: ["Jo\xE3o Maria Vianney", "Jesus, fortalece os sacerdotes que reservam tempo para escutar."]
    }),
    saint("gemma", "f", {
      de: ["Gemma Galgani", "Jesus, in deinem Leiden finde ich Platz f\xFCr meinen eigenen Schmerz."],
      pl: ["Gemm\u0105 Galgani", "Jezu, w Twojej m\u0119ce znajduj\u0119 miejsce na m\xF3j w\u0142asny b\xF3l."],
      en: ["Gemma Galgani", "Jesus, in your suffering I find room for my own pain."],
      fr: ["Gemma Galgani", "J\xE9sus, dans ta Passion je trouve une place pour ma propre douleur."],
      es: ["Gema Galgani", "Jes\xFAs, en tu pasi\xF3n encuentro lugar para mi propio dolor."],
      pt: ["Gema Galgani", "Jesus, na tua paix\xE3o encontro lugar para a minha dor."]
    }),
    saint("gabriel", "m", {
      de: ["Gabriel", "Schmerzensmutter, bleib bei den Eltern, die um ein Kind trauern."],
      pl: ["Gabrielem", "Matko Bolesna, b\u0105d\u017A przy rodzicach, kt\xF3rzy op\u0142akuj\u0105 dziecko."],
      en: ["Gabriel", "Mother of Sorrows, stay with parents mourning a child."],
      fr: ["Gabriel", "M\xE8re des douleurs, reste aupr\xE8s des parents qui pleurent un enfant."],
      es: ["Gabriel", "Madre de los Dolores, acompa\xF1a a los padres que lloran a un hijo."],
      pt: ["Gabriel", "M\xE3e das Dores, acompanha os pais que choram por um filho."]
    }),
    saint("neumann", "m", {
      de: ["Johannes Neumann", "Gott, schenk jedem Kind einen Ort, an dem es ohne Angst lernen kann."],
      pl: ["Janem Neumannem", "Bo\u017Ce, daj ka\u017Cdemu dziecku miejsce, gdzie mo\u017Ce uczy\u0107 si\u0119 bez l\u0119ku."],
      en: ["John Neumann", "God, give every child a place to learn without fear."],
      fr: ["Jean Neumann", "Seigneur, donne \xE0 chaque enfant un lieu o\xF9 apprendre sans peur."],
      es: ["Juan Neumann", "Dios, da a cada ni\xF1o un lugar donde aprender sin miedo."],
      pt: ["Jo\xE3o Neumann", "Deus, d\xE1 a cada crian\xE7a um lugar onde aprender sem medo."]
    }),
    saint("cabrini", "f", {
      de: ["Franziska Cabrini", "Herr, lass mich jemanden willkommen hei\xDFen, der erst gestern hier angekommen ist."],
      pl: ["Franciszk\u0105 Cabrini", "Panie, pom\xF3\u017C mi przyj\u0105\u0107 kogo\u015B, kto dopiero wczoraj tu przyby\u0142."],
      en: ["Frances Cabrini", "Lord, help me welcome someone who only arrived here yesterday."],
      fr: ["Fran\xE7oise Cabrini", "Seigneur, aide-moi \xE0 accueillir la personne arriv\xE9e ici hier seulement."],
      es: ["Francisca Cabrini", "Se\xF1or, ay\xFAdame a recibir a quien acaba de llegar a este pa\xEDs."],
      pt: ["Francisca Cabrini", "Senhor, ajuda-me a acolher quem acaba de chegar a este pa\xEDs."]
    }),
    saint("seton", "f", {
      de: ["Elisabeth Seton", "Gott, st\xE4rke alle, die nach einem Verlust ihre Kinder allein gro\xDFziehen."],
      pl: ["El\u017Cbiet\u0105 Seton", "Bo\u017Ce, wspieraj tych, kt\xF3rzy po stracie wsp\xF3\u0142ma\u0142\u017Conka sami wychowuj\u0105 dzieci."],
      en: ["Elizabeth Seton", "God, strengthen those raising children alone after losing a spouse."],
      fr: ["\xC9lisabeth Seton", "Seigneur, soutiens les parents qui \xE9l\xE8vent seuls leurs enfants apr\xE8s un deuil."],
      es: ["Isabel Seton", "Dios, sost\xE9n a quienes cr\xEDan solos a sus hijos tras perder a su pareja."],
      pt: ["Isabel Seton", "Deus, fortalece quem cria os filhos sem companhia ap\xF3s uma perda."]
    }),
    saint("stein", "f", {
      de: ["Edith Stein", "Gott, lass mich die Wahrheit auch dort suchen, wo sie mich ver\xE4ndert."],
      pl: ["Edyt\u0105 Stein", "Bo\u017Ce, pom\xF3\u017C mi szuka\u0107 prawdy, nawet gdy ona mnie zmienia."],
      en: ["Edith Stein", "God, help me seek the truth even when it changes me."],
      fr: ["\xC9dith Stein", "Seigneur, aide-moi \xE0 chercher la v\xE9rit\xE9 m\xEAme quand elle me transforme."],
      es: ["Edith Stein", "Dios, ay\xFAdame a buscar la verdad aun cuando me transforme."],
      pt: ["Edith Stein", "Deus, ajuda-me a buscar a verdade mesmo quando ela me transforma."]
    }),
    saint("chmiel", "m", {
      de: ["Bruder Albert", "Jesus, lass mich Brot und Zeit mit einem Menschen ohne Wohnung teilen."],
      pl: ["Bratem Albertem", "Jezu, pom\xF3\u017C mi dzieli\u0107 chleb i czas z osob\u0105 bez domu."],
      en: ["Brother Albert", "Jesus, let me share bread and time with someone who has no home."],
      fr: ["Fr\xE8re Albert", "J\xE9sus, aide-moi \xE0 partager mon pain et mon temps avec une personne sans abri."],
      es: ["Hermano Alberto", "Jes\xFAs, ay\xFAdame a compartir pan y tiempo con quien no tiene hogar."],
      pt: ["Irm\xE3o Alberto", "Jesus, ajuda-me a partilhar p\xE3o e tempo com quem n\xE3o tem casa."]
    }),
    saint("raphael", "m", {
      de: ["Rafael Kalinowski", "Herr, lass im Gebet auch die Jahre fern der Heimat Frucht tragen."],
      pl: ["Rafa\u0142em Kalinowskim", "Panie, niech w modlitwie owocuj\u0105 nawet lata sp\u0119dzone z dala od ojczyzny."],
      en: ["Raphael Kalinowski", "Lord, let even the years spent far from home bear fruit in prayer."],
      fr: ["Rapha\xEBl Kalinowski", "Seigneur, que m\xEAme les ann\xE9es d\u2019exil portent du fruit dans la pri\xE8re."],
      es: ["Rafael Kalinowski", "Se\xF1or, que hasta los a\xF1os de exilio den fruto en la oraci\xF3n."],
      pt: ["Rafael Kalinowski", "Senhor, que at\xE9 os anos de ex\xEDlio deem fruto na ora\xE7\xE3o."]
    }),
    saint("lwanga", "m", {
      de: ["Karl Lwanga", "Gott, gib mir Entschlossenheit, junge Menschen vor \xDCbergriffen zu sch\xFCtzen."],
      pl: ["Karolem Lwang\u0105", "Bo\u017Ce, daj mi odwag\u0119 chroni\u0107 m\u0142odych ludzi przed krzywd\u0105."],
      en: ["Charles Lwanga", "God, give me the resolve to protect young people from abuse."],
      fr: ["Charles Lwanga", "Seigneur, donne-moi la force de prot\xE9ger les jeunes contre les abus."],
      es: ["Carlos Lwanga", "Dios, dame firmeza para proteger a los j\xF3venes del abuso."],
      pt: ["Carlos Lwanga", "Deus, d\xE1-me firmeza para proteger os jovens de abusos."]
    }),
    saint("porres", "m", {
      de: ["Martin de Porres", "Herr, lass mich auch die Arbeit gern tun, die niemand bemerkt."],
      pl: ["Marcinem de Porres", "Panie, pom\xF3\u017C mi z rado\u015Bci\u0105 wykona\u0107 prac\u0119, kt\xF3rej nikt nie zauwa\u017Cy."],
      en: ["Martin de Porres", "Lord, help me do the unnoticed tasks with joy."],
      fr: ["Martin de Porr\xE8s", "Seigneur, aide-moi \xE0 faire avec joie le travail que personne ne remarque."],
      es: ["Mart\xEDn de Porres", "Se\xF1or, ay\xFAdame a hacer con alegr\xEDa las tareas que nadie nota."],
      pt: ["Martinho de Porres", "Senhor, ajuda-me a fazer com alegria o trabalho que ningu\xE9m nota."]
    }),
    saint("couderc", "f", {
      de: ["Th\xE9r\xE8se Couderc", "Jesus, lass mich dir \xFCberlassen, was ich selbst nicht in der Hand habe."],
      pl: ["Teres\u0105 Couderc", "Jezu, pom\xF3\u017C mi odda\u0107 Ci to, na co nie mam wp\u0142ywu."],
      en: ["Th\xE9r\xE8se Couderc", "Jesus, help me surrender to you what is beyond my control."],
      fr: ["Th\xE9r\xE8se Couderc", "J\xE9sus, apprends-moi \xE0 te confier ce qui \xE9chappe \xE0 mon pouvoir."],
      es: ["Teresa Couderc", "Jes\xFAs, ay\xFAdame a entregarte lo que no est\xE1 en mis manos."],
      pt: ["Teresa Couderc", "Jesus, ajuda-me a entregar-te o que n\xE3o est\xE1 nas minhas m\xE3os."]
    }),
    saint("eymard", "m", {
      de: ["Peter Julian Eymard", "Jesus, ich bleibe einen Augenblick vor dir im Brot der Eucharistie."],
      pl: ["Piotrem Eymardem", "Jezu, zatrzymuj\u0119 si\u0119 na chwil\u0119 przed Tob\u0105 w Eucharystii."],
      en: ["Peter Julian Eymard", "Jesus, I pause to adore you in the Eucharist."],
      fr: ["Pierre-Julien Eymard", "J\xE9sus, je m\u2019arr\xEAte un instant pour t\u2019adorer dans l\u2019Eucharistie."],
      es: ["Pedro Juli\xE1n Eymard", "Jes\xFAs, me detengo un momento para adorarte en la Eucarist\xEDa."],
      pt: ["Pedro Juli\xE3o Eymard", "Jesus, paro um instante para te adorar na Eucaristia."]
    }),
    saint("goretti", "f", {
      de: ["Maria Goretti", "Gott, besch\xFCtze Kinder vor Gewalt und gib ihnen Menschen, die ihnen glauben."],
      pl: ["Mari\u0105 Goretti", "Bo\u017Ce, chro\u0144 dzieci przed przemoc\u0105 i daj im ludzi, kt\xF3rzy im uwierz\u0105."],
      en: ["Maria Goretti", "God, protect children from violence and give them people who believe them."],
      fr: ["Maria Goretti", "Seigneur, prot\xE8ge les enfants de la violence et donne-leur des adultes qui les croient."],
      es: ["Mar\xEDa Goretti", "Dios, protege a los ni\xF1os de la violencia y dales personas que les crean."],
      pt: ["Maria Goretti", "Deus, protege as crian\xE7as da viol\xEAncia e d\xE1-lhes pessoas que acreditem nelas."]
    }),
    saint("mazzarello", "f", {
      de: ["Maria Mazzarello", "Gott, lass jedes M\xE4dchen entdecken, was in ihm steckt."],
      pl: ["Mari\u0105 Mazzarello", "Bo\u017Ce, pom\xF3\u017C ka\u017Cdej dziewczynie odkry\u0107 jej talenty."],
      en: ["Mary Mazzarello", "God, help every girl discover her gifts."],
      fr: ["Marie Mazzarello", "Seigneur, aide chaque fille \xE0 d\xE9couvrir ses talents."],
      es: ["Mar\xEDa Mazzarello", "Dios, ayuda a cada ni\xF1a a descubrir sus dones."],
      pt: ["Maria Mazzarello", "Deus, ajuda cada menina a descobrir os seus dons."]
    }),
    saint("savio", "m", {
      de: ["Dominikus Savio", "Jesus, zeig mir auf dem Schulhof, wer noch einen Freund sucht."],
      pl: ["Dominikiem Savio", "Jezu, poka\u017C mi na szkolnym podw\xF3rku, kto potrzebuje przyjaciela."],
      en: ["Dominic Savio", "Jesus, help me notice who needs a friend in the schoolyard."],
      fr: ["Dominique Savio", "J\xE9sus, montre-moi qui cherche un ami dans la cour de r\xE9cr\xE9ation."],
      es: ["Domingo Savio", "Jes\xFAs, mu\xE9strame qui\xE9n necesita un amigo en el patio del colegio."],
      pt: ["Domingos S\xE1vio", "Jesus, mostra-me quem precisa de um amigo no p\xE1tio da escola."]
    }),
    saint("piusx", "m", {
      de: ["Pius X", "Jesus, begleite die Kinder, die dich zum ersten Mal in der Kommunion empfangen."],
      pl: ["Piusem X", "Jezu, b\u0105d\u017A z dzie\u0107mi, kt\xF3re przyjm\u0105 Ci\u0119 w Pierwszej Komunii \u015Awi\u0119tej."],
      en: ["Pius X", "Jesus, be close to the children receiving you in their First Communion."],
      fr: ["Pie X", "J\xE9sus, accompagne les enfants qui te re\xE7oivent pour la premi\xE8re fois \xE0 la communion."],
      es: ["P\xEDo X", "Jes\xFAs, acompa\xF1a a los ni\xF1os que te reciben en su primera comuni\xF3n."],
      pt: ["Pio X", "Jesus, acompanha as crian\xE7as que te recebem na primeira comunh\xE3o."]
    }),
    saint("claret", "m", {
      de: ["Antonius Claret", "Herr, lass ein Wort aus dem Evangelium heute durch mich weiterklingen."],
      pl: ["Antonim Claretem", "Panie, niech dzi\u015B przeze mnie zabrzmi s\u0142owo Ewangelii."],
      en: ["Anthony Claret", "Lord, let a word of the Gospel echo through me today."],
      fr: ["Antoine Claret", "Seigneur, fais r\xE9sonner par moi une parole de l\u2019\xC9vangile aujourd\u2019hui."],
      es: ["Antonio Claret", "Se\xF1or, que hoy resuene en m\xED y en mis palabras tu Evangelio."],
      pt: ["Ant\xF4nio Claret", "Senhor, que hoje uma palavra do Evangelho ecoe atrav\xE9s de mim."]
    }),
    saint("pallotti", "m", {
      de: ["Vinzenz Pallotti", "Jesus, zeig mir, welche Gabe ich in unserer Gemeinde einbringen kann."],
      pl: ["Wincentym Pallottim", "Jezu, poka\u017C mi, jakim darem mog\u0119 s\u0142u\u017Cy\u0107 w naszej parafii."],
      en: ["Vincent Pallotti", "Jesus, show me which gift I can share with my parish."],
      fr: ["Vincent Pallotti", "J\xE9sus, montre-moi quel don mettre au service de ma paroisse."],
      es: ["Vicente Pallotti", "Jes\xFAs, mu\xE9strame qu\xE9 don puedo ofrecer a mi parroquia."],
      pt: ["Vicente Pallotti", "Jesus, mostra-me que dom posso oferecer \xE0 minha par\xF3quia."]
    }),
    saint("bobola", "m", {
      de: ["Andreas Bobola", "Christus, f\xFChre getrennte Christen im Gebet zusammen."],
      pl: ["Andrzejem Bobol\u0105", "Chryste, zjednocz w modlitwie podzielonych chrze\u015Bcijan."],
      en: ["Andrew Bobola", "Christ, bring divided Christians together in prayer."],
      fr: ["Andr\xE9 Bobola", "Christ, rassemble dans la pri\xE8re les chr\xE9tiens divis\xE9s."],
      es: ["Andr\xE9s Bobola", "Cristo, re\xFAne en oraci\xF3n a los cristianos divididos."],
      pt: ["Andr\xE9 Bobola", "Cristo, re\xFAne em ora\xE7\xE3o os crist\xE3os divididos."]
    }),
    saint("kinga", "f", {
      de: ["Kinga", "Gott, beh\xFCte die Menschen, die tief unter der Erde arbeiten."],
      pl: ["King\u0105", "Bo\u017Ce, strze\u017C ludzi, kt\xF3rzy pracuj\u0105 g\u0142\u0119boko pod ziemi\u0105."],
      en: ["Kinga", "God, watch over those who work deep underground."],
      fr: ["Kinga", "Seigneur, veille sur ceux qui travaillent au fond des mines."],
      es: ["Kinga", "Dios, cuida de quienes trabajan en las profundidades de la tierra."],
      pt: ["Kinga", "Deus, protege quem trabalha nas profundezas da terra."]
    }),
    saint("frassati", "m", {
      de: ["Pier Giorgio Frassati", "Jesus, lass mich auf dem Weg zum Gipfel den Langsamsten nicht vergessen."],
      pl: ["Piotrem Jerzym Frassatim", "Jezu, w drodze na szczyt pom\xF3\u017C mi pami\u0119ta\u0107 o tych, kt\xF3rzy id\u0105 najwolniej."],
      en: ["Pier Giorgio Frassati", "Jesus, on the way to the summit, keep me mindful of the slowest walker."],
      fr: ["Pier Giorgio Frassati", "J\xE9sus, en montant au sommet, aide-moi \xE0 attendre ceux qui avancent moins vite."],
      es: ["Pier Giorgio Frassati", "Jes\xFAs, camino de la cumbre, ay\xFAdame a esperar a quien va m\xE1s despacio."],
      pt: ["Pier Giorgio Frassati", "Jesus, a caminho do cume, ajuda-me a esperar por quem anda mais devagar."]
    }),
    saint("chiara", "f", {
      de: ["Chiara Luce Badano", "Jesus, lass meine Freude auch im Krankenzimmer Platz finden."],
      pl: ["Chiar\u0105 Luce Badano", "Jezu, daj mi rado\u015B\u0107 tak\u017Ce w szpitalnej sali."],
      en: ["Chiara Luce Badano", "Jesus, let joy find room even in my hospital bed."],
      fr: ["Chiara Luce Badano", "J\xE9sus, laisse la joie entrer jusque dans ma chambre d\u2019h\xF4pital."],
      es: ["Chiara Luce Badano", "Jes\xFAs, que la alegr\xEDa entre tambi\xE9n en mi habitaci\xF3n del hospital."],
      pt: ["Chiara Luce Badano", "Jesus, que a alegria entre tamb\xE9m no meu quarto de hospital."]
    }, true),
    saint("popiel", "m", {
      de: ["Jerzy Popie\u0142uszko", "Jesus, hilf mir, das B\xF6se durch das Gute zu \xFCberwinden."],
      pl: ["ks. Jerzym Popie\u0142uszk\u0105", "Jezu, pom\xF3\u017C mi z\u0142o dobrem zwyci\u0119\u017Ca\u0107."],
      en: ["Jerzy Popie\u0142uszko", "Jesus, help me overcome evil with good."],
      fr: ["Jerzy Popie\u0142uszko", "J\xE9sus, aide-moi \xE0 vaincre le mal par le bien."],
      es: ["Jerzy Popie\u0142uszko", "Jes\xFAs, ay\xFAdame a vencer el mal con el bien."],
      pt: ["Jerzy Popie\u0142uszko", "Jesus, ajuda-me a vencer o mal com o bem."]
    }, true),
    saint("sopocko", "m", {
      de: ["Micha\u0142 Sopo\u0107ko", "Jesus, lass mich in der Beichte deiner Barmherzigkeit vertrauen."],
      pl: ["ks. Micha\u0142em Sopo\u0107k\u0105", "Jezu, pom\xF3\u017C mi w spowiedzi zaufa\u0107 Twojemu mi\u0142osierdziu."],
      en: ["Micha\u0142 Sopo\u0107ko", "Jesus, help me trust in your mercy in confession."],
      fr: ["Micha\u0142 Sopo\u0107ko", "J\xE9sus, aide-moi \xE0 me confier \xE0 ta mis\xE9ricorde dans la confession."],
      es: ["Micha\u0142 Sopo\u0107ko", "Jes\xFAs, ay\xFAdame a confiar en tu misericordia al confesarme."],
      pt: ["Micha\u0142 Sopo\u0107ko", "Jesus, ajuda-me a confiar na tua miseric\xF3rdia na confiss\xE3o."]
    }, true),
    saint("gianna", "f", {
      de: ["Gianna Beretta Molla", "Jesus, beh\xFCte die M\xFCtter und die Kinder, die sie erwarten."],
      pl: ["Joann\u0105 Berett\u0105 Moll\u0105", "Jezu, strze\u017C matek i dzieci, kt\xF3rych oczekuj\u0105."],
      en: ["Gianna Beretta Molla", "Jesus, watch over mothers and the children they carry."],
      fr: ["Gianna Beretta Molla", "J\xE9sus, veille sur les m\xE8res et les enfants qu\u2019elles portent."],
      es: ["Gianna Beretta Molla", "Jes\xFAs, cuida a las madres y a los hijos que esperan."],
      pt: ["Gianna Beretta Molla", "Jesus, guarda as m\xE3es e os filhos que esperam."]
    }),
    saint("joselito", "m", {
      de: ["Jos\xE9 S\xE1nchez del R\xEDo", "Jesus, gib jungen Menschen Mut, zu dir zu stehen."],
      pl: ["Jos\xE9 S\xE1nchezem del R\xEDo", "Jezu, daj m\u0142odym odwag\u0119 przyznawa\u0107 si\u0119 do Ciebie."],
      en: ["Jos\xE9 S\xE1nchez del R\xEDo", "Jesus, give young people courage to stand by you."],
      fr: ["Jos\xE9 S\xE1nchez del R\xEDo", "J\xE9sus, donne aux jeunes le courage de rester \xE0 tes c\xF4t\xE9s."],
      es: ["Jos\xE9 S\xE1nchez del R\xEDo", "Jes\xFAs, da a los j\xF3venes valor para seguir a tu lado."],
      pt: ["Jos\xE9 S\xE1nchez del R\xEDo", "Jesus, d\xE1 aos jovens coragem para ficarem ao teu lado."]
    }),
    saint("john23", "m", {
      de: ["Johannes XXIII.", "Jesus, \xF6ffne meine T\xFCr f\xFCr ein Gespr\xE4ch, das Frieden stiftet."],
      pl: ["Janem XXIII", "Jezu, otw\xF3rz moje drzwi na rozmow\u0119, kt\xF3ra przynosi pok\xF3j."],
      en: ["John XXIII", "Jesus, open my door to a conversation that brings peace."],
      fr: ["Jean XXIII", "J\xE9sus, ouvre ma porte \xE0 un dialogue qui apporte la paix."],
      es: ["Juan XXIII", "Jes\xFAs, abre mi puerta a un di\xE1logo que traiga paz."],
      pt: ["Jo\xE3o XXIII", "Jesus, abre a minha porta a uma conversa que traga paz."]
    }),
    saint("paul6", "m", {
      de: ["Paul VI.", "Jesus, schenke mir Worte, die dein Evangelium verst\xE4ndlich machen."],
      pl: ["Paw\u0142em VI", "Jezu, daj mi s\u0142owa, kt\xF3re pomog\u0105 innym zrozumie\u0107 Ewangeli\u0119."],
      en: ["Paul VI", "Jesus, give me words that help others understand your Gospel."],
      fr: ["Paul VI", "J\xE9sus, donne-moi les mots pour faire comprendre ton \xC9vangile."],
      es: ["Pablo VI", "Jes\xFAs, dame palabras que ayuden a comprender tu Evangelio."],
      pt: ["Paulo VI", "Jesus, d\xE1-me palavras que ajudem a compreender o teu Evangelho."]
    }),
    saint("romero", "m", {
      de: ["\xD3scar Romero", "Jesus, lass mich f\xFCr die sprechen, die niemand anh\xF6rt."],
      pl: ["\xD3scarem Romerem", "Jezu, pom\xF3\u017C mi przem\xF3wi\u0107 w imieniu tych, kt\xF3rych nikt nie s\u0142ucha."],
      en: ["\xD3scar Romero", "Jesus, help me speak for those no one hears."],
      fr: ["\xD3scar Romero", "J\xE9sus, aide-moi \xE0 parler pour ceux que personne n\u2019\xE9coute."],
      es: ["\xD3scar Romero", "Jes\xFAs, ay\xFAdame a hablar por quienes nadie escucha."],
      pt: ["\xD3scar Romero", "Jesus, ajuda-me a falar por quem ningu\xE9m escuta."]
    }),
    saint("jacinta", "f", {
      de: ["Jacinta Marto", "Maria, ich bete heute mit dir f\xFCr die Menschen, die leiden."],
      pl: ["Hiacynt\u0105 Marto", "Maryjo, modl\u0119 si\u0119 dzi\u015B z Tob\u0105 za cierpi\u0105cych."],
      en: ["Jacinta Marto", "Mary, today I pray with you for all who suffer."],
      fr: ["Jacinta Marto", "Marie, aujourd\u2019hui je prie avec toi pour ceux qui souffrent."],
      es: ["Jacinta Marto", "Mar\xEDa, hoy rezo contigo por quienes sufren."],
      pt: ["Jacinta Marto", "Maria, hoje rezo contigo por quem sofre."]
    }),
    saint("francisco", "m", {
      de: ["Francisco Marto", "Jesus, ich bleibe einen Augenblick still bei dir."],
      pl: ["Franciszkiem Marto", "Jezu, zostan\u0119 chwil\u0119 przy Tobie w ciszy."],
      en: ["Francisco Marto", "Jesus, let me stay a moment in silence with you."],
      fr: ["Francisco Marto", "J\xE9sus, je reste un instant en silence aupr\xE8s de toi."],
      es: ["Francisco Marto", "Jes\xFAs, me quedo un momento en silencio contigo."],
      pt: ["Francisco Marto", "Jesus, fico um momento em sil\xEAncio contigo."]
    }),
    saint("escriva", "m", {
      de: ["Josemar\xEDa Escriv\xE1", "Jesus, sei mir bei der unscheinbarsten Arbeit nahe."],
      pl: ["Josemar\xED\u0105 Escriv\u0105", "Jezu, b\u0105d\u017A przy mnie w najzwyklejszej pracy."],
      en: ["Josemar\xEDa Escriv\xE1", "Jesus, be close to me in the most ordinary task."],
      fr: ["Josemar\xEDa Escriv\xE1", "J\xE9sus, sois pr\xE8s de moi dans la t\xE2che la plus ordinaire."],
      es: ["Josemar\xEDa Escriv\xE1", "Jes\xFAs, acomp\xE1\xF1ame en la tarea m\xE1s sencilla."],
      pt: ["Josemar\xEDa Escriv\xE1", "Jesus, acompanha-me na tarefa mais simples."]
    }),
    saint("foucauld", "m", {
      de: ["Charles de Foucauld", "Jesus, lass mich im Fremden einen Bruder sehen."],
      pl: ["Karolem de Foucauld", "Jezu, naucz mnie dostrzega\u0107 brata w nieznajomym."],
      en: ["Charles de Foucauld", "Jesus, teach me to see a brother in a stranger."],
      fr: ["Charles de Foucauld", "J\xE9sus, apprends-moi \xE0 voir un fr\xE8re dans l\u2019\xE9tranger."],
      es: ["Carlos de Foucauld", "Jes\xFAs, ens\xE9\xF1ame a ver un hermano en el desconocido."],
      pt: ["Carlos de Foucauld", "Jesus, ensina-me a ver um irm\xE3o no desconhecido."]
    }),
    saint("brandsma", "m", {
      de: ["Titus Brandsma", "Jesus, sch\xFCtze die Menschen, die unter Gefahr die Wahrheit schreiben."],
      pl: ["Tytusem Brandsm\u0105", "Jezu, chro\u0144 tych, kt\xF3rzy ryzykuj\u0105 \u017Cycie, pisz\u0105c prawd\u0119."],
      en: ["Titus Brandsma", "Jesus, protect those who risk their lives to report the truth."],
      fr: ["Titus Brandsma", "J\xE9sus, prot\xE8ge ceux qui risquent leur vie pour \xE9crire la v\xE9rit\xE9."],
      es: ["Tito Brandsma", "Jes\xFAs, protege a quienes arriesgan la vida por escribir la verdad."],
      pt: ["Tito Brandsma", "Jesus, protege quem arrisca a vida para escrever a verdade."]
    }),
    saint("mandic", "m", {
      de: ["Leopold Mandi\u0107", "Jesus, nimm mir die Angst vor der Beichte."],
      pl: ["Leopoldem Mandiciem", "Jezu, uwolnij mnie od l\u0119ku przed spowiedzi\u0105."],
      en: ["Leopold Mandi\u0107", "Jesus, ease my fear of going to confession."],
      fr: ["L\xE9opold Mandi\u0107", "J\xE9sus, apaise ma peur de me confesser."],
      es: ["Leopoldo Mandi\u0107", "Jes\xFAs, qu\xEDtame el miedo a confesarme."],
      pt: ["Leopoldo Mandi\u0107", "Jesus, tira-me o medo de me confessar."]
    }),
    saint("bessette", "m", {
      de: ["Andr\xE9 Bessette", "Jesus, lass mich den Menschen vor meiner T\xFCr freundlich empfangen."],
      pl: ["Andrzejem Bessette\u2019em", "Jezu, pom\xF3\u017C mi serdecznie przyj\u0105\u0107 tego, kto puka do drzwi."],
      en: ["Andr\xE9 Bessette", "Jesus, help me welcome whoever knocks at my door."],
      fr: ["Andr\xE9 Bessette", "J\xE9sus, aide-moi \xE0 bien accueillir celui qui frappe \xE0 ma porte."],
      es: ["Andr\xE9 Bessette", "Jes\xFAs, ay\xFAdame a acoger a quien llama a mi puerta."],
      pt: ["Andr\xE9 Bessette", "Jesus, ajuda-me a acolher quem bate \xE0 minha porta."]
    }),
    saint("drexel", "f", {
      de: ["Katharine Drexel", "Jesus, \xF6ffne jedem Kind die T\xFCr zu einer guten Schule."],
      pl: ["Katarzyn\u0105 Drexel", "Jezu, otw\xF3rz ka\u017Cdemu dziecku drzwi dobrej szko\u0142y."],
      en: ["Katharine Drexel", "Jesus, open the door of a good school to every child."],
      fr: ["Katharine Drexel", "J\xE9sus, ouvre \xE0 chaque enfant la porte d\u2019une bonne \xE9cole."],
      es: ["Katharine Drexel", "Jes\xFAs, abre a cada ni\xF1o las puertas de una buena escuela."],
      pt: ["Katharine Drexel", "Jesus, abre a cada crian\xE7a as portas de uma boa escola."]
    }),
    saint("cope", "f", {
      de: ["Marianne Cope", "Jesus, hilf mir, einen Kranken zu besuchen, der selten Besuch bekommt."],
      pl: ["Mariann\u0105 Cope", "Jezu, pom\xF3\u017C mi odwiedzi\u0107 chorego, do kt\xF3rego rzadko kto\u015B przychodzi."],
      en: ["Marianne Cope", "Jesus, lead me to someone who is ill and rarely has a visitor."],
      fr: ["Marianne Cope", "J\xE9sus, conduis-moi aupr\xE8s d\u2019un malade qui re\xE7oit peu de visites."],
      es: ["Marianne Cope", "Jes\xFAs, ll\xE9vame a visitar a un enfermo al que pocos acompa\xF1an."],
      pt: ["Marianne Cope", "Jesus, leva-me a visitar um doente que poucas visitas recebe."]
    }),
    saint("urszula", "f", {
      de: ["Urszula Led\xF3chowska", "Jesus, gib mir Geduld mit denen, die mir anvertraut sind."],
      pl: ["Urszul\u0105 Led\xF3chowsk\u0105", "Jezu, daj mi cierpliwo\u015B\u0107 do tych, kt\xF3rych mi powierzono."],
      en: ["Urszula Led\xF3chowska", "Jesus, give me patience with those in my care."],
      fr: ["Urszula Led\xF3chowska", "J\xE9sus, donne-moi la patience avec ceux qui me sont confi\xE9s."],
      es: ["Urszula Led\xF3chowska", "Jes\xFAs, dame paciencia con quienes est\xE1n a mi cuidado."],
      pt: ["Urszula Led\xF3chowska", "Jesus, d\xE1-me paci\xEAncia com quem me foi confiado."]
    }),
    saint("pelczar", "m", {
      de: ["J\xF3zef Sebastian Pelczar", "Jesus, forme mein Herz nach deinem Herzen."],
      pl: ["J\xF3zefem Sebastianem Pelczarem", "Jezu, ukszta\u0142tuj moje serce na wz\xF3r Twojego Serca."],
      en: ["J\xF3zef Sebastian Pelczar", "Jesus, shape my heart after your own."],
      fr: ["J\xF3zef Sebastian Pelczar", "J\xE9sus, fa\xE7onne mon c\u0153ur \xE0 l\u2019image du tien."],
      es: ["J\xF3zef Sebastian Pelczar", "Jes\xFAs, modela mi coraz\xF3n a imagen del tuyo."],
      pt: ["J\xF3zef Sebastian Pelczar", "Jesus, molda o meu cora\xE7\xE3o \xE0 imagem do teu."]
    }),
    saint("gorazd", "m", {
      de: ["Zygmunt Gorazdowski", "Jesus, zeig mir, mit wem ich heute mein Brot teilen kann."],
      pl: ["Zygmuntem Gorazdowskim", "Jezu, poka\u017C mi, z kim mog\u0119 dzi\u015B podzieli\u0107 si\u0119 chlebem."],
      en: ["Zygmunt Gorazdowski", "Jesus, show me who needs a share of my bread today."],
      fr: ["Zygmunt Gorazdowski", "J\xE9sus, montre-moi avec qui partager mon pain aujourd\u2019hui."],
      es: ["Zygmunt Gorazdowski", "Jes\xFAs, mu\xE9strame con qui\xE9n compartir hoy mi pan."],
      pt: ["Zygmunt Gorazdowski", "Jesus, mostra-me com quem repartir hoje o meu p\xE3o."]
    }),
    saint("hurtado", "m", {
      de: ["Alberto Hurtado", "Jesus, schenke jedem Menschen ein sicheres Dach f\xFCr die Nacht."],
      pl: ["Albertem Hurtado", "Jezu, daj ka\u017Cdemu bezpieczny dach nad g\u0142ow\u0105 na t\u0119 noc."],
      en: ["Alberto Hurtado", "Jesus, give everyone a safe place to sleep tonight."],
      fr: ["Alberto Hurtado", "J\xE9sus, donne \xE0 chacun un lieu s\xFBr pour dormir cette nuit."],
      es: ["Alberto Hurtado", "Jes\xFAs, da a todos un lugar seguro donde dormir esta noche."],
      pt: ["Alberto Hurtado", "Jesus, d\xE1 a todos um lugar seguro para dormir esta noite."]
    }),
    saint("andes", "f", {
      de: ["Teresa von den Anden", "Jesus, lass mich deine N\xE4he in der Stille der Berge sp\xFCren."],
      pl: ["Teres\u0105 z And\xF3w", "Jezu, daj mi odczu\u0107 Twoj\u0105 blisko\u015B\u0107 w ciszy g\xF3r."],
      en: ["Teresa of the Andes", "Jesus, let me feel you near in the stillness of the mountains."],
      fr: ["Th\xE9r\xE8se des Andes", "J\xE9sus, fais-moi sentir ta pr\xE9sence dans le silence des montagnes."],
      es: ["Teresa de los Andes", "Jes\xFAs, d\xE9jame sentir tu cercan\xEDa en el silencio de las monta\xF1as."],
      pt: ["Teresa dos Andes", "Jesus, deixa-me sentir a tua presen\xE7a no sil\xEAncio das montanhas."]
    }),
    saint("dulce", "f", {
      de: ["Dulce der Armen", "Jesus, zeig mir, was ich einem Menschen in Not heute geben kann."],
      pl: ["Dulce od Ubogich", "Jezu, poka\u017C mi, co mog\u0119 dzi\u015B da\u0107 cz\u0142owiekowi w potrzebie."],
      en: ["Dulce of the Poor", "Jesus, show me what I can give someone in need today."],
      fr: ["Dulce des Pauvres", "J\xE9sus, montre-moi ce que je peux offrir aujourd\u2019hui \xE0 une personne dans le besoin."],
      es: ["Dulce de los Pobres", "Jes\xFAs, mu\xE9strame qu\xE9 puedo dar hoy a quien lo necesita."],
      pt: ["Dulce dos Pobres", "Jesus, mostra-me o que posso dar hoje a quem precisa."]
    }),
    saint("alphonsa", "f", {
      de: ["Alphonsa von Indien", "Jesus, bleib bei mir, wenn der Schmerz mich wach h\xE4lt."],
      pl: ["Alfons\u0105 z Indii", "Jezu, zosta\u0144 przy mnie, gdy b\xF3l nie daje mi zasn\u0105\u0107."],
      en: ["Alphonsa of India", "Jesus, stay with me when pain keeps me awake."],
      fr: ["Alphonsa de l\u2019Inde", "J\xE9sus, reste aupr\xE8s de moi quand la douleur me tient \xE9veill\xE9."],
      es: ["Alfonsa de la India", "Jes\xFAs, qu\xE9date conmigo cuando el dolor me impida dormir."],
      pt: ["Alfonsa da \xCDndia", "Jesus, fica comigo quando a dor me tira o sono."]
    }),
    saint("thresia", "f", {
      de: ["Mariam Thresia", "Jesus, schenk den Familien nach einem Streit den ersten guten Satz."],
      pl: ["Mariam Thresi\u0105", "Jezu, pom\xF3\u017C rodzinom znale\u017A\u0107 pierwsze dobre s\u0142owo po k\u0142\xF3tni."],
      en: ["Mariam Thresia", "Jesus, give families the first kind word after a quarrel."],
      fr: ["Mariam Thresia", "J\xE9sus, inspire aux familles le premier mot doux apr\xE8s une dispute."],
      es: ["Mariam Thresia", "Jes\xFAs, da a las familias la primera palabra amable tras una discusi\xF3n."],
      pt: ["Mariam Thresia", "Jesus, d\xE1 \xE0s fam\xEDlias a primeira palavra de carinho depois de uma discuss\xE3o."]
    }),
    saint("euphrasia", "f", {
      de: ["Euphrasia Eluvathingal", "Jesus, dir vertraue ich die Bitten an, die man mir anvertraut hat."],
      pl: ["Eufrazj\u0105 Eluvathingal", "Jezu, oddaj\u0119 Ci sprawy tych, kt\xF3rzy prosili mnie o modlitw\u0119."],
      en: ["Euphrasia Eluvathingal", "Jesus, I bring you the needs of those who asked for my prayers."],
      fr: ["Euphrasia Eluvathingal", "J\xE9sus, je te confie les intentions de ceux qui m\u2019ont demand\xE9 de prier."],
      es: ["Euphrasia Eluvathingal", "Jes\xFAs, te conf\xEDo las intenciones de quienes me pidieron oraci\xF3n."],
      pt: ["Euphrasia Eluvathingal", "Jesus, confio-te as inten\xE7\xF5es de quem me pediu uma ora\xE7\xE3o."]
    }),
    saint("toribio", "m", {
      de: ["Toribio Romo", "Jesus, begleite alle, die fern der Heimat Arbeit suchen."],
      pl: ["Toribiem Romo", "Jezu, b\u0105d\u017A z tymi, kt\xF3rzy szukaj\u0105 pracy daleko od domu."],
      en: ["Toribio Romo", "Jesus, travel with those seeking work far from home."],
      fr: ["Toribio Romo", "J\xE9sus, accompagne ceux qui cherchent du travail loin de chez eux."],
      es: ["Toribio Romo", "Jes\xFAs, acompa\xF1a a quienes buscan trabajo lejos de casa."],
      pt: ["Toribio Romo", "Jesus, acompanha quem procura trabalho longe de casa."]
    }),
    saint("magallanes", "m", {
      de: ["Crist\xF3bal Magallanes", "Jesus, gib denen Kraft, die ihren Glauben nur heimlich leben k\xF6nnen."],
      pl: ["Crist\xF3balem Magallanesem", "Jezu, umocnij tych, kt\xF3rzy mog\u0105 wyznawa\u0107 wiar\u0119 tylko w ukryciu."],
      en: ["Crist\xF3bal Magallanes", "Jesus, strengthen those who can only practise their faith in secret."],
      fr: ["Crist\xF3bal Magallanes", "J\xE9sus, fortifie ceux qui ne peuvent vivre leur foi qu\u2019en secret."],
      es: ["Crist\xF3bal Magallanes", "Jes\xFAs, fortalece a quienes solo pueden vivir su fe en secreto."],
      pt: ["Crist\xF3bal Magallanes", "Jesus, fortalece quem s\xF3 pode viver a f\xE9 em segredo."]
    }),
    saint("hernandez", "m", {
      de: ["Jos\xE9 Gregorio Hern\xE1ndez", "Jesus, gib den \xC4rzten Zeit, ihren Patienten zuzuh\xF6ren."],
      pl: ["Jos\xE9 Gregoriem Hern\xE1ndezem", "Jezu, daj lekarzom czas, by wys\u0142ucha\u0107 pacjent\xF3w."],
      en: ["Jos\xE9 Gregorio Hern\xE1ndez", "Jesus, give doctors time to listen to their patients."],
      fr: ["Jos\xE9 Gregorio Hern\xE1ndez", "J\xE9sus, donne aux m\xE9decins le temps d\u2019\xE9couter leurs patients."],
      es: ["Jos\xE9 Gregorio Hern\xE1ndez", "Jes\xFAs, da a los m\xE9dicos tiempo para escuchar a sus pacientes."],
      pt: ["Jos\xE9 Gregorio Hern\xE1ndez", "Jesus, d\xE1 aos m\xE9dicos tempo para ouvirem os seus doentes."]
    }),
    saint("peterrot", "m", {
      de: ["Peter To Rot", "Jesus, segne alle, die Kindern das Beten beibringen."],
      pl: ["Piotrem To Rotem", "Jezu, b\u0142ogos\u0142aw tym, kt\xF3rzy ucz\u0105 dzieci modlitwy."],
      en: ["Peter To Rot", "Jesus, bless everyone who teaches children to pray."],
      fr: ["Pierre To Rot", "J\xE9sus, b\xE9nis ceux qui apprennent aux enfants \xE0 prier."],
      es: ["Pedro To Rot", "Jes\xFAs, bendice a quienes ense\xF1an a los ni\xF1os a rezar."],
      pt: ["Pedro To Rot", "Jesus, aben\xE7oa quem ensina as crian\xE7as a rezar."]
    }),
    saint("longo", "m", {
      de: ["Bartolo Longo", "Maria, f\xFChre mich mit jeder Perle n\xE4her zu Jesus."],
      pl: ["Bartolem Longiem", "Maryjo, z ka\u017Cdym paciorkiem prowad\u017A mnie bli\u017Cej Jezusa."],
      en: ["Bartolo Longo", "Mary, draw me closer to Jesus with every bead."],
      fr: ["Bartolo Longo", "Marie, \xE0 chaque grain du chapelet, rapproche-moi de J\xE9sus."],
      es: ["Bartolo Longo", "Mar\xEDa, con cada cuenta del rosario ac\xE9rcame m\xE1s a Jes\xFAs."],
      pt: ["Bartolo Longo", "Maria, aproxima-me de Jesus a cada conta do ros\xE1rio."]
    }),
    saint("maloyan", "m", {
      de: ["Ignatius Maloyan", "Jesus, bewahre die Gemeinden, die um ihre Zukunft bangen."],
      pl: ["Ignacym Maloyanem", "Jezu, strze\u017C wsp\xF3lnot, kt\xF3re boj\u0105 si\u0119 o swoj\u0105 przysz\u0142o\u015B\u0107."],
      en: ["Ignatius Maloyan", "Jesus, protect communities that fear for their future."],
      fr: ["Ignace Maloyan", "J\xE9sus, prot\xE8ge les communaut\xE9s qui craignent pour leur avenir."],
      es: ["Ignacio Maloyan", "Jes\xFAs, protege a las comunidades que temen por su futuro."],
      pt: ["In\xE1cio Maloyan", "Jesus, protege as comunidades que temem pelo seu futuro."]
    }),
    saint("elisabeth", "f", {
      de: ["Elisabeth von der Dreifaltigkeit", "Heilige Dreifaltigkeit, lass mein Herz ein Ort deiner Ruhe sein."],
      pl: ["El\u017Cbiet\u0105 od Tr\xF3jcy Przenaj\u015Bwi\u0119tszej", "Tr\xF3jco \u015Awi\u0119ta, niech moje serce b\u0119dzie miejscem Twego odpoczynku."],
      en: ["Elizabeth of the Trinity", "Holy Trinity, let my heart be a place of rest for you."],
      fr: ["\xC9lisabeth de la Trinit\xE9", "Trinit\xE9 sainte, fais de mon c\u0153ur un lieu de repos pour toi."],
      es: ["Isabel de la Trinidad", "Trinidad Santa, que mi coraz\xF3n sea tu lugar de descanso."],
      pt: ["Isabel da Trindade", "Trindade Santa, faz do meu cora\xE7\xE3o um lugar de repouso para ti."]
    }),
    saint("mackillop", "f", {
      de: ["Mary MacKillop", "Jesus, st\xE4rke die Lehrer, die heute ein Kind ermutigen."],
      pl: ["Mari\u0105 MacKillop", "Jezu, dodaj si\u0142 nauczycielom, kt\xF3rzy dzi\u015B dodaj\u0105 otuchy dzieciom."],
      en: ["Mary MacKillop", "Jesus, strengthen the teachers who encourage a child today."],
      fr: ["Mary MacKillop", "J\xE9sus, soutiens les enseignants qui encouragent un enfant aujourd\u2019hui."],
      es: ["Mary MacKillop", "Jes\xFAs, fortalece a los maestros que hoy animan a un ni\xF1o."],
      pt: ["Mary MacKillop", "Jesus, fortalece os professores que hoje encorajam uma crian\xE7a."]
    }),
    saint("troncatti", "f", {
      de: ["Maria Troncatti", "Jesus, besch\xFCtze alle, die weite Wege zu Kranken zur\xFCcklegen."],
      pl: ["Mari\u0105 Troncatti", "Jezu, strze\u017C tych, kt\xF3rzy pokonuj\u0105 d\u0142ug\u0105 drog\u0119 do chorych."],
      en: ["Maria Troncatti", "Jesus, protect those who travel far to care for the sick."],
      fr: ["Maria Troncatti", "J\xE9sus, veille sur ceux qui font un long chemin pour soigner les malades."],
      es: ["Maria Troncatti", "Jes\xFAs, protege a quienes recorren largas distancias para cuidar a los enfermos."],
      pt: ["Maria Troncatti", "Jesus, protege quem percorre longos caminhos para cuidar dos doentes."]
    }),
    saint("orione", "m", {
      de: ["Luigi Orione", "Jesus, schenke Kindern ohne Eltern ein liebevolles Zuhause."],
      pl: ["Alojzym Orione", "Jezu, daj osieroconym dzieciom dom pe\u0142en mi\u0142o\u015Bci."],
      en: ["Luigi Orione", "Jesus, give children without parents a loving home."],
      fr: ["Luigi Orione", "J\xE9sus, donne aux enfants sans parents un foyer plein d\u2019amour."],
      es: ["Luis Orione", "Jes\xFAs, da un hogar lleno de amor a los ni\xF1os sin padres."],
      pt: ["Luigi Orione", "Jesus, d\xE1 um lar cheio de amor \xE0s crian\xE7as sem pais."]
    }),
    saint("guanella", "m", {
      de: ["Luigi Guanella", "Jesus, hilf mir, einen alten Menschen in Ruhe erz\xE4hlen zu lassen."],
      pl: ["Alojzym Guanell\u0105", "Jezu, pom\xF3\u017C mi cierpliwie wys\u0142ucha\u0107 opowie\u015Bci starszej osoby."],
      en: ["Luigi Guanella", "Jesus, help me give an older person time to tell their story."],
      fr: ["Luigi Guanella", "J\xE9sus, aide-moi \xE0 laisser \xE0 une personne \xE2g\xE9e le temps de se raconter."],
      es: ["Luis Guanella", "Jes\xFAs, ay\xFAdame a dar a una persona mayor tiempo para contar su historia."],
      pt: ["Luigi Guanella", "Jesus, ajuda-me a dar a uma pessoa idosa tempo para contar a sua hist\xF3ria."]
    }),
    saint("moscati", "m", {
      de: ["Giuseppe Moscati", "Jesus, segne die H\xE4nde, die heute Wunden versorgen."],
      pl: ["J\xF3zefem Moscatim", "Jezu, b\u0142ogos\u0142aw d\u0142onie, kt\xF3re dzi\u015B opatruj\u0105 rany."],
      en: ["Giuseppe Moscati", "Jesus, bless the hands that dress wounds today."],
      fr: ["Giuseppe Moscati", "J\xE9sus, b\xE9nis les mains qui pansent les blessures aujourd\u2019hui."],
      es: ["Giuseppe Moscati", "Jes\xFAs, bendice las manos que hoy curan heridas."],
      pt: ["Giuseppe Moscati", "Jesus, aben\xE7oa as m\xE3os que hoje tratam feridas."]
    }),
    christ("jezus", {
      de: ["der Barmherzige", "Jesus, durch dein Leiden erbarme dich unser und der ganzen Welt.", ","],
      pl: ["Mi\u0142osierny", "Jezu, przez swoj\u0105 m\u0119k\u0119 oka\u017C mi\u0142osierdzie nam i ca\u0142emu \u015Bwiatu."],
      en: ["the Merciful One", "Jesus, through your Passion, have mercy on us and on the whole world.", ","],
      fr: ["le Mis\xE9ricordieux", "J\xE9sus, par ta Passion, prends piti\xE9 de nous et du monde entier.", ","],
      es: ["misericordioso", "Jes\xFAs, por tu pasi\xF3n, ten misericordia de nosotros y del mundo entero."],
      pt: ["misericordioso", "Jesus, pela tua paix\xE3o, tem miseric\xF3rdia de n\xF3s e do mundo inteiro."]
    }),
    christ("sacred", {
      de: ["mit dem heiligsten Herzen", "Herz Jesu, entz\xFCnde in mir Liebe, wo ich gleichg\xFCltig geworden bin."],
      pl: ["o Naj\u015Bwi\u0119tszym Sercu", "Serce Jezusa, rozpal we mnie mi\u0142o\u015B\u0107 tam, gdzie pojawi\u0142a si\u0119 oboj\u0119tno\u015B\u0107."],
      en: ["with His Sacred Heart", "Heart of Jesus, kindle love in me where I have grown indifferent."],
      fr: ["au Sacr\xE9-C\u0153ur", "C\u0153ur de J\xE9sus, ranime en moi l\u2019amour l\xE0 o\xF9 je suis devenu indiff\xE9rent."],
      es: ["con su Sagrado Coraz\xF3n", "Coraz\xF3n de Jes\xFAs, enciende tu amor donde ha crecido mi indiferencia."],
      pt: ["com o seu Sagrado Cora\xE7\xE3o", "Cora\xE7\xE3o de Jesus, acende o amor onde cresceu a minha indiferen\xE7a."]
    }),
    christ("blood", {
      de: ["der sein Blut f\xFCr uns gab", "Jesus, durch dein vergossenes Blut befreie uns von der Last der Schuld.", ","],
      pl: ["kt\xF3ry przela\u0142 za nas Krew", "Jezu, przez przelan\u0105 Krew uwolnij nas od ci\u0119\u017Caru winy.", ","],
      en: ["who shed His blood for us", "Jesus, by the blood you shed, free us from the burden of guilt.", ","],
      fr: ["qui a vers\xE9 son sang", "J\xE9sus, par ton sang vers\xE9, d\xE9livre-nous du poids de nos fautes.", ","],
      es: ["que derram\xF3 su sangre", "Jes\xFAs, por tu sangre derramada, l\xEDbranos del peso de la culpa.", ","],
      pt: ["que derramou o seu sangue", "Jesus, pelo sangue que derramaste, livra-nos do peso da culpa.", ","]
    }),
    christ("holyname", {
      de: ["dessen Name uns rettet", "Jesus, dein Name sei mein Gebet, wenn mir jedes andere Wort fehlt.", ","],
      pl: ["kt\xF3rego Imi\u0119 nas zbawia", "Jezu, niech Twoje imi\u0119 b\u0119dzie moj\u0105 modlitw\u0105, gdy zabraknie innych s\u0142\xF3w.", ","],
      en: ["whose name saves us", "Jesus, let your name be my prayer when no other words come.", ","],
      fr: ["dont le nom nous sauve", "J\xE9sus, que ton nom soit ma pri\xE8re quand les mots me manquent.", ","],
      es: ["cuyo nombre nos salva", "Jes\xFAs, que tu nombre sea mi oraci\xF3n cuando me falten las palabras.", ","],
      pt: ["cujo nome nos salva", "Jesus, que teu nome seja minha ora\xE7\xE3o quando me faltarem palavras.", ","]
    }),
    christ("king", {
      de: ["unser K\xF6nig", "Jesus, regiere in meinem Herzen und lehre mich zu dienen.", ","],
      pl: ["Kr\xF3l", "Jezu, kr\xF3luj w moim sercu i ucz mnie s\u0142u\u017Cy\u0107."],
      en: ["our King", "Jesus, reign in my heart and teach me to serve.", ","],
      fr: ["notre Roi", "J\xE9sus, r\xE8gne dans mon c\u0153ur et apprends-moi \xE0 servir.", ","],
      es: ["nuestro Rey", "Jes\xFAs, reina en mi coraz\xF3n y ens\xE9\xF1ame a servir.", ","],
      pt: ["nosso Rei", "Jesus, reina no meu cora\xE7\xE3o e ensina-me a servir.", ","]
    }),
    christ("peace", {
      de: ["der Friedensf\xFCrst", "Jesus, schenke den Menschen Frieden, die heute mit Angst einschlafen.", ","],
      pl: ["Ksi\u0105\u017C\u0119 Pokoju", "Jezu, daj pok\xF3j tym, kt\xF3rzy dzi\u015B zasypiaj\u0105 w l\u0119ku."],
      en: ["the Prince of Peace", "Jesus, give peace to those who fall asleep afraid tonight.", ","],
      fr: ["le Prince de la paix", "J\xE9sus, donne la paix \xE0 ceux qui s\u2019endorment dans la peur ce soir.", ","],
      es: ["el Pr\xEDncipe de la Paz", "Jes\xFAs, da paz a quienes esta noche se duermen con miedo.", ","],
      pt: ["o Pr\xEDncipe da Paz", "Jesus, d\xE1 paz aos que adormecem com medo esta noite.", ","]
    }),
    christ("shepherd", {
      de: ["der gute Hirte", "Jesus, geh dem einen nach, den wir aus dem Blick verloren haben.", ","],
      pl: ["Dobry Pasterz", "Jezu, odszukaj tego, kogo stracili\u015Bmy z oczu."],
      en: ["the Good Shepherd", "Jesus, seek out the one we have lost sight of.", ","],
      fr: ["le Bon Pasteur", "J\xE9sus, pars \xE0 la recherche de celui que nous avons perdu de vue.", ","],
      es: ["el Buen Pastor", "Jes\xFAs, busca a quien hemos perdido de vista.", ","],
      pt: ["o Bom Pastor", "Jesus, procura aquele que perdemos de vista.", ","]
    }),
    christ("gethsemane", {
      de: ["betet am \xD6lberg", "Jesus, lass mich bei dir wachen, wenn Angst und Einsamkeit schwer auf mir liegen."],
      pl: ["modl\u0105cy si\u0119 w Ogr\xF3jcu", "Jezu, pozw\xF3l mi czuwa\u0107 z Tob\u0105, gdy ci\u0105\u017Cy mi l\u0119k i samotno\u015B\u0107."],
      en: ["praying in Gethsemane", "Jesus, let me keep watch with you when fear and loneliness weigh on me."],
      fr: ["en pri\xE8re \xE0 Geths\xE9mani", "J\xE9sus, laisse-moi veiller avec toi quand la peur et la solitude me p\xE8sent."],
      es: ["orando en Getseman\xED", "Jes\xFAs, d\xE9jame velar contigo cuando me pesen el miedo y la soledad."],
      pt: ["em ora\xE7\xE3o no Gets\xE9mani", "Jesus, deixa-me vigiar contigo quando o medo e a solid\xE3o pesarem sobre mim."]
    }),
    christ("eccehomo", {
      de: ["mit Dornen gekr\xF6nt", "Jesus, du hast Spott ertragen. Lass mich die W\xFCrde der Gedem\xFCtigten sch\xFCtzen.", ","],
      pl: ["cierniem ukoronowany", "Jezu wy\u015Bmiany, naucz mnie broni\u0107 godno\u015Bci poni\u017Canych."],
      en: ["crowned with thorns", "Jesus, you endured mockery. Help me defend the dignity of those humiliated.", ","],
      fr: ["couronn\xE9 d\u2019\xE9pines", "J\xE9sus humili\xE9, apprends-moi \xE0 d\xE9fendre la dignit\xE9 de ceux que l\u2019on m\xE9prise.", ","],
      es: ["coronado de espinas", "Jes\xFAs, sufriste burlas. Ay\xFAdame a defender la dignidad de los humillados.", ","],
      pt: ["coroado de espinhos", "Jesus, sofreste zombarias. Ajuda-me a defender a dignidade dos humilhados.", ","]
    }),
    christ("cross", {
      de: ["tr\xE4gt das Kreuz", "Jesus, zeig mir, wessen Kreuz ich heute ein St\xFCck mittragen kann."],
      pl: ["nios\u0105cy krzy\u017C", "Jezu, poka\u017C mi, komu mog\u0119 dzi\u015B pom\xF3c nie\u015B\u0107 krzy\u017C."],
      en: ["carrying His cross", "Jesus, show me whose cross I can help carry today."],
      fr: ["portant sa croix", "J\xE9sus, montre-moi qui je peux aider \xE0 porter sa croix aujourd\u2019hui."],
      es: ["cargando con la cruz", "Jes\xFAs, mu\xE9strame a qui\xE9n puedo ayudar hoy a llevar su cruz."],
      pt: ["com a cruz \xE0s costas", "Jesus, mostra-me quem posso ajudar hoje a carregar a sua cruz."]
    }),
    christ("risen", {
      de: ["der Auferstandene", "Auferstandener Herr, lass mich auch am Grab eines geliebten Menschen hoffen.", ","],
      pl: ["Zmartwychwsta\u0142y", "Zmartwychwsta\u0142y Panie, daj mi nadziej\u0119 tak\u017Ce przy grobie bliskiej osoby."],
      en: ["the Risen Lord", "Risen Lord, sustain my hope even at the grave of someone I love.", ","],
      fr: ["ressuscit\xE9", "Seigneur ressuscit\xE9, garde mon esp\xE9rance devant la tombe d\u2019un \xEAtre aim\xE9."],
      es: ["resucitado", "Se\xF1or resucitado, sost\xE9n mi esperanza ante la tumba de un ser querido."],
      pt: ["ressuscitado", "Senhor ressuscitado, sustenta a minha esperan\xE7a junto ao t\xFAmulo de quem amo."]
    }),
    christ("ascension", {
      de: ["aufgefahren in den Himmel", "Jesus, richte meinen Blick zum Himmel und meine Schritte zum N\xE4chsten.", ","],
      pl: ["wst\u0119puj\u0105cy do nieba", "Jezu, skieruj m\xF3j wzrok ku niebu, a moje kroki ku bli\u017Aniemu."],
      en: ["ascending into heaven", "Jesus, turn my eyes towards heaven and my steps towards my neighbour."],
      fr: ["mont\xE9 au ciel", "J\xE9sus, tourne mes yeux vers le ciel et mes pas vers mon prochain."],
      es: ["subiendo al cielo", "Jes\xFAs, dirige mi mirada al cielo y mis pasos al pr\xF3jimo."],
      pt: ["a subir ao C\xE9u", "Jesus, dirige o meu olhar para o c\xE9u e os meus passos para o pr\xF3ximo."]
    }),
    christ("bread", {
      de: ["das Brot des Lebens", "Jesus, stille meinen Hunger nach dir und lass mich mein Brot teilen.", ","],
      pl: ["Chleb \u017Cycia", "Jezu, nasy\u0107 m\xF3j g\u0142\xF3d Ciebie i naucz mnie dzieli\u0107 si\u0119 chlebem."],
      en: ["the Bread of Life", "Jesus, satisfy my hunger for you and teach me to share my bread.", ","],
      fr: ["le Pain de vie", "J\xE9sus, comble ma faim de toi et apprends-moi \xE0 partager mon pain.", ","],
      es: ["el Pan de vida", "Jes\xFAs, sacia mi hambre de ti y ens\xE9\xF1ame a compartir el pan.", ","],
      pt: ["o P\xE3o da vida", "Jesus, sacia a minha fome de ti e ensina-me a partilhar o p\xE3o.", ","]
    }),
    christ("light", {
      de: ["das Licht der Welt", "Jesus, schenke mir genug Licht f\xFCr den n\xE4chsten Schritt.", ","],
      pl: ["\u015Awiat\u0142o\u015B\u0107 \u015Bwiata", "Jezu, daj mi tyle \u015Bwiat\u0142a, ile trzeba na nast\u0119pny krok."],
      en: ["the Light of the World", "Jesus, give me enough light for the next step.", ","],
      fr: ["la Lumi\xE8re du monde", "J\xE9sus, donne-moi assez de lumi\xE8re pour le prochain pas.", ","],
      es: ["la Luz del mundo", "Jes\xFAs, dame luz suficiente para el siguiente paso.", ","],
      pt: ["a Luz do mundo", "Jesus, d\xE1-me luz suficiente para o pr\xF3ximo passo.", ","]
    }),
    christ("teacher", {
      de: ["unser Lehrer", "Jesus, lass mich ein Wort aus deiner Lehre heute in die Tat umsetzen.", ","],
      pl: ["Nauczyciel", "Jezu, pom\xF3\u017C mi dzi\u015B wprowadzi\u0107 w \u017Cycie jedno z Twoich s\u0142\xF3w."],
      en: ["our Teacher", "Jesus, help me put one thing you taught into practice today.", ","],
      fr: ["notre Ma\xEEtre", "J\xE9sus, aide-moi \xE0 mettre en pratique une de tes paroles aujourd\u2019hui.", ","],
      es: ["nuestro Maestro", "Jes\xFAs, ay\xFAdame a poner hoy en pr\xE1ctica una de tus ense\xF1anzas.", ","],
      pt: ["nosso Mestre", "Jesus, ajuda-me a p\xF4r em pr\xE1tica hoje um dos teus ensinamentos.", ","]
    }),
    christ("healer", {
      de: ["unser Heiland", "Jesus, ber\xFChre in mir die Wunde, von der ich nur schwer sprechen kann.", ","],
      pl: ["Uzdrowiciel", "Jezu, dotknij we mnie rany, o kt\xF3rej tak trudno mi m\xF3wi\u0107."],
      en: ["our Healer", "Jesus, touch the wound I find hard to speak about.", ","],
      fr: ["qui nous gu\xE9rit", "J\xE9sus, touche en moi la blessure dont j\u2019ai du mal \xE0 parler.", ","],
      es: ["que nos sana", "Jes\xFAs, toca en m\xED la herida de la que me cuesta hablar.", ","],
      pt: ["que nos cura", "Jesus, toca em mim a ferida de que me custa falar.", ","]
    }),
    christ("nativity", {
      de: ["geboren in Betlehem", "Jesus, als Kind hast du dich uns anvertraut. Lehre uns, die Kleinsten zu sch\xFCtzen.", ","],
      pl: ["narodzony w Betlejem", "Jezu, jako dziecko zaufa\u0142e\u015B ludziom. Naucz nas chroni\u0107 najmniejszych."],
      en: ["born in Bethlehem", "Jesus, you came to us as a child. Teach us to protect the little ones.", ","],
      fr: ["n\xE9 \xE0 Bethl\xE9em", "J\xE9sus, tu es venu enfant parmi nous. Apprends-nous \xE0 prot\xE9ger les petits.", ","],
      es: ["nacido en Bel\xE9n", "Jes\xFAs, viniste como ni\xF1o. Ens\xE9\xF1anos a cuidar de los m\xE1s peque\xF1os.", ","],
      pt: ["nascido em Bel\xE9m", "Jesus, vieste como crian\xE7a. Ensina-nos a proteger os pequeninos.", ","]
    }),
    christ("carpenter", {
      de: ["der Zimmermann aus Nazaret", "Jesus, segne das Werk meiner H\xE4nde und die Menschen, denen es dient.", ","],
      pl: ["Cie\u015Bla z Nazaretu", "Jezu, pob\u0142ogos\u0142aw prac\u0119 moich r\u0105k i tych, kt\xF3rym ona s\u0142u\u017Cy."],
      en: ["the Carpenter of Nazareth", "Jesus, bless the work of my hands and the people it serves.", ","],
      fr: ["le charpentier de Nazareth", "J\xE9sus, b\xE9nis le travail de mes mains et ceux \xE0 qui il profite.", ","],
      es: ["el carpintero de Nazaret", "Jes\xFAs, bendice el trabajo de mis manos y a quienes sirve.", ","],
      pt: ["o carpinteiro de Nazar\xE9", "Jesus, aben\xE7oa o trabalho das minhas m\xE3os e aqueles a quem serve.", ","]
    }),
    christ("baptism", {
      de: ["im Jordan getauft", "Jesus, erinnere mich an die Taufe und daran, dass ich Gottes geliebtes Kind bin.", ","],
      pl: ["ochrzczony w Jordanie", "Jezu, przypomnij mi m\xF3j chrzest i to, \u017Ce jestem ukochanym dzieckiem Boga."],
      en: ["baptized in the Jordan", "Jesus, remind me of my baptism and that I am God\u2019s beloved child.", ","],
      fr: ["baptis\xE9 dans le Jourdain", "J\xE9sus, rappelle-moi mon bapt\xEAme et que je suis l\u2019enfant bien-aim\xE9 de Dieu.", ","],
      es: ["bautizado en el Jord\xE1n", "Jes\xFAs, recu\xE9rdame mi bautismo y el amor que Dios me tiene como hijo suyo.", ","],
      pt: ["batizado no Jord\xE3o", "Jesus, recorda-me o meu batismo e o amor de Deus por mim.", ","]
    }),
    christ("priest", {
      de: ["der ewige Hohepriester", "Jesus, trage unser Gebet vor den Vater, auch das unausgesprochene.", ","],
      pl: ["Wieczny Kap\u0142an", "Jezu, zanie\u015B Ojcu nasz\u0105 modlitw\u0119, tak\u017Ce t\u0119 niewypowiedzian\u0105."],
      en: ["the Eternal High Priest", "Jesus, bring our prayers before the Father, even those we cannot voice.", ","],
      fr: ["le Grand Pr\xEAtre \xE9ternel", "J\xE9sus, porte au P\xE8re nos pri\xE8res, m\xEAme celles que nous ne savons pas dire.", ","],
      es: ["el Sumo y Eterno Sacerdote", "Jes\xFAs, lleva al Padre nuestras oraciones, incluso las que no sabemos expresar.", ","],
      pt: ["o Sumo e Eterno Sacerdote", "Jesus, leva ao Pai as nossas ora\xE7\xF5es, mesmo as que n\xE3o sabemos dizer.", ","]
    }),
    christ("eucharist", {
      de: ["in der Eucharistie", "Jesus, du schenkst dich uns am Altar. Mach uns zu einer Gemeinschaft."],
      pl: ["obecny w Eucharystii", "Jezu, dajesz nam siebie przy o\u0142tarzu. Uczy\u0144 nas jedn\u0105 wsp\xF3lnot\u0105."],
      en: ["in the Eucharist", "Jesus, you give yourself to us at the altar. Make us one community."],
      fr: ["pr\xE9sent dans l\u2019Eucharistie", "J\xE9sus, tu te donnes \xE0 nous \xE0 l\u2019autel. Fais de nous une seule communaut\xE9."],
      es: ["presente en la Eucarist\xEDa", "Jes\xFAs, te entregas en el altar. Haz de nosotros una sola comunidad."],
      pt: ["presente na Eucaristia", "Jesus, tu te d\xE1s a n\xF3s no altar. Faz de n\xF3s uma s\xF3 comunidade."]
    }),
    christ("vine", {
      de: ["der wahre Weinstock", "Jesus, lass mich mit dir verbunden bleiben und Frucht bringen f\xFCr andere.", ","],
      pl: ["Prawdziwy Krzew Winny", "Jezu, pom\xF3\u017C mi trwa\u0107 w Tobie i wydawa\u0107 owoce dla innych."],
      en: ["the True Vine", "Jesus, keep me joined to you so my life bears fruit for others.", ","],
      fr: ["la vraie Vigne", "J\xE9sus, que je demeure en toi et porte du fruit pour les autres.", ","],
      es: ["la Vid verdadera", "Jes\xFAs, que permanezca unido a ti y d\xE9 fruto para los dem\xE1s.", ","],
      pt: ["a Videira verdadeira", "Jesus, que eu permane\xE7a em ti e d\xEA fruto para os outros.", ","]
    }),
    christ("comfort", {
      de: ["unser Tr\xF6ster", "Jesus, setz dich zu mir in meiner Trauer, bis ich wieder aufatmen kann.", ","],
      pl: ["Pocieszyciel strapionych", "Jezu, usi\u0105d\u017A przy mnie w smutku, a\u017C zn\xF3w odetchn\u0119 z ulg\u0105."],
      en: ["our Comforter", "Jesus, sit with me in my grief until I can breathe freely again.", ","],
      fr: ["qui console les afflig\xE9s", "J\xE9sus, reste aupr\xE8s de moi dans mon deuil jusqu\u2019\xE0 ce que je retrouve mon souffle.", ","],
      es: ["que consuela al afligido", "Jes\xFAs, qu\xE9date conmigo en mi dolor hasta que pueda volver a respirar en paz.", ","],
      pt: ["consolador dos aflitos", "Jesus, fica comigo na tristeza at\xE9 que eu possa respirar em paz.", ","]
    }),
    christ("well", {
      de: ["die Quelle des Lebens", "Jesus, lass aus deiner Barmherzigkeit neues Leben in mir wachsen.", ","],
      pl: ["\u0179r\xF3d\u0142o \u017Cycia", "Jezu, niech z Twojego mi\u0142osierdzia zrodzi si\u0119 we mnie nowe \u017Cycie."],
      en: ["the Fountain of Life", "Jesus, let your mercy be the spring of new life in me.", ","],
      fr: ["la Source de vie", "J\xE9sus, que ta mis\xE9ricorde soit en moi source de vie nouvelle.", ","],
      es: ["la Fuente de vida", "Jes\xFAs, que tu misericordia sea en m\xED fuente de vida nueva.", ","],
      pt: ["a Fonte da vida", "Jesus, que a tua miseric\xF3rdia seja em mim fonte de vida nova.", ","]
    }),
    christ("pantocrat", {
      de: ["der Herr der Welt", "Christus, in deine H\xE4nde lege ich die Welt und alles, was mir Sorgen macht.", ","],
      pl: ["Pantokrator", "Chryste, w Twoje r\u0119ce sk\u0142adam \u015Bwiat i wszystkie moje troski."],
      en: ["Lord of all", "Christ, into your hands I place the world and all that troubles me.", ","],
      fr: ["le Ma\xEEtre de l\u2019univers", "Christ, je d\xE9pose entre tes mains le monde et tout ce qui m\u2019inqui\xE8te.", ","],
      es: ["el Se\xF1or del universo", "Cristo, pongo en tus manos el mundo y todo lo que me inquieta.", ","],
      pt: ["o Senhor do Universo", "Cristo, entrego nas tuas m\xE3os o mundo e tudo o que me inquieta.", ","]
    })
  ];

  // src/hero-catalog.ts
  var local = new Map(motifs.map((m) => [m.id, m]));
  var languages = Object.keys(headings);
  var remembrance = {
    de: "In Erinnerung an",
    pl: "Wspominamy",
    en: "In memory of",
    fr: "En m\xE9moire de",
    es: "En memoria de",
    pt: "Em mem\xF3ria de"
  };
  var generic = {
    de: ["Im Gebet", "Jesus, lass mich heute in deiner Liebe bleiben.", "Maria, begleite mich heute auf meinem Weg.", "Gott, st\xE4rke meinen Glauben durch das Beispiel derer, die dir gefolgt sind."],
    pl: ["Modlitwa", "Jezu, pozw\xF3l mi dzi\u015B trwa\u0107 w Twojej mi\u0142o\u015Bci.", "Maryjo, towarzysz mi dzisiaj w drodze.", "Bo\u017Ce, umocnij moj\u0105 wiar\u0119 przyk\u0142adem tych, kt\xF3rzy poszli za Tob\u0105."],
    en: ["In prayer", "Jesus, help me remain in your love today.", "Mary, walk beside me today.", "God, strengthen my faith through the example of those who followed you."],
    fr: ["En pri\xE8re", "J\xE9sus, aide-moi \xE0 demeurer dans ton amour aujourd\u2019hui.", "Marie, accompagne-moi sur mon chemin aujourd\u2019hui.", "Seigneur, affermis ma foi par l\u2019exemple de ceux qui t\u2019ont suivi."],
    es: ["En oraci\xF3n", "Jes\xFAs, ay\xFAdame a permanecer hoy en tu amor.", "Mar\xEDa, acomp\xE1\xF1ame hoy en mi camino.", "Se\xF1or, fortalece mi fe con el ejemplo de quienes te siguieron."],
    pt: ["Em ora\xE7\xE3o", "Jesus, ajuda-me a permanecer hoje no teu amor.", "Maria, acompanha-me hoje no meu caminho.", "Senhor, fortalece a minha f\xE9 pelo exemplo de quem te seguiu."]
  };
  function catalogMotifs(entries) {
    const subjects = /* @__PURE__ */ new Map();
    for (const entry of entries) {
      const id = entry.id.replace(/-graphic$/, "");
      if (entry.id === id || !subjects.has(id)) subjects.set(id, entry);
    }
    const result = [];
    for (const [id, entry] of subjects) {
      const category = id === "pmkdus" ? "mary" : entry.category === "mysteries" && entry.hero ? "mysteries" : entry.category === "mary" || entry.category === "jesus" ? entry.category : ["saints", "martyrs", "apostles"].includes(entry.category ?? "") ? "saints" : void 0;
      if (!category || entry.hero === false) continue;
      const fallback = local.get(id);
      const meta = entry.hero;
      const source = entry.sources["466"] ?? entry.sources["240"] ?? entry.sources["368x448"] ?? entry.sources["448x368"];
      if (!source) continue;
      const image = typeof meta?.image === "string" && /^hero\/[\w-]+\.webp(?:\?v=[a-f0-9]+)?$/.test(meta.image) ? repository + meta.image : source;
      const text = {};
      const opening = {};
      const gender = meta?.gender === "f" || meta?.gender === "m" ? meta.gender : void 0;
      for (const lang of languages) {
        const reflection = category === "mysteries" ? meta?.reflections?.[lang] : void 0;
        if (Array.isArray(reflection) && reflection.length === 3 && reflection.every((value) => typeof value === "string" && value.trim())) {
          opening[lang] = reflection[0];
          text[lang] = [reflection[1], reflection[2]];
          continue;
        }
        const parts = meta?.text?.[lang];
        if (Array.isArray(parts) && typeof parts[0] === "string" && parts[0].trim() && typeof parts[1] === "string" && parts[1].trim()) {
          text[lang] = parts[2] === "," ? [parts[0], parts[1], ","] : [parts[0], parts[1]];
          if (meta?.memorial === true) opening[lang] = remembrance[lang];
          else if (category === "saints" && !gender) opening[lang] = generic[lang][0];
        } else if (category === "mysteries") {
          text[lang] = [entry.names?.[lang] || entry.name || entry.label, generic[lang][0]];
        } else if (!meta && fallback) {
          text[lang] = fallback.text[lang];
        } else {
          const name = [entry.names?.[lang], lang === "pl" ? entry.label : entry.name, entry.label, id].find((x) => typeof x === "string" && x.trim());
          opening[lang] = generic[lang][0];
          text[lang] = [name, generic[lang][category === "jesus" ? 1 : category === "mary" ? 2 : 3]];
        }
      }
      const place = typeof meta?.place === "string" ? meta.place : fallback?.place;
      const country = typeof meta?.country === "string" && /^[A-Z]{2}$/.test(meta.country) ? meta.country : fallback?.country;
      const mysterySet = category === "mysteries" ? mysterySets.find((set) => set === meta?.mysterySet) : void 0;
      result.push({
        id,
        category,
        image,
        source,
        opening,
        text,
        place,
        country,
        mysterySet,
        names: entry.names,
        gender: meta ? gender : fallback?.gender,
        blessed: meta ? meta.blessed === true : fallback?.blessed
      });
    }
    return result;
  }

  // src/hero.ts
  var introMs = 3e3;
  var prayerMs = 8e3;
  function shuffle(values) {
    for (let i = values.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [values[i], values[j]] = [values[j], values[i]];
    }
    return values;
  }
  function draw(pool, size) {
    let deck = [];
    return () => {
      const group = [];
      while (group.length < Math.min(size, pool.length)) {
        if (!deck.length) deck = shuffle([...pool]);
        const next = deck.findIndex((entry) => !group.includes(entry));
        group.push(deck.splice(next, 1)[0]);
      }
      return group;
    };
  }
  function itinerary(previous = "", catalog = motifs) {
    const saints = shuffle(catalog.filter((entry) => entry.category === "saints"));
    const mary = catalog.filter((entry) => entry.category === "mary");
    const mysteries = catalog.filter((entry) => entry.category === "mysteries");
    const jesus = catalog.filter((entry) => entry.category === "jesus");
    const rounds = Math.max(
      1,
      Math.ceil(saints.length / 4),
      Math.ceil(mary.length / 3),
      Math.ceil(mysteries.length / 3),
      jesus.length
    );
    const pools = shuffle([
      { pool: mysteries, pick: draw(mysteries, 3) },
      { pool: mary, pick: draw(mary, 3) },
      { pool: saints, pick: draw(saints, 3) },
      { pool: jesus, pick: draw(jesus, 1) }
    ].filter(({ pool }) => pool.length));
    if (pools[0]?.pool.some((entry) => entry.id === previous)) {
      pools.push(...pools.splice(0, 1));
    }
    const visits = [];
    for (let i = 0; i < rounds; i++) {
      for (const { pool, pick } of pools) {
        const group = pool === saints && saints.length >= rounds * 3 ? saints.slice(Math.floor(i * saints.length / rounds), Math.floor((i + 1) * saints.length / rounds)) : pick();
        group.forEach((_, position) => visits.push({ group, position }));
      }
    }
    return visits;
  }
  function withWelcome(visits) {
    const cut = /* @__PURE__ */ new Map();
    for (let start = visits.length - 12; start >= 0; start--) {
      if (visits[start].position !== 0) continue;
      const ends = [];
      for (let end = start + 12; end <= start + 18; end++) {
        if (end === visits.length || cut.has(end)) ends.push(end);
      }
      if (ends.length) cut.set(start, ends[Math.floor(Math.random() * ends.length)]);
    }
    const order = [];
    for (let start = 0; start < visits.length; ) {
      const end = cut.get(start) ?? visits.length;
      order.push(null, ...visits.slice(start, end));
      start = end;
    }
    return order;
  }
  function element(tag, className) {
    const node = document.createElement(tag);
    node.className = className;
    return node;
  }
  function spaceMysteryArcs(halo) {
    const radius = 234;
    const angle = 11 * Math.PI / 180;
    const x = (radius * Math.sin(angle)).toFixed(2);
    const y = (radius * Math.cos(angle)).toFixed(2);
    for (const arc of halo.querySelectorAll(':scope > g[transform^="rotate"]')) {
      arc.querySelector("path")?.setAttribute("d", "M" + x + " -" + y + " A234 234 0 0 1 " + y + " -" + x);
      const ends = arc.querySelectorAll('circle[r="1.45"]');
      ends[0]?.setAttribute("transform", "translate(" + x + " -" + y + ")");
      ends[1]?.setAttribute("transform", "translate(" + y + " -" + x + ")");
    }
  }
  async function prepare(visit, ring) {
    const { group } = visit;
    const category = group[0].category;
    const windows = category === "saints";
    const panel = element("div", "sr-inside sr-slide");
    const round = category === "mary" || category === "mysteries";
    const art = element("div", windows ? "sr-windows" : round ? "sr-product sr-shrine" : "sr-christ");
    art.setAttribute("aria-hidden", "true");
    const markers = [];
    if (round) {
      const halo = ring.cloneNode(true);
      art.append(halo);
      if (category === "mysteries") {
        spaceMysteryArcs(halo);
        const icons = halo.querySelectorAll(':scope > g[transform^="translate"]');
        icons.forEach((icon, i) => {
          const disc = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          const set = mysterySets[i];
          if (!set) return;
          disc.setAttribute("r", "30");
          disc.classList.add("sr-marker");
          const detail = document.createElementNS("http://www.w3.org/2000/svg", "path");
          detail.setAttribute("d", {
            joyful: "M-12 -12l-3 -3M12 -12l3 -3M-12 12l-3 3M12 12l3 3",
            luminous: "M-12 -11h-4M12 -11h4M-11 -16l-3 -2M11 -16l3 -2M-6 4Q0 8 6 4",
            sorrowful: "M-5 -12l-4 -4M5 -12l4 -4M-5 -2l-6 6M5 -2l6 6M-6 13h12",
            glorious: "M0 -3l3 5 -3 5 -3 -5ZM-8 4h1M7 4h1"
          }[set]);
          detail.classList.add("sr-engraving");
          icon.prepend(disc);
          icon.append(detail);
          icon.dataset.set = set;
          markers.push(icon);
        });
      }
    }
    panel.append(art);
    const frame = element("div", "sr-portrait");
    if (!windows) art.append(frame);
    function localImage({ id, blessed }) {
      const version = id === "jezus" ? "?v=art-4" : blessed ? "?v=portrait-2" : category === "mary" ? "?v=art-3" : "";
      return "design/hero/" + id + ".webp" + version;
    }
    const images = group.map((item) => {
      const img = new Image();
      img.alt = "";
      img.src = item.image ?? localImage(item);
      if (windows) {
        const arch = element("div", "sr-portrait");
        arch.append(img);
        art.append(arch);
      } else frame.append(img);
      return img;
    });
    await Promise.all(images.map(async (img, i) => {
      const item = group[i];
      const local2 = motifs.some((m) => m.id === item.id) ? localImage(item) : void 0;
      const candidates = /* @__PURE__ */ new Set([img.src, local2, item.source]);
      for (const alternative of candidates) {
        if (!alternative) continue;
        if (alternative !== img.src) img.src = alternative;
        try {
          await img.decode();
          return;
        } catch {
        }
      }
      img.hidden = true;
    }));
    let position = -1;
    function show(index, language) {
      const motif = group[index];
      panel.dataset.motif = motif.id;
      panel.dataset.category = category;
      for (const marker of markers) {
        marker.classList.toggle("sr-active", marker.dataset.set === motif.mysterySet);
      }
      const [opening, word] = heroTitle(motif, language);
      const copy6 = element("div", position < 0 ? "sr-copy sr-enter" : "sr-copy");
      const label = element("div", "sr-over");
      label.textContent = "Smart Rosary";
      if (category === "mysteries" && motif.names?.[language]) {
        const subject = element("span", "sr-visually-hidden");
        subject.textContent = " \xB7 " + motif.names[language];
        label.append(subject);
      }
      const caption = mysteryCaption(motif, language) || heroPlace(motif, language);
      if (caption) {
        const place = element("span", "sr-place");
        place.textContent = caption;
        label.append(place);
      }
      const title = document.createElement("h2");
      const emphasis = document.createElement("em");
      const prayer = document.createElement("p");
      emphasis.textContent = word.endsWith(".") ? word : word + ".";
      title.replaceChildren(opening + " ", emphasis);
      title.classList.toggle("sr-long", word.length >= 13);
      title.classList.toggle("sr-longest", word.length >= 18);
      title.classList.toggle("sr-extra-long", word.length > 21);
      prayer.textContent = motif.text[language][1];
      copy6.append(label, title, prayer);
      if (position < 0) panel.prepend(copy6);
      else panel.firstElementChild.replaceWith(copy6);
      if (position === index) return;
      images.forEach((img, i) => {
        if (windows) {
          const offset = (i - index + group.length) % group.length;
          img.parentElement.dataset.slot = offset && offset === group.length - 1 ? "left" : ["center", "right", "back"][offset];
        } else if (round) {
          const offset = i - index;
          img.style.transform = offset ? "translateX(calc(" + offset * 100 + "% - " + offset + " * var(--seam)))" : "translateX(0%)";
          img.style.zIndex = i === index ? "2" : i === position ? "1" : "0";
          img.classList.toggle("sr-from-right", i === index && position >= 0 && index > position);
          img.classList.toggle("sr-from-left", i === index && position >= 0 && index < position);
        } else {
          img.style.transform = "translateX(" + (i - index) * 100 + "%)";
        }
      });
      position = index;
    }
    return { panel, group, show, available: (i) => !images[i].hidden, translate: (lang) => show(position, lang) };
  }
  var controlLabels = {
    de: ["Diashow", "Vorheriges Motiv", "Diashow anhalten", "Diashow abspielen", "N\xE4chstes Motiv"],
    pl: ["Pokaz slajd\xF3w", "Poprzedni obraz", "Wstrzymaj pokaz", "Odtw\xF3rz pokaz", "Nast\u0119pny obraz"],
    en: ["Slideshow", "Previous image", "Pause slideshow", "Play slideshow", "Next image"],
    fr: ["Diaporama", "Image pr\xE9c\xE9dente", "Mettre en pause", "Lire le diaporama", "Image suivante"],
    es: ["Presentaci\xF3n", "Imagen anterior", "Pausar la presentaci\xF3n", "Reproducir la presentaci\xF3n", "Imagen siguiente"],
    pt: ["Apresenta\xE7\xE3o", "Imagem anterior", "Pausar a apresenta\xE7\xE3o", "Reproduzir a apresenta\xE7\xE3o", "Pr\xF3xima imagem"]
  };
  function stepIndex(index, direction, total) {
    if (index < 0) return direction === 1 ? 0 : total - 1;
    return (index + direction + total) % total;
  }
  function initHero() {
    const hero = document.querySelector(".sr-hero");
    const original = hero?.querySelector(".sr-inside");
    const ring = original?.querySelector(".halo");
    const controls2 = hero?.querySelector(".sr-hero-controls");
    if (!hero || !original || !ring || !controls2) return;
    const prev = controls2.querySelector('[data-hero="prev"]');
    const toggle = controls2.querySelector('[data-hero="toggle"]');
    const next = controls2.querySelector('[data-hero="next"]');
    const status = controls2.querySelector('[role="status"]');
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let paused = reduced.matches;
    let language = "en";
    let order = withWelcome(itinerary());
    let pendingOrder;
    let index = 0;
    let requested = 0;
    let current;
    let preload;
    let timer;
    let inView = true;
    let generation = 0;
    let fadingText;
    const labelControls = () => {
      const [group, back, pause, play, forward] = controlLabels[language];
      controls2.setAttribute("aria-label", group);
      controls2.toggleAttribute("data-paused", paused);
      for (const [button, text] of [[prev, back], [toggle, paused ? play : pause], [next, forward]]) {
        button.title = text;
        button.setAttribute("aria-label", text);
      }
    };
    translated((lang) => {
      language = lang === "la" || lang === "it" ? "en" : lang;
      current?.translate(language);
      labelControls();
    });
    const load = (visit) => {
      if (current?.group === visit.group) return current;
      if (preload?.group !== visit.group) {
        preload = { group: visit.group, ready: prepare(visit, ring).catch(() => void 0) };
      }
      return preload.ready;
    };
    const schedule = () => {
      clearTimeout(timer);
      if (paused || document.hidden || !inView) return;
      const upcoming = order[stepIndex(requested, 1, order.length)];
      if (upcoming) void load(upcoming);
      timer = window.setTimeout(() => move(1, false), current ? prayerMs : introMs);
    };
    const move = async (direction, manual) => {
      clearTimeout(timer);
      if (!current && index === requested && pendingOrder) {
        requested = index = 0;
        order = pendingOrder;
        pendingOrder = void 0;
        preload = void 0;
      }
      const token = ++generation;
      requested = stepIndex(requested, direction, order.length);
      const visit = order[requested];
      const slide = visit ? await load(visit) : void 0;
      if (token !== generation) return;
      if (!manual && (paused || document.hidden || !inView)) {
        requested = index;
        return;
      }
      if (visit && (!slide || !slide.available(visit.position))) return move(direction, manual);
      if (!visit || slide) {
        fadingText?.cancel();
        fadingText = void 0;
        index = requested;
        if (visit && slide) {
          slide.show(visit.position, language);
        }
        if (slide !== current) {
          const outgoing = current?.panel;
          const leaving = outgoing ?? original;
          const caption = leaving.querySelector(".sr-copy");
          const opacity = getComputedStyle(caption).opacity;
          leaving.classList.add("sr-away");
          if (!reduced.matches && opacity !== "0") {
            fadingText = caption.animate([
              { opacity, visibility: "visible" },
              { opacity: 0, visibility: "hidden" }
            ], { duration: 450, easing: "ease" });
          }
          outgoing?.setAttribute("aria-hidden", "true");
          if (slide) {
            preload = void 0;
            hero.append(slide.panel);
          } else {
            original.classList.remove("sr-away");
            original.classList.add("sr-return");
          }
          current = slide;
          if (outgoing) window.setTimeout(() => outgoing.remove(), 1e3);
        }
        if (manual) status.textContent = (slide?.panel ?? original).querySelector(".sr-copy").innerText;
      }
      schedule();
    };
    const setPaused = (value) => {
      paused = value;
      labelControls();
      schedule();
    };
    prev.addEventListener("click", () => move(-1, true));
    next.addEventListener("click", () => move(1, true));
    toggle.addEventListener("click", () => setPaused(!paused));
    controls2.hidden = false;
    document.addEventListener("visibilitychange", schedule);
    reduced.addEventListener("change", () => setPaused(reduced.matches));
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        if (!entry || entry.isIntersecting === inView) return;
        inView = entry.isIntersecting;
        schedule();
      }).observe(hero);
    }
    void getCatalog().then((entries) => {
      const catalog = catalogMotifs(entries);
      if (!catalog.length) return;
      const fresh = withWelcome(itinerary("", catalog));
      if (generation === 0) {
        order = fresh;
        preload = void 0;
      } else pendingOrder = fresh;
      hero.dataset.catalogSize = String(catalog.length);
    }).catch(() => {
    });
    schedule();
  }

  // src/voice-samples.ts
  function voiceSamples() {
    const panel = document.querySelector(".sr-samples");
    if (!panel) return;
    const language = panel.querySelector("select");
    const buttons = panel.querySelectorAll("[data-speaker]");
    const error = panel.querySelector("[role=alert]");
    let playing;
    function stop() {
      playing?.pause();
      playing = void 0;
      for (const button of buttons) button.setAttribute("aria-pressed", "false");
      error.hidden = true;
    }
    for (const button of buttons) {
      button.addEventListener("click", () => {
        const wasPlaying = button.getAttribute("aria-pressed") === "true";
        stop();
        if (wasPlaying) return;
        const speaker = button.dataset.speaker;
        const clip = new Audio(`https://drlechk.github.io/smartrosary-audio/chatterbox/${language.value}-${speaker}/030.mp3`);
        playing = clip;
        button.setAttribute("aria-pressed", "true");
        function finish(failed) {
          if (clip !== playing) return;
          stop();
          error.hidden = !failed;
        }
        clip.onended = () => finish(false);
        clip.onerror = () => finish(true);
        clip.play().catch(() => finish(true));
      });
    }
    language.addEventListener("change", stop);
    window.addEventListener("pagehide", stop);
    return (locale2, entries) => {
      stop();
      language.replaceChildren(...entries.map((entry) => new Option(entry.textContent, entry.lang)));
      language.value = locale2;
      panel.hidden = false;
    };
  }

  // src/prayer-guides.ts
  var guides = {
    de: {
      code: "ge",
      welcome: "Du betest zum ersten Mal?",
      rosary: "Rosenkranz",
      mercy: "Barmherzigkeitsrosenkranz",
      mercyPath: "de/gebete/barmherzigkeitsrosenkranz.html",
      peace: "Friedensrosenkranz",
      steps: "Beginne mit dem Apostolischen Glaubensbekenntnis. Bete dann siebenmal diese Folge aus drei Gebeten. Beginne jeweils mit einem Vaterunser, bete ein \u201EGegr\xFC\xDFet seist du, Maria\u201C und danach ein \u201EEhre sei dem Vater\u201C. Schlie\xDFe mit der Bitte \u201EK\xF6nigin des Friedens, bitte f\xFCr uns.\u201C",
      context: "Hintergrund zu Medjugorje beim Vatikan"
    },
    en: {
      code: "en",
      welcome: "Praying for the first time?",
      rosary: "Rosary",
      mercy: "Divine Mercy Chaplet",
      mercyPath: "en/prayers/divine-mercy-chaplet.html",
      peace: "Chaplet of Peace",
      steps: "Begin with the Apostles\u2019 Creed. Pray one Our Father, one Hail Mary and one Glory Be, in that order. Pray this set seven times in all. Finish with \u201CQueen of Peace, pray for us.\u201D",
      context: "Vatican background on Medjugorje"
    },
    es: {
      code: "sp",
      welcome: "\xBFEs la primera vez que rezas?",
      rosary: "Rosario",
      mercy: "Coronilla de la Divina Misericordia",
      mercyPath: "es/oraciones/coronilla-de-la-divina-misericordia.html",
      peace: "Coronilla de la paz",
      steps: "Comienza con el Credo de los Ap\xF3stoles. Reza un padrenuestro, un avemar\xEDa y un gloria, en ese orden. Repite esta serie hasta completar siete. Termina diciendo \xABReina de la Paz, ruega por nosotros\xBB.",
      context: "El Vaticano sobre Medjugorje"
    },
    fr: {
      code: "fr",
      welcome: "Vous priez pour la premi\xE8re fois ?",
      rosary: "Rosaire",
      mercy: "Chapelet de la Divine Mis\xE9ricorde",
      mercyPath: "fr/priere/chapelet-de-la-divine-misericorde.html",
      peace: "Chapelet de la paix",
      steps: "Commencez par le Symbole des Ap\xF4tres. R\xE9citez un Notre P\xE8re, un Je vous salue Marie et un Gloire au P\xE8re, dans cet ordre. Priez ainsi sept s\xE9ries au total. Terminez par \xAB Reine de la paix, priez pour nous. \xBB",
      context: "Le Vatican \xE0 propos de Medjugorje"
    },
    pl: {
      code: "pl",
      welcome: "Modlisz si\u0119 po raz pierwszy?",
      rosary: "R\xF3\u017Caniec (od nr 29)",
      mercy: "Koronka do Mi\u0142osierdzia Bo\u017Cego",
      mercyPath: "pl/kosciol/news/2025-09/koronka-do-milosierdzia-bozego-potezna-modlitwa-grzesznikow.html",
      peace: "Koronka pokoju",
      steps: "Zacznij od \u201EWierz\u0119 w Boga\u201D. Nast\u0119pnie odm\xF3w kolejno \u201EOjcze nasz\u201D, \u201EZdrowa\u015B Maryjo\u201D i \u201EChwa\u0142a Ojcu\u201D. Odm\xF3w w sumie siedem takich serii. Na zako\u0144czenie powiedz \u201EKr\xF3lowo Pokoju, m\xF3dl si\u0119 za nami\u201D.",
      context: "Watykan o Medziugoriu"
    },
    pt: {
      code: "po",
      welcome: "\xC9 a primeira vez que rezas?",
      rosary: "Ros\xE1rio",
      mercy: "Ter\xE7o da Divina Miseric\xF3rdia",
      mercyPath: "pt/oracoes/terco-da-divina-misericordia.html",
      peace: "Ter\xE7o da paz",
      steps: "Come\xE7a com o Credo dos Ap\xF3stolos. Reza um Pai-Nosso, uma Av\xE9-Maria e um Gl\xF3ria ao Pai, por esta ordem. Reza sete s\xE9ries no total. Termina com \xABRainha da Paz, rogai por n\xF3s\xBB.",
      context: "O Vaticano sobre Medjugorje"
    }
  };
  function prayerGuides(lang) {
    const panel = document.querySelector(".sr-prayer-guides");
    if (!panel) return;
    const locale2 = lang === "it" || lang === "la" ? "en" : lang;
    const guide = guides[locale2];
    panel.querySelector("h3").textContent = guide.welcome;
    panel.querySelector("summary").textContent = guide.peace;
    panel.querySelector("p").textContent = guide.steps;
    const rosary = locale2 === "pl" ? "https://www.vatican.va/content/john-paul-ii/pl/apost_letters/2002/documents/hf_jp-ii_apl_20021016_rosarium-virginis-mariae.html#:~:text=Zapowied%C5%BA%20tajemnicy" : "https://www.vatican.va/special/rosary/documents/misteri_" + guide.code + ".html";
    const mercy = "https://www.vaticannews.va/" + guide.mercyPath;
    const context = "https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_ddf_doc_20240919_nota-esperienza-medjugorje_" + guide.code + ".html";
    const links = panel.querySelectorAll("a");
    function setLink(index, title, url) {
      const link = links[index];
      link.textContent = title;
      link.href = url;
      link.hreflang = locale2;
    }
    setLink(0, guide.rosary, rosary);
    setLink(1, guide.mercy, mercy);
    setLink(2, guide.context, context);
  }

  // src/case-motion.ts
  function caseMotion(image, closed, opened) {
    const last = 35;
    let frame = image.getAttribute("src") === opened ? last : 0;
    let request = 0;
    let sheet;
    let layer;
    return async (open) => {
      const target = open ? last : 0;
      const id = ++request;
      const finish = () => {
        if (id !== request) return;
        layer?.remove();
        layer = void 0;
        image.style.removeProperty("opacity");
        frame = target;
      };
      const destination = open ? opened : closed;
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)");
      if (!reduced || reduced.matches || !image.decode || frame === target) {
        image.src = destination;
        finish();
        return;
      }
      if (!sheet) {
        sheet = new Image();
        sheet.src = "design/case-motion.webp";
      }
      const poses = sheet;
      const timeout = window.setTimeout(() => {
        if (id !== request) return;
        image.src = destination;
        finish();
        ++request;
      }, 1200);
      try {
        await poses.decode();
        clearTimeout(timeout);
        if (id !== request) return;
        if (poses.naturalWidth !== 4032 || poses.naturalHeight !== 3024) throw Error("Invalid pose sheet");
        const canvas = layer ?? document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) throw Error("Canvas unavailable");
        if (!layer) {
          layer = canvas;
          canvas.width = 672;
          canvas.height = 504;
          canvas.setAttribute("aria-hidden", "true");
          image.after(canvas);
        }
        const start = frame;
        const direction = Math.sign(target - start);
        const time = performance.now();
        const draw2 = (now) => {
          if (id !== request) return;
          const steps = Math.round(Math.max(0, now - time) / 32);
          frame = start + direction * Math.min(steps, Math.abs(target - start));
          ctx.clearRect(0, 0, 672, 504);
          ctx.drawImage(poses, frame % 6 * 672, Math.floor(frame / 6) * 504, 672, 504, 0, 0, 672, 504);
          if (frame === target || reduced.matches) {
            image.decode().then(finish, finish);
          } else {
            requestAnimationFrame(draw2);
          }
        };
        image.style.opacity = "0";
        image.src = destination;
        draw2(time);
      } catch {
        clearTimeout(timeout);
        if (id !== request) return;
        sheet = void 0;
        image.src = destination;
        finish();
      }
    };
  }

  // src/hardware.ts
  var copy4 = {
    de: {
      caseOpen: "\xD6ffnen",
      caseClose: "Schlie\xDFen",
      caseOpenAlt: "Ge\xF6ffnetes Reiseetui mit hochgeklapptem Deckel und wei\xDFer Lasche",
      caseTitle: "Ein Reiseetui f\xFCr deinen Smart Rosary",
      caseInfo: "Drucke das Etui f\xFCr das rechteckige Waveshare 1.8 V2 in einer oder zwei Farben. Die Anleitung zeigt, wie du die drei Teile mit zwei Filamentstiften verbindest. Auch ein 3D-Druckdienst kann die Teile liefern.",
      caseGuide: "Zur Druck- und Montageanleitung",
      caseAlt: "Blaues Reiseetui mit wei\xDFer Lasche und Marienmonogramm",
      handedTitle: "F\xFCr Links- und Rechtsh\xE4nder",
      handedIntro: "Nimm den Smart Rosary in die Hand, die dir lieber ist. Drehst du ihn um 180\xB0, wechseln die beiden Tasten die Seite. Bei aktivierter Automatik dreht sich die Anzeige mit und bleibt f\xFCr dich lesbar.",
      handedFormat: "F\xFCr das rechteckige Waveshare-Modell w\xE4hlst du bei der Installation eine von zwei Firmware-Versionen. Im Hochformat liegen die Tasten links oder rechts, im Querformat oben oder unten.",
      handedAlt: "Links zeigt der Smart Rosary die Muttergottes von F\xE1tima, rechts den Barmherzigen Jesus. Die Tasten liegen jeweils zur Mitte hin.",
      handedLink: "Zur Anleitung f\xFCr die automatische Drehung",
      purchaseTitle: "Erst installieren, dann beten",
      purchaseDemo: "Waveshare liefert das Ger\xE4t mit einer Demo der Ger\xE4tefunktionen aus. Damit kannst du noch keinen Rosenkranz beten.",
      purchaseUsb: "F\xFCr die Erstinstallation brauchst du ein USB-C-Datenkabel und entweder einen Computer mit Chrome oder Edge oder ein Android-Handy mit USB-Host (OTG) und der Companion-App.",
      purchaseShop: "Weiter zu Waveshare",
      purchaseInstaller: "Zum USB-Installer",
      purchaseClose: "Schlie\xDFen",
      requirements: "Was brauche ich daf\xFCr?",
      languagesTitle: "Mehrsprachig",
      languagesText: "Die Ger\xE4temen\xFCs und die gesprochenen Gebete gibt es in acht Sprachen.",
      handsFree: "Mit freien H\xE4nden beten",
      voiceChoice: "Auf Modellen mit Sprachausgabe kannst du f\xFCr jede der acht Sprachen eine weibliche oder eine m\xE4nnliche Stimme installieren. Die Men\xFCsprache w\xE4hlst du unabh\xE4ngig davon.",
      autoplay: "Stell die Lautst\xE4rke ein, starte die automatische Wiedergabe und falte die H\xE4nde. Smart Rosary betet dir vor und geht von Perle zu Perle, ohne dass du eine Taste dr\xFCcken musst.",
      voiceSample: "H\xF6rprobe \xB7 Ave Maria",
      femaleVoice: "Weibliche Stimme",
      maleVoice: "M\xE4nnliche Stimme",
      sampleError: "Die H\xF6rprobe konnte nicht abgespielt werden.",
      trainTitle: "Zwischen zwei Haltestellen",
      trainText: "Im Zug kannst du den Rosenkranz oder den Barmherzigkeitsrosenkranz in Stille beten. Schalte die Stimme aus und folge den Perlen auf dem Display.",
      trainAlt: "Smart Rosary auf einem blauen Notizbuch am Zugfenster. Drau\xDFen ziehen H\xFCgel vorbei. Barmherzigkeitskorone.",
      examTitle: "Ein stilles Gebet im H\xF6rsaal",
      examText: "Du f\xFChrst Aufsicht bei einer Klausur. Schalte Stimme und Signalt\xF6ne aus und halte den Smart Rosary diskret in der Hand. So kannst du f\xFCr die Pr\xFCflinge um Ruhe und einen klaren Kopf beten oder ein eigenes Anliegen vor Gott bringen, ohne jemanden zu st\xF6ren.",
      examAlt: "Die Pr\xFCfungsaufsicht h\xE4lt den Smart Rosary in der Hand. Im Hintergrund schreiben Studierende eine Klausur. Ihre Gesichter sind unscharf.",
      eveningTitle: "Ein Gebet am Abend",
      eveningText: "F\xFCr wen m\xF6chtest du heute beten? W\xE4hle ein Gebetsanliegen und lass den Tag mit einem Ges\xE4tz ausklingen.",
      eveningAlt: "Smart Rosary neben einem aufgeschlagenen Gebetbuch, einem Holzkreuz und einer Tasse Tee. Schmerzhafte Geheimnisse.",
      handTitle: "Eine Hand gen\xFCgt",
      handText: "Auch mit der Einkaufst\xFCte am Handgelenk kannst du weiterbeten. Ein kurzer Druck auf die Seitentaste z\xE4hlt eine Perle weiter, ohne dass du aufs Display schauen musst.",
      handAlt: "Die rechte Hand h\xE4lt den Smart Rosary mit den Tasten links. Am Handgelenk h\xE4ngt eine Einkaufst\xFCte. Auf dem Display sind die Muttergottes von F\xE1tima und das erste lichtreiche Geheimnis zu sehen.",
      mount: "Die abgebildete L\xFCftungshalterung ist noch nicht erh\xE4ltlich. Eine Vorlage f\xFCr den 3D-Druck zu Hause k\xF6nnte demn\xE4chst folgen.",
      pageTitle: "Smart Rosary \u2013 Elektronischer Rosenkranz mit Sprachausgabe",
      description: "Smart Rosary ist ein elektrischer Rosenkranz mit Display und Sprachausgabe. Bete ohne Smartphone und behalte die Geheimnisse und deine Gebetsanliegen im Blick.",
      road: "Ein Gebet f\xFCr unterwegs",
      spoken: "Das Waveshare 1.8 V2 kann dir den Rosenkranz vorbeten. W\xE4hle im geparkten Auto die Lautst\xE4rke und lass beim Wechselgebet Zeit f\xFCr deine Antwort.",
      peace: "Auch die Friedenskrone aus Me\u0111ugorje kannst du mit Smart Rosary beten. Sobald du sie ausw\xE4hlst, ordnen sich die Perlen auf dem Display in sieben Dreiergruppen an. Du kannst direkt mit dem Gebet beginnen.",
      voice: "Sprachausgabe einrichten",
      example: "Waveshare mit Rosenkranz auf einer L\xFCftungshalterung im geparkten Auto, Beispielansicht. Friedenskrone aus Me\u0111ugorje.",
      safety: "Beachte die Verkehrsregeln vor Ort und die aktuelle Verkehrslage. Du bist f\xFCr die sichere Befestigung und Nutzung verantwortlich. Bediene das Ger\xE4t nur, wenn du sicher geparkt hast. Sch\xFCtze dich und alle anderen. Sicht, Geh\xF6r und Aufmerksamkeit m\xFCssen frei bleiben.",
      motto: "Ein Ave Maria mehr.",
      mission: "Wenn du mit Smart Rosary auch nur ein einziges Gebet mehr sprichst, haben wir unser Ziel erreicht.",
      title: "Du besorgst die Hardware. Wir liefern die Software.",
      project: "Smart Rosary ist kostenlos und in wenigen Schritten installiert. Das Projekt ist nicht kommerziell. Wir verkaufen keine Hardware.",
      independence: "Wir verkaufen dieses Ger\xE4t nicht und sind mit Waveshare in keiner Weise verbunden. Wir nutzen es f\xFCr Smart Rosary, weil es frei programmierbar ist. Waveshare sitzt in Shenzhen (China). Bei Direktbestellung im Waveshare-Shop kann der Versand aus China erfolgen.",
      assembly: "Akku einbauen \xB7 Waveshare-Video",
      battery: "W\xE4hle im Waveshare-Shop das Ger\xE4t mit Geh\xE4use und die Akkuoption \u201EIncluded\u201C.",
      ready: "Pr\xFCfe auf der R\xFCckseite, ob du Version V2 hast. W\xE4hle im Web-Installer am Computer oder in der Companion-App auf Android das 1,8-Zoll-Modell im Hoch- oder Querformat. Verbinde es per USB, wenn du dazu aufgefordert wirst.",
      custom: "Die runden Smart Rosaries wurden ausschlie\xDFlich f\xFCr Tests in kleiner St\xFCckzahl gebaut und sind nicht \xF6ffentlich erh\xE4ltlich. F\xFCr den Einstieg empfehlen wir das Hochformat.",
      display: "Rosenkranz mit leuchtenden Perlen um das Bild der Muttergottes von F\xE1tima",
      credit: "Smart Rosary auf dem Waveshare ESP32-S3-Touch-AMOLED-1.8 \xB7 V2",
      details: "Ger\xE4t bei Waveshare ansehen",
      flash: "Firmware installieren",
      join: "Smart Rosary mitgestalten",
      contribute: "Eine Idee, eine bessere \xDCbersetzung oder ein Fehler, den du entdeckt hast? Auf GitHub ist jeder Beitrag willkommen. Den Quellcode der Firmware ver\xF6ffentlichen wir dort demn\xE4chst.",
      github: "Auf GitHub mitmachen"
    },
    en: {
      caseOpen: "Open",
      caseClose: "Close",
      caseOpenAlt: "Open travel case with raised lid and white latch",
      caseTitle: "A travel case for your Smart Rosary",
      caseInfo: "Print the case for the rectangular Waveshare 1.8 V2 in one or two colours. Learn how to join the three pieces with two filament pins. You can also order the parts from a 3D printing service.",
      caseGuide: "Get the print files and assembly guide",
      caseAlt: "Blue travel case with a white latch and Marian monogram",
      handedTitle: "For left and right hands",
      handedIntro: "Hold Smart Rosary in whichever hand feels natural. Turn it 180\xB0 to bring both buttons to the other side. With automatic rotation on, the display stays upright.",
      handedFormat: "The rectangular Waveshare model has two firmware versions. Choose portrait at installation to keep the buttons on the left or right, or landscape to have them at the top or bottom.",
      handedAlt: "The left hand holds Smart Rosary showing Our Lady of F\xE1tima, the right hand one showing the Divine Mercy image of Jesus. Both sets of buttons face inward.",
      handedLink: "See how automatic rotation works",
      purchaseTitle: "Install Smart Rosary before you pray",
      purchaseDemo: "Waveshare ships the device with a demo of its hardware features. You can\u2019t use it as a rosary yet.",
      purchaseUsb: "For initial setup, use a USB-C data cable and either a computer with Chrome or Edge, or an Android phone with USB host (OTG) and the Companion app.",
      purchaseShop: "Continue to Waveshare",
      purchaseInstaller: "Open USB installer",
      purchaseClose: "Close",
      requirements: "What do I need?",
      languagesTitle: "Multilingual",
      languagesText: "Device menus and spoken prayers are available in eight languages.",
      handsFree: "Pray hands-free",
      voiceChoice: "On models with audio, you can install a female or male voice in any of the eight languages. Choose the menu language separately.",
      autoplay: "Set the volume, start autoplay and fold your hands. Smart Rosary leads the prayer and moves from bead to bead without a button press.",
      voiceSample: "Voice sample \xB7 Hail Mary",
      femaleVoice: "Female voice",
      maleVoice: "Male voice",
      sampleError: "The sample could not be played.",
      trainTitle: "Between stops",
      trainText: "On the train, turn off the voice and pray the Rosary or the Divine Mercy Chaplet in silence. Follow the beads on the screen.",
      trainAlt: "Smart Rosary on a blue notebook by a train window overlooking rolling hills. Divine Mercy Chaplet.",
      examTitle: "A quiet prayer in the lecture hall",
      examText: "While supervising an exam, turn off speech and sound cues and cradle Smart Rosary discreetly in your hand. Pray for the students to feel calm and think clearly, or for an intention of your own, without disturbing anyone.",
      examAlt: "An invigilator holds Smart Rosary. In the background, students write their exam, their faces out of focus.",
      eveningTitle: "An evening prayer",
      eveningText: "Who would you like to pray for today? Choose an intention and end the day with a decade of the Rosary.",
      eveningAlt: "Smart Rosary beside an open prayer book, a wooden cross and a cup of tea. Sorrowful Mysteries.",
      handTitle: "One hand is enough",
      handText: "Even with a shopping bag on your wrist, you can keep praying. Press the side button briefly to advance one bead without looking at the screen.",
      handAlt: "A right hand holds Smart Rosary with the buttons on the left and a shopping bag hanging from the wrist. The screen shows Our Lady of F\xE1tima and the first Luminous Mystery.",
      mount: "The vent mount shown is not yet available. A file for 3D printing at home may follow soon.",
      pageTitle: "Smart Rosary \u2013 Electronic Rosary with Guided Audio Prayers",
      description: "Smart Rosary is an electronic rosary with a display and optional voice guidance. Pray without a phone, follow the mysteries and save your prayer intentions.",
      road: "A prayer for the journey",
      spoken: "The Waveshare 1.8 V2 can lead you through the Rosary aloud. Set the volume while parked and use response mode to leave time for your part.",
      peace: "You can also pray the Chaplet of Peace from Me\u0111ugorje. As soon as you select it, the beads on the screen form seven groups of three. You can start praying right away.",
      voice: "Set up spoken prayer",
      example: "Illustration of the Waveshare on an air vent mount in a parked car. Chaplet of Peace from Me\u0111ugorje.",
      safety: "Follow local traffic laws and adapt to road conditions. You are responsible for safe mounting and use. Only operate the device when safely parked. Protect yourself and others by keeping your view, hearing and attention clear.",
      motto: "One more Hail Mary.",
      mission: "If Smart Rosary helps you say even one more prayer, we\u2019ve reached our goal.",
      title: "You bring the hardware. We provide the software.",
      project: "Smart Rosary is free and takes just a few steps to install. This is a non-commercial project. We do not sell hardware.",
      independence: "We do not sell this device and have no affiliation with Waveshare. We use it for Smart Rosary because you can program it yourself. Waveshare is based in Shenzhen, China. Orders placed directly with Waveshare may ship from China.",
      assembly: "Install the battery \xB7 Waveshare video",
      battery: "Choose the device with a case and select \u201CIncluded\u201D for the battery at Waveshare.",
      ready: "Check the label on the back for V2. Choose 1.8-inch portrait or landscape in the web installer on a computer or in Companion on Android. Connect via USB when prompted.",
      custom: "The round Smart Rosaries were made in small numbers for testing only and are not publicly available. We recommend portrait mode to get started.",
      display: "Rosary with glowing beads framing Our Lady of F\xE1tima",
      credit: "Smart Rosary on Waveshare ESP32-S3-Touch-AMOLED-1.8 \xB7 V2",
      details: "View device at Waveshare",
      flash: "Install firmware",
      join: "Help improve Smart Rosary",
      contribute: "Ideas, translations and bug reports are welcome on GitHub. We will publish the firmware source code there soon.",
      github: "Contribute on GitHub"
    },
    pl: {
      caseOpen: "Otw\xF3rz",
      caseClose: "Zamknij",
      caseOpenAlt: "Otwarte etui z uniesion\u0105 pokryw\u0105 i bia\u0142ym zatrzaskiem",
      caseTitle: "Etui podr\xF3\u017Cne na Smart Rosary",
      caseInfo: "Wydrukuj etui do prostok\u0105tnego Waveshare 1.8 V2 w jednym lub dw\xF3ch kolorach. Zobacz, jak po\u0142\u0105czy\u0107 trzy cz\u0119\u015Bci dwiema osiami z filamentu. Mo\u017Cesz te\u017C zam\xF3wi\u0107 cz\u0119\u015Bci w drukarni 3D.",
      caseGuide: "Pliki do druku i instrukcja monta\u017Cu",
      caseAlt: "Niebieskie etui z bia\u0142ym zatrzaskiem i monogramem maryjnym",
      handedTitle: "Dla lewo- i prawor\u0119cznych",
      handedIntro: "Trzymaj Smart Rosary w tej d\u0142oni, w kt\xF3rej jest Ci wygodniej. Obr\xF3\u0107 go o 180\xB0, a oba przyciski znajd\u0105 si\u0119 po drugiej stronie. Przy w\u0142\u0105czonym automatycznym obrocie obraz pozostanie czytelny.",
      handedFormat: "Dla prostok\u0105tnego modelu Waveshare podczas instalacji wybierasz jedn\u0105 z dw\xF3ch wersji oprogramowania. W pionie przyciski mog\u0105 by\u0107 po lewej lub prawej stronie, a w poziomie u g\xF3ry lub na dole.",
      handedAlt: "Na ekranie w lewej d\u0142oni wida\u0107 Matk\u0119 Bo\u017C\u0105 Fatimsk\u0105, a w prawej Jezusa Mi\u0142osiernego. Przyciski obu r\xF3\u017Ca\u0144c\xF3w s\u0105 skierowane do \u015Brodka.",
      handedLink: "Zobacz, jak dzia\u0142a automatyczny obr\xF3t",
      purchaseTitle: "Najpierw zainstaluj Smart Rosary",
      purchaseDemo: "Urz\u0105dzenie z Waveshare ma fabrycznie wgrany program demonstracyjny. Pokazuje on tylko funkcje sprz\u0119tu i nie pozwala jeszcze odmawia\u0107 r\xF3\u017Ca\u0144ca.",
      purchaseUsb: "Do pierwszej instalacji potrzebujesz kabla USB-C do transmisji danych i komputera z Chrome lub Edge albo telefonu z Androidem, obs\u0142ug\u0105 USB OTG i aplikacj\u0105 Companion.",
      purchaseShop: "Przejd\u017A do Waveshare",
      purchaseInstaller: "Otw\xF3rz instalator USB",
      purchaseClose: "Zamknij",
      requirements: "Czego potrzebuj\u0119?",
      languagesTitle: "Wiele j\u0119zyk\xF3w",
      languagesText: "Menu urz\u0105dzenia i nagrania modlitw s\u0105 dost\u0119pne w o\u015Bmiu j\u0119zykach.",
      handsFree: "M\xF3dl si\u0119 z wolnymi r\u0119kami",
      voiceChoice: "W modelach z d\u017Awi\u0119kiem mo\u017Cesz zainstalowa\u0107 g\u0142os \u017Ce\u0144ski lub m\u0119ski w ka\u017Cdym z o\u015Bmiu j\u0119zyk\xF3w. J\u0119zyk menu wybierasz niezale\u017Cnie.",
      autoplay: "Ustaw g\u0142o\u015Bno\u015B\u0107, w\u0142\u0105cz automatyczne odtwarzanie i z\u0142\xF3\u017C d\u0142onie do modlitwy. Smart Rosary prowadzi modlitw\u0119 i przechodzi od paciorka do paciorka bez naciskania przycisku.",
      voiceSample: "Pr\xF3bka g\u0142osu \xB7 Zdrowa\u015B Maryjo",
      femaleVoice: "G\u0142os \u017Ce\u0144ski",
      maleVoice: "G\u0142os m\u0119ski",
      sampleError: "Nie uda\u0142o si\u0119 odtworzy\u0107 pr\xF3bki.",
      trainTitle: "Mi\u0119dzy stacjami",
      trainText: "W poci\u0105gu mo\u017Cesz w ciszy odm\xF3wi\u0107 r\xF3\u017Caniec lub Koronk\u0119 do Mi\u0142osierdzia Bo\u017Cego. Wy\u0142\u0105cz g\u0142os i \u015Bled\u017A kolejne paciorki na ekranie.",
      trainAlt: "Smart Rosary na niebieskim notesie przy oknie poci\u0105gu. Za oknem wida\u0107 wzg\xF3rza. Koronka do Mi\u0142osierdzia Bo\u017Cego.",
      examTitle: "Cicha modlitwa w auli",
      examText: "Czuwasz nad przebiegiem egzaminu? Wy\u0142\u0105cz g\u0142os i sygna\u0142y d\u017Awi\u0119kowe. Trzymaj\u0105c dyskretnie Smart Rosary w d\u0142oni, mo\u017Cesz modli\u0107 si\u0119 o spok\xF3j i jasno\u015B\u0107 umys\u0142u dla zdaj\u0105cych albo we w\u0142asnej intencji, nikomu nie przeszkadzaj\u0105c.",
      examAlt: "W d\u0142oni osoby pilnuj\u0105cej egzaminu wida\u0107 Smart Rosary. W tle studenci pisz\u0105 egzamin. Ich twarze s\u0105 nieostre.",
      eveningTitle: "Wieczorna modlitwa",
      eveningText: "Za kogo chcesz si\u0119 dzi\u015B pomodli\u0107? Wybierz intencj\u0119 i zako\u0144cz dzie\u0144 dziesi\u0105tk\u0105 r\xF3\u017Ca\u0144ca.",
      eveningAlt: "Smart Rosary obok otwartego modlitewnika, drewnianego krzy\u017Cyka i fili\u017Canki herbaty. Tajemnice bolesne.",
      handTitle: "Wystarczy jedna r\u0119ka",
      handText: "Mo\u017Cesz modli\u0107 si\u0119 dalej, nawet z torb\u0105 zakup\xF3w na nadgarstku. Wystarczy kr\xF3tko nacisn\u0105\u0107 boczny przycisk, aby przej\u015B\u0107 do nast\u0119pnego paciorka bez patrzenia na ekran.",
      handAlt: "Prawa d\u0142o\u0144 trzyma Smart Rosary z przyciskami po lewej stronie. Na nadgarstku wisi torba z zakupami. Na ekranie wida\u0107 Matk\u0119 Bo\u017C\u0105 Fatimsk\u0105 i pierwsz\u0105 tajemnic\u0119 \u015Bwiat\u0142a.",
      mount: "Pokazany uchwyt do kratki nawiewu nie jest jeszcze dost\u0119pny. Wkr\xF3tce mo\u017Ce pojawi\u0107 si\u0119 plik do samodzielnego wydruku 3D.",
      pageTitle: "Smart Rosary \u2013 R\xF3\u017Caniec elektroniczny z modlitw\u0105 g\u0142osow\u0105",
      description: "Smart Rosary to r\xF3\u017Caniec elektroniczny z ekranem i lektorem. M\xF3dl si\u0119 bez telefonu, rozwa\u017Caj tajemnice r\xF3\u017Ca\u0144cowe i zapisuj swoje intencje.",
      road: "Modlitwa w drodze",
      spoken: "Waveshare 1.8 V2 mo\u017Ce prowadzi\u0107 r\xF3\u017Caniec na g\u0142os. W zaparkowanym samochodzie ustaw g\u0142o\u015Bno\u015B\u0107 i w\u0142\u0105cz tryb naprzemienny, aby mie\u0107 czas na odpowied\u017A.",
      peace: "W\u015Br\xF3d modlitw jest te\u017C Koronka pokoju z Medziugoria. Gdy j\u0105 wybierzesz, paciorki na ekranie u\u0142o\u017C\u0105 si\u0119 w siedem grup po trzy. Mo\u017Cesz od razu zacz\u0105\u0107 si\u0119 modli\u0107.",
      voice: "Skonfiguruj g\u0142os",
      example: "Wizualizacja urz\u0105dzenia Waveshare w uchwycie na kratce wentylacyjnej zaparkowanego auta. Koronka pokoju z Medziugoria.",
      safety: "Przestrzegaj miejscowych przepis\xF3w i uwzgl\u0119dniaj warunki na drodze. Odpowiadasz za bezpieczne mocowanie i korzystanie z urz\u0105dzenia. Obs\u0142uguj je tylko po bezpiecznym zaparkowaniu. Dla bezpiecze\u0144stwa swojego i innych zadbaj o widoczno\u015B\u0107, s\u0142yszalno\u015B\u0107 i pe\u0142n\u0105 uwag\u0119 na drodze.",
      motto: "Jedno \u201EZdrowa\u015B Maryjo\u201D wi\u0119cej.",
      mission: "Je\u015Bli dzi\u0119ki Smart Rosary pomodlisz si\u0119 cho\u0107 raz wi\u0119cej, osi\u0105gn\u0119li\u015Bmy nasz cel.",
      title: "Ty wybierasz sprz\u0119t. My dostarczamy oprogramowanie.",
      project: "Smart Rosary jest bezp\u0142atny, a instalacja zajmuje tylko kilka krok\xF3w. Projekt jest niekomercyjny. Nie sprzedajemy sprz\u0119tu.",
      independence: "Nie sprzedajemy tego urz\u0105dzenia i nie jeste\u015Bmy w \u017Caden spos\xF3b powi\u0105zani z firm\u0105 Waveshare. U\u017Cywamy go w projekcie Smart Rosary, poniewa\u017C mo\u017Cna je swobodnie programowa\u0107. Waveshare ma siedzib\u0119 w Shenzhen w Chinach. Zam\xF3wienia ze sklepu producenta mog\u0105 by\u0107 wysy\u0142ane z Chin.",
      assembly: "Monta\u017C akumulatora \xB7 Film Waveshare",
      battery: "W sklepie Waveshare wybierz urz\u0105dzenie z obudow\u0105 i opcj\u0119 \u201EIncluded\u201D przy akumulatorze.",
      ready: "Sprawd\u017A oznaczenie V2 z ty\u0142u urz\u0105dzenia. W instalatorze na komputerze lub w aplikacji Companion na Androidzie wybierz model 1,8 cala w pionie lub w poziomie. Pod\u0142\u0105cz przez USB po wy\u015Bwietleniu pro\u015Bby.",
      custom: "Okr\u0105g\u0142e r\xF3\u017Ca\u0144ce Smart Rosary powsta\u0142y w niewielkiej liczbie wy\u0142\u0105cznie do test\xF3w i nie s\u0105 dost\u0119pne w sprzeda\u017Cy. Na pocz\u0105tek polecamy uk\u0142ad pionowy.",
      display: "R\xF3\u017Caniec ze \u015Bwiec\u0105cymi paciorkami wok\xF3\u0142 wizerunku Matki Bo\u017Cej Fatimskiej",
      credit: "Smart Rosary na urz\u0105dzeniu Waveshare ESP32-S3-Touch-AMOLED-1.8 \xB7 V2",
      details: "Zobacz urz\u0105dzenie w Waveshare",
      flash: "Zainstaluj oprogramowanie",
      join: "Rozwijaj z nami Smart Rosary",
      contribute: "Masz pomys\u0142, lepsze t\u0142umaczenie lub chcesz zg\u0142osi\u0107 b\u0142\u0105d? Zapraszamy do wsp\xF3\u0142pracy na GitHubie. Wkr\xF3tce opublikujemy tam kod \u017Ar\xF3d\u0142owy oprogramowania urz\u0105dzenia.",
      github: "Do\u0142\u0105cz na GitHubie"
    },
    fr: {
      caseOpen: "Ouvrir",
      caseClose: "Fermer",
      caseOpenAlt: "\xC9tui ouvert avec couvercle relev\xE9 et loquet blanc",
      caseTitle: "Un \xE9tui de voyage pour votre Smart Rosary",
      caseInfo: "Imprimez l\u2019\xE9tui du Waveshare 1.8 V2 rectangulaire en une ou deux couleurs. D\xE9couvrez comment assembler les trois pi\xE8ces avec deux axes en filament. Vous pouvez aussi commander les pi\xE8ces aupr\xE8s d\u2019un service d\u2019impression 3D.",
      caseGuide: "Fichiers et guide de montage",
      caseAlt: "\xC9tui bleu avec loquet blanc et monogramme de Marie",
      handedTitle: "Pour gauchers et droitiers",
      handedIntro: "Tenez Smart Rosary dans la main de votre choix. Faites-le pivoter de 180\xB0 pour placer les deux boutons de l\u2019autre c\xF4t\xE9. Si la rotation automatique est activ\xE9e, l\u2019\xE9cran reste \xE0 l\u2019endroit.",
      handedFormat: "Pour le mod\xE8le rectangulaire Waveshare, choisissez l\u2019une des deux versions du micrologiciel \xE0 l\u2019installation. En mode portrait, les boutons se trouvent \xE0 gauche ou \xE0 droite. En mode paysage, ils sont en haut ou en bas.",
      handedAlt: "\xC0 gauche, l\u2019\xE9cran montre Notre-Dame de F\xE1tima. \xC0 droite, il montre J\xE9sus mis\xE9ricordieux. Les boutons des deux appareils se font face.",
      handedLink: "D\xE9couvrir la rotation automatique",
      purchaseTitle: "Installez Smart Rosary avant de prier",
      purchaseDemo: "Waveshare livre l\u2019appareil avec une d\xE9monstration de ses fonctions. Elle ne permet pas de prier le chapelet.",
      purchaseUsb: "Pour la premi\xE8re installation, utilisez un c\xE2ble de donn\xE9es USB-C et un ordinateur avec Chrome ou Edge, ou un t\xE9l\xE9phone Android avec USB OTG et l\u2019application Companion.",
      purchaseShop: "Continuer vers Waveshare",
      purchaseInstaller: "Ouvrir l\u2019installateur USB",
      purchaseClose: "Fermer",
      requirements: "De quoi ai-je besoin\u202F?",
      languagesTitle: "Multilingue",
      languagesText: "Les menus de l\u2019appareil et les pri\xE8res audio sont disponibles en huit langues.",
      handsFree: "Prier les mains libres",
      voiceChoice: "Sur les mod\xE8les avec son, vous pouvez installer une voix f\xE9minine ou masculine dans chacune des huit langues. La langue des menus se r\xE8gle s\xE9par\xE9ment.",
      autoplay: "R\xE9glez le volume, lancez la lecture automatique et joignez les mains. Smart Rosary guide la pri\xE8re et passe d\u2019un grain \xE0 l\u2019autre sans que vous ayez \xE0 appuyer sur un bouton.",
      voiceSample: "Extrait \xB7 Je vous salue Marie",
      femaleVoice: "Voix f\xE9minine",
      maleVoice: "Voix masculine",
      sampleError: "Impossible de lire cet extrait.",
      trainTitle: "Entre deux gares",
      trainText: "Dans le train, coupez le son et priez en silence le rosaire ou le chapelet de la Mis\xE9ricorde divine. Suivez les grains \xE0 l\u2019\xE9cran.",
      trainAlt: "Le Smart Rosary repose sur un carnet bleu pr\xE8s de la fen\xEAtre du train. Des collines d\xE9filent au loin. Chapelet de la Mis\xE9ricorde divine.",
      examTitle: "Une pri\xE8re discr\xE8te en amphi",
      examText: "Vous surveillez un examen. Coupez la voix et les signaux sonores et gardez le Smart Rosary au creux de la main. Sans d\xE9ranger personne, priez pour que les \xE9tudiants trouvent le calme et la lucidit\xE9, ou confiez une intention personnelle.",
      examAlt: "La personne qui surveille l\u2019examen tient le Smart Rosary dans sa main. Au second plan, les \xE9tudiants \xE9crivent, les visages flous.",
      eveningTitle: "La pri\xE8re du soir",
      eveningText: "Pour qui aimeriez-vous prier ce soir ? Choisissez une intention et terminez la journ\xE9e par une dizaine de chapelet.",
      eveningAlt: "Le Smart Rosary \xE0 c\xF4t\xE9 d\u2019un livre de pri\xE8res ouvert, d\u2019une croix en bois et d\u2019une tasse de th\xE9. Myst\xE8res douloureux.",
      handTitle: "Une seule main suffit",
      handText: "M\xEAme avec un sac de courses au poignet, vous pouvez continuer \xE0 prier. Une br\xE8ve pression sur le bouton lat\xE9ral suffit pour passer au grain suivant sans regarder l\u2019\xE9cran.",
      handAlt: "La main droite tient le Smart Rosary, les boutons \xE0 gauche et un sac de courses au poignet. L\u2019\xE9cran montre Notre-Dame de F\xE1tima et le premier myst\xE8re lumineux.",
      mount: "Le support de grille d\u2019a\xE9ration illustr\xE9 n\u2019est pas encore disponible. Un fichier \xE0 imprimer en 3D chez soi pourrait bient\xF4t \xEAtre propos\xE9.",
      pageTitle: "Smart Rosary \u2013 Chapelet \xE9lectronique avec pri\xE8res audio",
      description: "Smart Rosary est un chapelet \xE9lectronique avec \xE9cran et guide vocal. Priez sans t\xE9l\xE9phone, m\xE9ditez les myst\xE8res et retrouvez vos intentions de pri\xE8re.",
      road: "Une pri\xE8re en chemin",
      spoken: "Le Waveshare 1.8 V2 peut r\xE9citer le chapelet \xE0 voix haute. Une fois gar\xE9, r\xE9glez le volume et choisissez la pri\xE8re altern\xE9e pour avoir le temps de r\xE9pondre.",
      peace: "Vous pouvez aussi prier le chapelet de la paix de Me\u0111ugorje. D\xE8s que vous le choisissez, les grains se r\xE9partissent \xE0 l\u2019\xE9cran en sept groupes de trois. Vous pouvez aussit\xF4t commencer \xE0 prier.",
      voice: "Configurer la voix",
      example: "Illustration du Waveshare sur une grille d\u2019a\xE9ration dans une voiture en stationnement. Chapelet de la paix de Me\u0111ugorje.",
      safety: "Respectez le code de la route local et les conditions de circulation. Vous \xEAtes responsable de la fixation et de l\u2019utilisation de l\u2019appareil. Manipulez-le uniquement apr\xE8s avoir stationn\xE9 en s\xE9curit\xE9. Pour votre s\xE9curit\xE9 et celle de tous, pr\xE9servez votre visibilit\xE9, votre \xE9coute et votre attention.",
      motto: "Un \xAB Je vous salue, Marie \xBB de plus.",
      mission: "Si Smart Rosary vous aide \xE0 dire ne serait-ce qu\u2019une pri\xE8re de plus, nous avons atteint notre but.",
      title: "Vous choisissez le mat\xE9riel. Nous fournissons le logiciel.",
      project: "Smart Rosary est gratuit et s\u2019installe en quelques \xE9tapes. Ce projet est non commercial. Nous ne vendons pas de mat\xE9riel.",
      independence: "Nous ne vendons pas cet appareil et n\u2019avons aucun lien avec Waveshare. Nous l\u2019utilisons pour Smart Rosary parce que vous pouvez le programmer librement. Waveshare a son si\xE8ge \xE0 Shenzhen, en Chine. Les commandes pass\xE9es directement chez Waveshare peuvent \xEAtre exp\xE9di\xE9es depuis la Chine.",
      assembly: "Installer la batterie \xB7 Vid\xE9o Waveshare",
      battery: "Chez Waveshare, choisissez l\u2019appareil avec bo\xEEtier et s\xE9lectionnez \xAB Included \xBB pour la batterie.",
      ready: "V\xE9rifiez la mention V2 au dos. Choisissez le mod\xE8le 1,8 pouce en mode portrait ou paysage dans l\u2019installateur web sur ordinateur ou dans Companion sur Android. Branchez le c\xE2ble USB \xE0 la demande.",
      custom: "Les mod\xE8les ronds ont \xE9t\xE9 fabriqu\xE9s en petit nombre pour les essais et ne sont pas propos\xE9s au public. Pour d\xE9buter, nous recommandons le mode portrait.",
      display: "Chapelet aux grains lumineux autour de Notre-Dame de F\xE1tima",
      credit: "Smart Rosary sur Waveshare ESP32-S3-Touch-AMOLED-1.8 \xB7 V2",
      details: "Voir l\u2019appareil chez Waveshare",
      flash: "Installer le micrologiciel",
      join: "Participez \xE0 Smart Rosary",
      contribute: "Vos id\xE9es, traductions et signalements de bugs sont les bienvenus sur GitHub. Nous y publierons prochainement le code source du micrologiciel.",
      github: "Contribuer sur GitHub"
    },
    es: {
      caseOpen: "Abrir",
      caseClose: "Cerrar",
      caseOpenAlt: "Estuche abierto con la tapa levantada y el cierre blanco",
      caseTitle: "Un estuche de viaje para tu Smart Rosary",
      caseInfo: "Imprime el estuche para el Waveshare 1.8 V2 rectangular en uno o dos colores. Aprende a unir las tres piezas con dos pasadores de filamento. Tambi\xE9n puedes encargarlas a un servicio de impresi\xF3n 3D.",
      caseGuide: "Archivos e instrucciones de montaje",
      caseAlt: "Estuche azul con cierre blanco y monograma de Mar\xEDa",
      handedTitle: "Para zurdos y diestros",
      handedIntro: "Sujeta Smart Rosary con la mano que prefieras. G\xEDralo 180\xB0 para que los dos botones queden al otro lado. Si activas el giro autom\xE1tico, la pantalla se mantiene en la posici\xF3n de lectura.",
      handedFormat: "Al instalar el firmware del modelo rectangular de Waveshare, elige una de las dos versiones. En vertical, los botones quedan a la izquierda o a la derecha. En horizontal, arriba o abajo.",
      handedAlt: "A la izquierda se ve a Nuestra Se\xF1ora de F\xE1tima y a la derecha a Jes\xFAs Misericordioso. Los botones de ambos dispositivos quedan hacia el centro.",
      handedLink: "Ver c\xF3mo funciona el giro autom\xE1tico",
      purchaseTitle: "Instala Smart Rosary antes de rezar",
      purchaseDemo: "Waveshare entrega el dispositivo con una demostraci\xF3n de sus funciones. Todav\xEDa no permite rezar el rosario.",
      purchaseUsb: "Para la primera instalaci\xF3n necesitas un cable USB-C de datos y un ordenador con Chrome o Edge o un m\xF3vil Android con USB OTG y la aplicaci\xF3n Companion.",
      purchaseShop: "Ir a Waveshare",
      purchaseInstaller: "Abrir el instalador USB",
      purchaseClose: "Cerrar",
      requirements: "\xBFQu\xE9 necesito?",
      languagesTitle: "Multiling\xFCe",
      languagesText: "Los men\xFAs del dispositivo y las oraciones en audio est\xE1n disponibles en ocho idiomas.",
      handsFree: "Reza con las manos libres",
      voiceChoice: "En los modelos con audio puedes instalar una voz femenina o masculina en cualquiera de los ocho idiomas. El idioma del men\xFA se elige por separado.",
      autoplay: "Ajusta el volumen, activa la reproducci\xF3n autom\xE1tica y junta las manos para rezar. Smart Rosary gu\xEDa la oraci\xF3n y pasa de una cuenta a otra sin que tengas que pulsar ning\xFAn bot\xF3n.",
      voiceSample: "Muestra de voz \xB7 Ave Mar\xEDa",
      femaleVoice: "Voz femenina",
      maleVoice: "Voz masculina",
      sampleError: "No se ha podido reproducir la muestra.",
      trainTitle: "Entre dos estaciones",
      trainText: "En el tren, desactiva la voz y reza en silencio el rosario o la Coronilla de la Divina Misericordia. Sigue las cuentas en la pantalla.",
      trainAlt: "Smart Rosary sobre un cuaderno azul junto a la ventana del tren, con colinas al fondo. Coronilla de la Divina Misericordia.",
      examTitle: "Una oraci\xF3n en silencio en el aula",
      examText: "Mientras vigilas un examen, desactiva la voz y los avisos sonoros. Con el Smart Rosary discretamente en la mano, puedes pedir calma y claridad para los estudiantes o rezar por una intenci\xF3n propia sin molestar a nadie.",
      examAlt: "La persona que vigila el examen sostiene el Smart Rosary. Al fondo, los estudiantes escriben con los rostros desenfocados.",
      eveningTitle: "Una oraci\xF3n al anochecer",
      eveningText: "\xBFPor qui\xE9n te gustar\xEDa rezar hoy? Elige una intenci\xF3n y termina el d\xEDa con una decena del rosario.",
      eveningAlt: "Smart Rosary junto a un libro de oraciones abierto, una cruz de madera y una taza de t\xE9. Misterios dolorosos.",
      handTitle: "Basta una mano",
      handText: "Puedes seguir rezando incluso con la bolsa de la compra colgada de la mu\xF1eca. Pulsa brevemente el bot\xF3n lateral para pasar a la siguiente cuenta sin mirar la pantalla.",
      handAlt: "La mano derecha sujeta el Smart Rosary con los botones a la izquierda y una bolsa de la compra en la mu\xF1eca. La pantalla muestra a Nuestra Se\xF1ora de F\xE1tima y el primer misterio luminoso.",
      mount: "El soporte para la rejilla de ventilaci\xF3n a\xFAn no est\xE1 disponible. Es posible que pronto se publique un archivo para imprimirlo en 3D en casa.",
      pageTitle: "Smart Rosary \u2013 Rosario electr\xF3nico con oraciones en audio",
      description: "Smart Rosary es un rosario electr\xF3nico con pantalla y gu\xEDa de voz. Reza sin m\xF3vil, medita los misterios y guarda tus intenciones de oraci\xF3n.",
      road: "Una oraci\xF3n en el camino",
      spoken: "El Waveshare 1.8 V2 puede guiarte en el rezo del rosario en voz alta. Con el coche aparcado, ajusta el volumen y elige el modo alternado para tener tiempo de responder.",
      peace: "Tambi\xE9n puedes rezar la Coronilla de la paz de Me\u0111ugorje. Al elegirla, las cuentas se organizan en la pantalla en siete grupos de tres. Puedes empezar a rezar enseguida.",
      voice: "Configurar la voz",
      example: "Ilustraci\xF3n del Waveshare en la rejilla de ventilaci\xF3n de un coche aparcado. Coronilla de la paz de Me\u0111ugorje.",
      safety: "Respeta las normas de tr\xE1fico locales y las condiciones de la v\xEDa. Eres responsable de la fijaci\xF3n y del uso seguro del dispositivo. Man\xE9jalo solo cuando est\xE9s aparcado en un lugar seguro. Por tu seguridad y la de los dem\xE1s, evita que limite tu visi\xF3n, audici\xF3n o atenci\xF3n.",
      motto: "Un avemar\xEDa m\xE1s.",
      mission: "Si Smart Rosary te ayuda a rezar aunque sea una oraci\xF3n m\xE1s, habremos cumplido nuestro prop\xF3sito.",
      title: "T\xFA consigues el dispositivo. Nosotros ponemos el software.",
      project: "Smart Rosary es gratuito y se instala en pocos pasos. Es un proyecto sin fines comerciales. No vendemos dispositivos.",
      independence: "No vendemos este dispositivo ni tenemos ning\xFAn v\xEDnculo con Waveshare. Lo usamos para Smart Rosary porque puedes programarlo libremente. Waveshare tiene su sede en Shenzhen, China. Los pedidos realizados directamente en su tienda pueden enviarse desde China.",
      assembly: "Instalar la bater\xEDa \xB7 V\xEDdeo de Waveshare",
      battery: "Elige el dispositivo con carcasa y selecciona \xABIncluded\xBB para la bater\xEDa en Waveshare.",
      ready: "Comprueba que la etiqueta trasera indique V2. Elige el modelo de 1,8 pulgadas en vertical u horizontal en el instalador web del ordenador o en Companion para Android. Conecta el cable USB cuando se indique.",
      custom: "Los modelos redondos se fabricaron en peque\xF1as cantidades solo para pruebas y no est\xE1n disponibles al p\xFAblico. Para empezar, recomendamos la orientaci\xF3n vertical.",
      display: "Rosario con cuentas luminosas alrededor de la Virgen de F\xE1tima",
      credit: "Smart Rosary en Waveshare ESP32-S3-Touch-AMOLED-1.8 \xB7 V2",
      details: "Ver dispositivo en Waveshare",
      flash: "Instalar firmware",
      join: "Ayuda a mejorar Smart Rosary",
      contribute: "Tus ideas, traducciones y avisos de errores son bienvenidos en GitHub. Pronto publicaremos all\xED el c\xF3digo fuente del firmware.",
      github: "Colaborar en GitHub"
    },
    pt: {
      caseOpen: "Abrir",
      caseClose: "Fechar",
      caseOpenAlt: "Estojo aberto com a tampa levantada e o fecho branco",
      caseTitle: "Um estojo de viagem para o seu Smart Rosary",
      caseInfo: "Imprima o estojo para o Waveshare 1.8 V2 retangular numa ou duas cores. Veja como unir as tr\xEAs pe\xE7as com dois pinos de filamento. Tamb\xE9m pode encomendar as pe\xE7as a um servi\xE7o de impress\xE3o 3D.",
      caseGuide: "Ficheiros e instru\xE7\xF5es de montagem",
      caseAlt: "Estojo azul com fecho branco e monograma de Maria",
      handedTitle: "Para canhotos e destros",
      handedIntro: "Segure o Smart Rosary na m\xE3o que preferir. Rode-o 180\xB0 para colocar os dois bot\xF5es do outro lado. Com a rota\xE7\xE3o autom\xE1tica ativa, a imagem mant\xE9m-se na posi\xE7\xE3o de leitura.",
      handedFormat: "Na instala\xE7\xE3o do modelo retangular Waveshare, escolha uma de duas vers\xF5es do firmware. Na vertical, os bot\xF5es ficam \xE0 esquerda ou \xE0 direita. Na horizontal, ficam em cima ou em baixo.",
      handedAlt: "\xC0 esquerda v\xEA-se Nossa Senhora de F\xE1tima e \xE0 direita Jesus Misericordioso. Os bot\xF5es de ambos os dispositivos ficam virados para o centro.",
      handedLink: "Ver como funciona a rota\xE7\xE3o autom\xE1tica",
      purchaseTitle: "Instale o Smart Rosary antes de rezar",
      purchaseDemo: "A Waveshare envia o dispositivo com uma demonstra\xE7\xE3o das suas fun\xE7\xF5es. Ainda n\xE3o \xE9 poss\xEDvel rezar o ter\xE7o com ele.",
      purchaseUsb: "Para a primeira instala\xE7\xE3o, usa um cabo USB-C de dados e um computador com Chrome ou Edge ou um telem\xF3vel Android com USB OTG e a aplica\xE7\xE3o Companion.",
      purchaseShop: "Continuar para a Waveshare",
      purchaseInstaller: "Abrir o instalador USB",
      purchaseClose: "Fechar",
      requirements: "Do que preciso?",
      languagesTitle: "Multilingue",
      languagesText: "Os menus do dispositivo e as ora\xE7\xF5es em \xE1udio est\xE3o dispon\xEDveis em oito idiomas.",
      handsFree: "Reze com as m\xE3os livres",
      voiceChoice: "Nos modelos com \xE1udio, pode instalar uma voz feminina ou masculina em qualquer um dos oito idiomas. O idioma do menu \xE9 escolhido em separado.",
      autoplay: "Ajuste o volume, inicie a reprodu\xE7\xE3o autom\xE1tica e junte as m\xE3os para rezar. O Smart Rosary guia a ora\xE7\xE3o e passa de conta em conta sem precisar de carregar num bot\xE3o.",
      voiceSample: "Amostra de voz \xB7 Av\xE9 Maria",
      femaleVoice: "Voz feminina",
      maleVoice: "Voz masculina",
      sampleError: "N\xE3o foi poss\xEDvel reproduzir a amostra.",
      trainTitle: "Entre duas esta\xE7\xF5es",
      trainText: "No comboio, desligue a voz e reze em sil\xEAncio o ros\xE1rio ou o Ter\xE7o da Divina Miseric\xF3rdia. Acompanhe as contas no ecr\xE3.",
      trainAlt: "Smart Rosary sobre um caderno azul junto \xE0 janela do comboio, com colinas ao fundo. Ter\xE7o da Divina Miseric\xF3rdia.",
      examTitle: "Uma ora\xE7\xE3o em sil\xEAncio no anfiteatro",
      examText: "Ao vigiar um exame, desligue a voz e os sinais sonoros. Com o Smart Rosary discretamente na m\xE3o, pode pedir serenidade e clareza de pensamento para os estudantes ou rezar por uma inten\xE7\xE3o pessoal sem perturbar ningu\xE9m.",
      examAlt: "A pessoa que vigia o exame segura o Smart Rosary. Ao fundo, os estudantes escrevem e os seus rostos est\xE3o desfocados.",
      eveningTitle: "Uma ora\xE7\xE3o ao fim do dia",
      eveningText: "Por quem gostaria de rezar hoje? Escolha uma inten\xE7\xE3o e termine o dia com uma dezena do ter\xE7o.",
      eveningAlt: "Smart Rosary junto a um livro de ora\xE7\xF5es aberto, uma cruz de madeira e uma ch\xE1vena de ch\xE1. Mist\xE9rios dolorosos.",
      handTitle: "Basta uma m\xE3o",
      handText: "Mesmo com o saco das compras no pulso, pode continuar a rezar. Prima brevemente o bot\xE3o lateral para passar \xE0 conta seguinte sem olhar para o ecr\xE3.",
      handAlt: "A m\xE3o direita segura o Smart Rosary com os bot\xF5es \xE0 esquerda e um saco de compras no pulso. O ecr\xE3 mostra Nossa Senhora de F\xE1tima e o primeiro mist\xE9rio luminoso.",
      mount: "O suporte para a grelha de ventila\xE7\xE3o ainda n\xE3o est\xE1 dispon\xEDvel. Em breve poder\xE1 ser publicado um ficheiro para impress\xE3o 3D em casa.",
      pageTitle: "Smart Rosary \u2013 Ter\xE7o eletr\xF3nico com ora\xE7\xF5es em \xE1udio",
      description: "Smart Rosary \xE9 um ter\xE7o eletr\xF3nico com ecr\xE3 e orienta\xE7\xE3o por voz. Reze sem telem\xF3vel, medite nos mist\xE9rios e guarde as suas inten\xE7\xF5es de ora\xE7\xE3o.",
      road: "Uma ora\xE7\xE3o a caminho",
      spoken: "O Waveshare 1.8 V2 pode guiar a ora\xE7\xE3o do ter\xE7o em voz alta. Com o carro estacionado, ajuste o volume e escolha o modo alternado para ter tempo de responder.",
      peace: "Tamb\xE9m pode rezar o Ter\xE7o da paz de Me\u0111ugorje. Ao selecion\xE1-lo, as contas no ecr\xE3 organizam-se em sete grupos de tr\xEAs. Pode come\xE7ar a rezar de imediato.",
      voice: "Configurar a voz",
      example: "Ilustra\xE7\xE3o do Waveshare na grelha de ventila\xE7\xE3o de um carro estacionado. Ter\xE7o da paz de Me\u0111ugorje.",
      safety: "Respeite as regras de tr\xE2nsito locais e as condi\xE7\xF5es da estrada. \xC9 respons\xE1vel pela fixa\xE7\xE3o e utiliza\xE7\xE3o segura do dispositivo. Manuseie-o apenas depois de estacionar em seguran\xE7a. Para sua prote\xE7\xE3o e a dos outros, mantenha a visibilidade, a audi\xE7\xE3o e a aten\xE7\xE3o na estrada.",
      motto: "Uma Ave-Maria a mais.",
      mission: "Se o Smart Rosary ajudar a rezar nem que seja mais uma ora\xE7\xE3o, j\xE1 alcan\xE7\xE1mos o nosso objetivo.",
      title: "Escolha o equipamento. N\xF3s fornecemos o software.",
      project: "O Smart Rosary \xE9 gratuito e instala-se em poucos passos. O projeto n\xE3o tem fins comerciais. N\xE3o vendemos equipamentos.",
      independence: "N\xE3o vendemos este dispositivo e n\xE3o temos qualquer liga\xE7\xE3o \xE0 Waveshare. Utilizamo-lo no projeto Smart Rosary porque pode program\xE1-lo livremente. A Waveshare tem sede em Shenzhen, na China. As encomendas feitas diretamente na loja da Waveshare podem ser enviadas da China.",
      assembly: "Instalar a bateria \xB7 V\xEDdeo da Waveshare",
      battery: "Na Waveshare, escolha o dispositivo com caixa e selecione \xABIncluded\xBB para a bateria.",
      ready: "Confirme a indica\xE7\xE3o V2 no verso. Escolha o modelo de 1,8 polegadas na vertical ou na horizontal no instalador web no computador ou no Companion para Android. Ligue o cabo USB quando for solicitado.",
      custom: "Os modelos redondos foram produzidos em pequenas quantidades apenas para testes e n\xE3o est\xE3o dispon\xEDveis ao p\xFAblico. Para come\xE7ar, recomendamos a orienta\xE7\xE3o vertical.",
      display: "Ter\xE7o com contas luminosas \xE0 volta de Nossa Senhora de F\xE1tima",
      credit: "Smart Rosary no Waveshare ESP32-S3-Touch-AMOLED-1.8 \xB7 V2",
      details: "Ver dispositivo na Waveshare",
      flash: "Instalar firmware",
      join: "Ajude a melhorar o Smart Rosary",
      contribute: "Partilhe ideias, melhore tradu\xE7\xF5es ou comunique erros no GitHub. Em breve publicaremos a\xED o c\xF3digo-fonte do firmware.",
      github: "Colaborar no GitHub"
    }
  };
  function hardware(locale2) {
    const labels3 = copy4[locale2 === "it" || locale2 === "la" ? "en" : locale2];
    const caseGuide = document.querySelector("#travel-case a");
    if (caseGuide) caseGuide.href = "https://drlechk.github.io/smartrosary-case/" + locale2 + ".html";
    const caseImage = document.querySelector("#travel-case img");
    const toggle = document.querySelector("#travel-case button");
    if (caseImage && toggle) {
      const moveCase = caseMotion(caseImage, "design/travel-case.png", "design/travel-case-open.png");
      const show = (open) => {
        caseImage.alt = open ? labels3.caseOpenAlt : labels3.caseAlt;
        toggle.textContent = open ? labels3.caseClose : labels3.caseOpen;
        toggle.dataset.open = String(open);
      };
      show(toggle.dataset.open === "true");
      toggle.onclick = () => {
        const open = toggle.dataset.open !== "true";
        show(open);
        void moveCase(open);
      };
      toggle.hidden = false;
    }
    document.title = labels3.pageTitle;
    const socialTitle = document.querySelector('meta[property="og:title"]');
    if (socialTitle) socialTitle.content = labels3.pageTitle;
    for (const meta of document.querySelectorAll('meta[name=description],meta[property="og:description"]')) {
      meta.content = labels3.description;
    }
    const pair = document.querySelector(".sr-handed img");
    if (pair) pair.alt = labels3.handedAlt;
    const screen = document.querySelector(".sr-display");
    const example = document.querySelector(".sr-road img");
    const hand = document.querySelector(".sr-hand img");
    if (hand) hand.alt = labels3.handAlt;
    const train = document.querySelector(".sr-train");
    const evening = document.querySelector(".sr-evening");
    const exam = document.querySelector(".sr-exam");
    if (exam) exam.alt = labels3.examAlt;
    if (train) train.alt = labels3.trainAlt;
    if (evening) evening.alt = labels3.eveningAlt;
    if (example) example.alt = labels3.example;
    if (screen) screen.alt = labels3.display;
    for (const element2 of document.querySelectorAll("[data-hardware]")) {
      element2.textContent = labels3[element2.dataset.hardware];
    }
    const dialog = document.querySelector("#sr-purchase");
    const shop = document.querySelector('[data-hardware="details"]');
    const installer = document.querySelector('[data-hardware="flash"]');
    if (dialog?.showModal && shop && installer) {
      const video = document.querySelector('.sr-hardware [data-hardware="assembly"]');
      const close = dialog.querySelector("button");
      const proceed = dialog.querySelector('[data-hardware="purchaseShop"]');
      const install = dialog.querySelector('[data-hardware="purchaseInstaller"]');
      close.setAttribute("aria-label", labels3.purchaseClose);
      close.onclick = proceed.onclick = install.onclick = () => dialog.close();
      for (const link of document.querySelectorAll('[data-hardware="details"], [data-i18n="faqShop"]')) {
        link.setAttribute("aria-haspopup", "dialog");
        link.onclick = (event) => {
          event.preventDefault();
          dialog.querySelector('[data-hardware="assembly"]').href = video.href;
          proceed.href = shop.href;
          install.href = installer.href;
          dialog.showModal();
        };
      }
    }
  }

  // src/assistant-examples.ts
  var examples = {
    "de": {
      "responsibility": "Nutze KI gewissenhaft",
      "draftCaption": "Entwurf im Chat. Pr\xFCfe den Text und speichere das Anliegen selbst im Dashboard.",
      "slides": [
        [
          "Welche Geheimnisse habe ich in diesem Jahr bisher am seltensten gebetet?",
          "Die lichtreichen Geheimnisse",
          "Dein Verlauf zeigt 14 lichtreiche Ges\xE4tze. Bei den freudenreichen sind es 21, bei den schmerzensreichen 24 und bei den glorreichen 27.",
          "WebMCP vergleicht die vier Gruppen vom Jahresbeginn bis heute. Es z\xE4hlt die Ges\xE4tze im gespeicherten Verlauf."
        ],
        [
          "Ich habe heute Zeit f\xFCr ein Ges\xE4tz. Welches habe ich dieses Jahr am wenigsten gebetet?",
          "Die Hochzeit zu Kana",
          "Das zweite lichtreiche Geheimnis kommt in deinem Verlauf erst zweimal vor. Wie w\xE4re es heute mit diesem Ges\xE4tz?",
          "Die KI vergleicht alle 20 Geheimnisse und schl\xE4gt eines f\xFCr dein n\xE4chstes Gebet vor."
        ],
        [
          "Wie viele Rosenkr\xE4nze fehlen mir noch bis zum hundertsten?",
          "Noch acht Rosenkr\xE4nze",
          "Dein Z\xE4hler steht bei 92. Wenn du jeden Tag einen Rosenkranz betest, erreichst du dein Ziel in acht Tagen.",
          "Die KI nutzt den Gesamtz\xE4hler und rechnet aus, wie weit du von deinem pers\xF6nlichen Ziel entfernt bist."
        ],
        [
          "Ich m\xF6chte den Rosenkranz mitnehmen. Wie voll ist der Akku und ist die SD-Karte bereit?",
          "78 % Akku \xB7 SD-Karte bereit",
          "Dein Smart Rosary meldet 78 % Ladung. Die SD-Karte ist einsatzbereit.",
          "WebMCP liest die letzte Statusmeldung des verbundenen Ger\xE4ts. Dateien auf der Karte bleiben privat."
        ],
        [
          "Installiere die offiziellen Gebetsanliegen des Papstes f\xFCr 2027, falls das Paket verf\xFCgbar ist.",
          "Erst das Paket pr\xFCfen",
          "Ich pr\xFCfe die Sprache und frage nach, bevor ich die zw\xF6lf Anliegen hinzuf\xFCge. Soll ich auch die Termine f\xFCr die einzelnen Monate 2027 \xFCbernehmen?",
          "Pakete werden angeh\xE4ngt. Vorhandene Anliegen und Termine bleiben erhalten."
        ],
        [
          "Plane \u201EFrieden\u201C, Eintrag 2, vom 1. bis 31. Dezember 2026 f\xFCr das zweite lichtreiche Geheimnis.",
          "Die Hochzeit zu Kana",
          "Eintrag 2 \xB7 1.\u201331. Dezember 2026 \xB7 Lichtreiche II. Soll ich das so speichern?",
          "WebMCP pr\xFCft den Titel und \xE4ndert nach deiner Best\xE4tigung nur diesen Eintrag."
        ]
      ]
    },
    "en": {
      "responsibility": "Use AI responsibly",
      "draftCaption": "This is a chat draft. Review the text and save the intention yourself in the Dashboard.",
      "slides": [
        [
          "Which mysteries have I prayed least often so far this year?",
          "The Luminous Mysteries",
          "Your history shows 14 Luminous decades, 21 Joyful, 24 Sorrowful and 27 Glorious.",
          "WebMCP compares all four groups using the decades recorded since the start of the year."
        ],
        [
          "I have time for one decade today. Which mystery have I prayed least this year?",
          "The Wedding at Cana",
          "The second Luminous Mystery appears just twice in your history. How about praying that decade today?",
          "The assistant compares all 20 mysteries and suggests one for your next prayer."
        ],
        [
          "How many more rosaries do I need to reach 100?",
          "Eight more rosaries",
          "Your total is 92. At one rosary a day, you will reach your goal in eight days.",
          "The assistant uses your lifetime count to calculate how close you are to your goal."
        ],
        [
          "I\u2019m heading out. How much battery is left and is the SD card ready?",
          "78% battery \xB7 SD card ready",
          "Your Smart Rosary reports a 78% charge. The SD card is ready to use.",
          "WebMCP reads the connected device\u2019s latest status. Files on the card stay private."
        ],
        [
          "Install the Pope\u2019s official prayer intentions for 2027 if the package is available.",
          "Check the package first",
          "I\u2019ll check the language and ask before adding the twelve intentions. Would you like the dates for each month of 2027 too?",
          "Packages are appended. Existing intentions and dates stay in place."
        ],
        [
          "For \u201CPeace\u201D, entry 2, set 1\u201331 December 2026 and the second Luminous Mystery.",
          "The Wedding at Cana",
          "Entry 2 \xB7 1\u201331 December 2026 \xB7 Luminous II. Shall I save this schedule?",
          "WebMCP verifies the title and updates just this entry after you confirm."
        ]
      ]
    },
    "pl": {
      "responsibility": "Korzystaj ze sztucznej inteligencji odpowiedzialnie",
      "draftCaption": "To szkic z czatu. Sprawd\u017A tekst i samodzielnie zapisz intencj\u0119 w panelu.",
      "slides": [
        [
          "Kt\xF3re tajemnice zdarza\u0142o mi si\u0119 odmawia\u0107 najrzadziej od pocz\u0105tku roku?",
          "Tajemnice \u015Bwiat\u0142a",
          "W historii jest 14 dziesi\u0105tek tajemnic \u015Bwiat\u0142a, 21 radosnych, 24 bolesne i 27 chwalebnych.",
          "WebMCP por\xF3wnuje cztery cz\u0119\u015Bci r\xF3\u017Ca\u0144ca, licz\u0105c dziesi\u0105tki zapisane od pocz\u0105tku roku."
        ],
        [
          "Mam dzi\u015B czas na jedn\u0105 dziesi\u0105tk\u0119. Kt\xF3r\u0105 tajemnic\u0119 od pocz\u0105tku roku zdarza\u0142o mi si\u0119 rozwa\u017Ca\u0107 najrzadziej?",
          "Wesele w Kanie Galilejskiej",
          "Druga tajemnica \u015Bwiat\u0142a pojawia si\u0119 w historii tylko dwa razy. Mo\u017Ce dzi\u015B warto j\u0105 rozwa\u017Cy\u0107?",
          "Asystent por\xF3wnuje wszystkie 20 tajemnic i proponuje jedn\u0105 do nast\u0119pnej modlitwy."
        ],
        [
          "Ile r\xF3\u017Ca\u0144c\xF3w brakuje mi do stu?",
          "Jeszcze osiem r\xF3\u017Ca\u0144c\xF3w",
          "Licznik wskazuje 92. Je\u015Bli codziennie odm\xF3wisz jeden r\xF3\u017Caniec, osi\u0105gniesz cel za osiem dni.",
          "Asystent korzysta z \u0142\u0105cznego licznika i oblicza, ile brakuje do wybranego celu."
        ],
        [
          "Wychodz\u0119 z domu. Ile jest baterii i czy karta SD jest gotowa?",
          "Bateria 78% \xB7 Karta SD gotowa",
          "Smart Rosary pokazuje poziom na\u0142adowania 78%. Karta SD jest gotowa do u\u017Cycia.",
          "WebMCP odczytuje ostatni stan po\u0142\u0105czonego urz\u0105dzenia. Pliki na karcie pozostaj\u0105 prywatne."
        ],
        [
          "Zainstaluj oficjalne papieskie intencje modlitewne na rok 2027, je\u015Bli pakiet jest dost\u0119pny.",
          "Najpierw sprawd\u017A pakiet",
          "Sprawdz\u0119 j\u0119zyk i poprosz\u0119 o zgod\u0119 na dodanie dwunastu intencji. Czy ustawi\u0107 te\u017C daty na kolejne miesi\u0105ce 2027 roku?",
          "Pakiety s\u0105 dodawane na ko\u0144cu. Dotychczasowe intencje i daty pozostaj\u0105 bez zmian."
        ],
        [
          "Dla intencji \u201EPok\xF3j\u201D, numer 2, ustaw okres od 1 do 31 grudnia 2026 i drug\u0105 tajemnic\u0119 \u015Bwiat\u0142a.",
          "Wesele w Kanie Galilejskiej",
          "Wpis 2 \xB7 1\u201331 grudnia 2026 \xB7 Druga tajemnica \u015Bwiat\u0142a. Zapisa\u0107?",
          "WebMCP sprawdza tytu\u0142 i po potwierdzeniu zmienia tylko ten wpis."
        ]
      ]
    },
    "fr": {
      "responsibility": "Utilisez l\u2019IA de mani\xE8re responsable",
      "draftCaption": "Il s\u2019agit d\u2019un brouillon. Relisez le texte et enregistrez vous-m\xEAme l\u2019intention dans le tableau de bord.",
      "slides": [
        [
          "Quels myst\xE8res ai-je le moins pri\xE9s depuis le d\xE9but de l\u2019ann\xE9e ?",
          "Les myst\xE8res lumineux",
          "Votre historique indique 14 dizaines pour les myst\xE8res lumineux, 21 pour les joyeux, 24 pour les douloureux et 27 pour les glorieux.",
          "WebMCP compare les quatre groupes \xE0 partir des dizaines enregistr\xE9es depuis le d\xE9but de l\u2019ann\xE9e."
        ],
        [
          "J\u2019ai le temps de dire une dizaine. Quel myst\xE8re ai-je le moins pri\xE9 cette ann\xE9e ?",
          "Les noces de Cana",
          "Le deuxi\xE8me myst\xE8re lumineux appara\xEEt seulement deux fois dans votre historique. Pourquoi ne pas le m\xE9diter aujourd\u2019hui ?",
          "L\u2019assistant compare les 20 myst\xE8res et en propose un pour votre prochaine pri\xE8re."
        ],
        [
          "Combien de chapelets me reste-t-il \xE0 r\xE9citer pour arriver \xE0 cent ?",
          "Encore huit chapelets",
          "Votre compteur indique 92. \xC0 raison d\u2019un chapelet par jour, vous atteindrez votre objectif dans huit jours.",
          "L\u2019assistant utilise le compteur total pour calculer ce qui vous reste \xE0 faire."
        ],
        [
          "Je vais sortir. Quel est le niveau de la batterie et la carte SD est-elle pr\xEAte ?",
          "Batterie \xE0 78 % \xB7 Carte SD pr\xEAte",
          "Votre Smart Rosary indique une charge de 78 %. La carte SD est pr\xEAte \xE0 l\u2019emploi.",
          "WebMCP lit le dernier \xE9tat de l\u2019appareil connect\xE9. Les fichiers de la carte restent priv\xE9s."
        ],
        [
          "Installe les intentions de pri\xE8re officielles du pape pour 2027 si le pack est disponible.",
          "V\xE9rification du pack",
          "Je v\xE9rifie la langue et demande confirmation avant d\u2019ajouter les douze intentions. Voulez-vous aussi les dates de chaque mois de 2027 ?",
          "Les packs sont ajout\xE9s \xE0 la suite. Vos intentions et dates sont conserv\xE9es."
        ],
        [
          "Pour \xAB Paix \xBB, entr\xE9e 2, choisis la p\xE9riode du 1er au 31 d\xE9cembre 2026 et le deuxi\xE8me myst\xE8re lumineux.",
          "Les noces de Cana",
          "Entr\xE9e 2 \xB7 1er\u201331 d\xE9cembre 2026 \xB7 Deuxi\xE8me myst\xE8re lumineux. Enregistrer ?",
          "WebMCP v\xE9rifie le titre et modifie uniquement cette entr\xE9e apr\xE8s confirmation."
        ]
      ]
    },
    "es": {
      "responsibility": "Usa la IA de forma responsable",
      "draftCaption": "Es un borrador del chat. Revisa el texto y guarda la intenci\xF3n en el panel.",
      "slides": [
        [
          "\xBFQu\xE9 misterios he rezado menos en lo que va de a\xF1o?",
          "Los misterios luminosos",
          "Tu historial muestra 14 decenas de los luminosos, 21 de los gozosos, 24 de los dolorosos y 27 de los gloriosos.",
          "WebMCP compara los cuatro grupos a partir de las decenas registradas desde principios de a\xF1o."
        ],
        [
          "Hoy tengo tiempo para una decena. \xBFQu\xE9 misterio he rezado menos este a\xF1o?",
          "Las bodas de Can\xE1",
          "El segundo misterio luminoso solo aparece dos veces en tu historial. \xBFQu\xE9 tal si lo meditas hoy?",
          "El asistente compara los 20 misterios y propone uno para tu pr\xF3xima oraci\xF3n."
        ],
        [
          "\xBFCu\xE1ntos rosarios me faltan para llegar a cien?",
          "Ocho rosarios m\xE1s",
          "El contador marca 92. Si rezas un rosario al d\xEDa, alcanzar\xE1s tu meta en ocho d\xEDas.",
          "El asistente usa el contador total para calcular cu\xE1nto te falta para alcanzar tu meta."
        ],
        [
          "Voy a salir. \xBFCu\xE1nta bater\xEDa queda y est\xE1 lista la tarjeta SD?",
          "Bater\xEDa al 78 % \xB7 Tarjeta SD lista",
          "Tu Smart Rosary indica un 78 % de carga. La tarjeta SD est\xE1 lista para usar.",
          "WebMCP lee el \xFAltimo estado del dispositivo conectado. Los archivos de la tarjeta siguen siendo privados."
        ],
        [
          "Instala las intenciones de oraci\xF3n oficiales del papa para 2027 si est\xE1 disponible el paquete.",
          "Primero se comprueba el paquete",
          "Comprobar\xE9 el idioma y pedir\xE9 confirmaci\xF3n para a\xF1adir las doce intenciones. \xBFQuieres las fechas de cada mes de 2027?",
          "Los paquetes se a\xF1aden al final. Se conservan las intenciones y fechas anteriores."
        ],
        [
          "Asigna a \xABPaz\xBB, entrada 2, el segundo misterio luminoso del 1 al 31 de diciembre de 2026.",
          "Las bodas de Can\xE1",
          "Entrada 2 \xB7 1\u201331 de diciembre de 2026 \xB7 Segundo misterio luminoso. \xBFLo guardo?",
          "WebMCP comprueba el t\xEDtulo y solo cambia esta entrada cuando confirmas."
        ]
      ]
    },
    "pt": {
      "responsibility": "Use a IA de forma respons\xE1vel",
      "draftCaption": "\xC9 um rascunho da conversa. Reveja o texto e guarde a inten\xE7\xE3o no painel.",
      "slides": [
        [
          "Que mist\xE9rios rezei menos desde o in\xEDcio do ano?",
          "Os mist\xE9rios luminosos",
          "O hist\xF3rico mostra 14 dezenas dos luminosos, 21 dos gozosos, 24 dos dolorosos e 27 dos gloriosos.",
          "O WebMCP compara os quatro grupos a partir das dezenas registadas desde o in\xEDcio do ano."
        ],
        [
          "Hoje tenho tempo para uma dezena. Qual foi o mist\xE9rio que menos rezei este ano?",
          "As bodas de Can\xE1",
          "O segundo mist\xE9rio luminoso aparece apenas duas vezes no seu hist\xF3rico. Que tal medit\xE1-lo hoje?",
          "O assistente compara os 20 mist\xE9rios e sugere um para a sua pr\xF3xima ora\xE7\xE3o."
        ],
        [
          "Quantos ter\xE7os me faltam para chegar aos cem?",
          "Mais oito ter\xE7os",
          "O contador marca 92. Se rezar um ter\xE7o por dia, alcan\xE7ar\xE1 o objetivo em oito dias.",
          "O assistente usa o contador total para calcular quanto falta para atingir o objetivo."
        ],
        [
          "Vou sair. Quanta bateria resta e o cart\xE3o SD est\xE1 pronto?",
          "Bateria a 78% \xB7 Cart\xE3o SD pronto",
          "O Smart Rosary indica 78% de carga. O cart\xE3o SD est\xE1 pronto a usar.",
          "O WebMCP l\xEA o \xFAltimo estado do dispositivo ligado. Os ficheiros do cart\xE3o permanecem privados."
        ],
        [
          "Instala as inten\xE7\xF5es oficiais de ora\xE7\xE3o do Papa para 2027 se o pacote estiver dispon\xEDvel.",
          "Primeiro, verificar o pacote",
          "Vou verificar o idioma e pedir confirma\xE7\xE3o para adicionar as doze inten\xE7\xF5es. Quer as datas de cada m\xEAs de 2027?",
          "Os pacotes s\xE3o adicionados no fim. As inten\xE7\xF5es e datas existentes s\xE3o mantidas."
        ],
        [
          "Para \xABPaz\xBB, entrada 2, escolhe o segundo mist\xE9rio luminoso de 1 a 31 de dezembro de 2026.",
          "As bodas de Can\xE1",
          "Entrada 2 \xB7 1\u201331 de dezembro de 2026 \xB7 Segundo mist\xE9rio luminoso. Guardar?",
          "O WebMCP verifica o t\xEDtulo e altera apenas esta entrada ap\xF3s a confirma\xE7\xE3o."
        ]
      ]
    }
  };
  function carousel(tour, stack, initial) {
    const play = tour.querySelector("[data-play]");
    const back = tour.querySelector("[data-back]");
    const next = tour.querySelector("[data-next]");
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let paused = !!reduced?.matches;
    let visible = false;
    let index = 0;
    let timer;
    let labels3 = initial;
    function schedule() {
      window.clearTimeout(timer);
      if (!paused && visible && !document.hidden && !document.querySelector("dialog[open]")) {
        timer = window.setTimeout(() => show(index + 1), 14e3);
      }
    }
    function show(position) {
      const slides = Array.from(stack.children);
      index = (position + slides.length) % slides.length;
      slides.forEach((card, i) => {
        const offset = (i - index + slides.length) % slides.length;
        const slot = offset === 0 ? "center" : offset === 1 ? "right" : offset === slides.length - 1 ? "left" : "back";
        if (slot === "back") card.dataset.wing = offset <= slides.length / 2 ? "right" : "left";
        card.dataset.slot = slot;
        card.setAttribute("aria-hidden", String(slot !== "center"));
        card.inert = slot === "back";
      });
      tour.querySelector("output").textContent = index + 1 + " / " + slides.length;
      play.textContent = paused ? "\u25B6" : "\u2161";
      play.title = paused ? labels3[3] : labels3[2];
      play.setAttribute("aria-label", play.title);
      stack.setAttribute("aria-live", paused ? "polite" : "off");
      schedule();
    }
    function step(delta) {
      paused = true;
      show(index + delta);
    }
    stack.addEventListener("click", (event) => {
      const slot = event.target.closest(".sr-chat-slide")?.dataset.slot;
      if (slot === "left" || slot === "right") step(slot === "right" ? 1 : -1);
    });
    back.onclick = () => step(-1);
    next.onclick = () => step(1);
    play.onclick = () => {
      paused = !paused;
      show(index);
    };
    tour.onkeydown = (event) => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    };
    let start;
    stack.addEventListener("touchstart", (e) => {
      start = e.touches.length === 1 ? e.touches[0] : void 0;
    }, { passive: true });
    stack.addEventListener("touchcancel", () => {
      start = void 0;
    });
    stack.addEventListener("touchend", (e) => {
      const end = e.changedTouches[0];
      if (start && end) {
        const dx = end.clientX - start.clientX;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.5) step(dx < 0 ? 1 : -1);
      }
      start = void 0;
    }, { passive: true });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        visible = !!entry?.isIntersecting;
        schedule();
      }, { threshold: 0.25 }).observe(tour);
    }
    document.addEventListener("visibilitychange", schedule);
    document.addEventListener("close", schedule, true);
    reduced?.addEventListener?.("change", () => {
      paused = !!reduced.matches;
      show(index);
    });
    return (controls2) => {
      labels3 = controls2;
      back.title = labels3[0];
      next.title = labels3[1];
      for (const button of [back, next]) button.setAttribute("aria-label", button.title);
      show(index);
    };
  }
  function assistantExamples(copy6) {
    const section = document.querySelector("#smart-assistant");
    if (!section) return;
    const tour = section.querySelector("#assistant-tour");
    const stack = tour.querySelector(".sr-chat-slides");
    const template = stack.querySelector(".sr-chat-slide:not(.sr-skill-slide)").cloneNode(true);
    const previews = section.querySelector("#skill-tour");
    const images = previews.querySelector(".sr-chat-slides");
    const updateChat = carousel(tour, stack, copy6.en.controls);
    const updatePreviews = carousel(previews, images, copy6.en.controls);
    translated((value) => {
      const lang = examples[value] && copy6[value] ? value : "en";
      const group = examples[lang];
      const t = copy6[lang].assistant;
      const guide = section.querySelector("[data-assistant=link]");
      guide.href = "https://drlechk.github.io/smartrosary-howto/howto/dashboard-" + lang + ".html#webmcp-skill";
      const responsibility = section.querySelector("[data-ai-responsibility]");
      if (responsibility) {
        responsibility.textContent = group.responsibility;
        responsibility.href = "about-" + lang + ".html#ki";
      }
      for (const key of ["heading", "intro", "access", "download", "link"]) {
        section.querySelector("[data-assistant=" + key + "]").textContent = t[key];
      }
      const views2 = ["list", "chat", "claude", "gemini"].map((view2) => {
        const card = template.cloneNode(true);
        card.classList.add("sr-skill-slide");
        const figure = card.querySelector("figure");
        const title = figure.querySelector("figcaption");
        title.querySelector("[data-assistant=example]").textContent = t.preview.replace(
          "ChatGPT",
          view2 === "claude" ? "Claude" : view2 === "gemini" ? "Google Gemini" : "ChatGPT"
        );
        const note = document.createElement("small");
        note.textContent = t.illustration;
        const pictures = ["light", "dark"].map((mode) => {
          const img = document.createElement("img");
          img.dataset.skillView = view2;
          img.dataset.mode = mode;
          img.width = 960;
          img.height = 432;
          img.src = "design/skill/" + lang + "-" + view2 + "-" + mode + ".png";
          img.alt = "";
          return img;
        });
        figure.replaceChildren(title, ...pictures, note);
        card.querySelector("[data-assistant=caption]").textContent = t[view2];
        return card;
      });
      tour.setAttribute("aria-label", t.example);
      const slides = [...group.slides, [t.question, t.title, t.answer, group.draftCaption]];
      previews.setAttribute("aria-label", t.heading);
      images.replaceChildren(...views2);
      stack.replaceChildren(...slides.map(([question, title, answer, caption], i) => {
        const card = template.cloneNode(true);
        const draft = i === slides.length - 1;
        const data = { example: t.example, question, title, answer, caption, part: draft ? t.part : "", period: draft ? t.period : "" };
        for (const [key, text] of Object.entries(data)) card.querySelector("[data-assistant=" + key + "]").textContent = text;
        card.querySelector(".sr-dialogue-dates").hidden = !draft;
        return card;
      }));
      updateChat(copy6[lang].controls);
      updatePreviews(copy6[lang].controls);
    });
  }

  // src/rosary-tour.ts
  var rosaryScreens = [
    "mysteries",
    "parts1",
    "scheduledIntention",
    "decade",
    "peace",
    "mercy",
    "menu",
    "statsHistory",
    "menuSettings",
    "quick",
    "quickBrightness",
    "gallery",
    "theme",
    "touch",
    "sd"
  ];
  var rosaryCopy = {
    "de": {
      "title": "Ein Blick auf den Rosary",
      "body": "W\xE4hle ein Geheimnis, lies dein Anliegen und schau im Verlauf nach, was du schon gebetet hast. Hier siehst du die neue Oberfl\xE4che auf dem rechteckigen Rosary.",
      "open": "Zum Ger\xE4tehandbuch",
      "slides": {
        "mysteries": "W\xE4hle die Geheimnisse f\xFCr dein Gebet. Weitere Gebete findest du beim Scrollen.",
        "parts1": "Beginne von vorn oder steige direkt bei einem der f\xFCnf Geheimnisse ein.",
        "scheduledIntention": "Tippe unter \u201EWeitere Gebete\u201C auf \u201EAnliegen (Auto)\u201C. Der vollst\xE4ndige Text des geplanten Anliegens \xF6ffnet sich direkt. Wische nach oben, um weiterzulesen.",
        "decade": "Beim Beten leuchten die Perlen nacheinander auf. So siehst du, wie weit du im Ges\xE4tz bist.",
        "peace": "Bei der Friedenskrone aus Me\u0111ugorje folgen die Perlen den sieben Gebetsgruppen.",
        "mercy": "Die Barmherzigkeitskorone betest du vor dem Bild des Barmherzigen Jesus. Die hellen Perlen zeigen deinen Fortschritt.",
        "menu": "Vom Gebetsbildschirm f\xFChrt ein Wisch nach oben zum Men\xFC.",
        "statsHistory": "Die Balken zeigen dir, was du an den einzelnen Tagen gebetet hast.",
        "menuSettings": "\xD6ffne die Einstellungen f\xFCr Anzeige, Ton oder Energie und passe den Rosary an deinen Alltag an.",
        "quick": "Ziehe auf dem Gebetsbildschirm den oberen Griff herunter. Ziehe direkt am Kreis oder tippe ihn f\xFCr einen gr\xF6\xDFeren Regler an. Je nach Modell kannst du Ton, Hinweist\xF6ne, Vorlesen oder Vibration umschalten. Wische zum Schlie\xDFen nach oben.",
        "quickBrightness": "Der Regler zeigt 0 bis 100 %. Bei 0 % bleiben 10 % Displayhelligkeit erhalten, damit du den Bildschirm noch siehst. Wische nach rechts, um zur\xFCckzukehren.",
        "gallery": "Tippe auf \u201EHintergrund\u201C. Bl\xE4ttere seitlich oder ziehe den Seitenregler. Tippe auf das gew\xFCnschte Bild oder wische nach oben, um das bisherige Bild zu behalten.",
        "theme": "H\xF6re dir die installierten Klangthemen an, bevor du eines ausw\xE4hlst.",
        "touch": "Kalibriere den Touchscreen, wenn er auf Ber\xFChrungen ungenau reagiert.",
        "sd": "Pr\xFCfe den freien Platz auf deiner microSD-Karte und verwalte sie direkt am Rosary."
      }
    },
    "en": {
      "title": "Explore the Rosary",
      "body": "Choose a mystery, read your intention and check what you\u2019ve already prayed. See the new interface on the rectangular Rosary.",
      "open": "Open the device guide",
      "slides": {
        "mysteries": "Choose a set of mysteries. Scroll down to find other prayers.",
        "parts1": "Start at the beginning or go straight to one of the five mysteries.",
        "scheduledIntention": "Under \u201CMore prayers\u201D, tap \u201CIntention (Auto)\u201D to open the full text of the scheduled intention. Swipe up to read more.",
        "decade": "The beads light up as you pray, showing your progress through the decade.",
        "peace": "For the Peace Chaplet of Me\u0111ugorje, the beads follow seven groups of prayers.",
        "mercy": "Pray the Divine Mercy Chaplet with the image of the Merciful Jesus. The lit beads show your progress.",
        "menu": "Swipe up from the prayer screen to open the menu.",
        "statsHistory": "The bars show which prayers you prayed each day.",
        "menuSettings": "Adjust the display, sound and power settings to suit your routine.",
        "quick": "On the prayer screen, pull the top grip down. Drag a circle to adjust the value or tap it for a larger slider. Depending on the model you can toggle sound, cues, reading or vibration. Swipe up to close.",
        "quickBrightness": "The slider shows 0\u2013100%. At 0% the panel still runs at 10% so the screen remains visible. Swipe right to go back.",
        "gallery": "Tap Background. Swipe sideways or drag the page slider. Tap a thumbnail to choose it or swipe up to leave the picture unchanged.",
        "theme": "Listen to the installed sound themes before choosing one.",
        "touch": "Calibrate the touchscreen if it stops responding accurately to taps.",
        "sd": "Check the free space on your microSD card and manage it on the Rosary."
      }
    },
    "pl": {
      "title": "Zobacz, jak dzia\u0142a r\xF3\u017Caniec",
      "body": "Wybierz tajemnic\u0119, przeczytaj intencj\u0119 i sprawd\u017A w historii, co ju\u017C uda\u0142o Ci si\u0119 odm\xF3wi\u0107. Tak wygl\u0105da nowy interfejs prostok\u0105tnego r\xF3\u017Ca\u0144ca.",
      "open": "Otw\xF3rz instrukcj\u0119 urz\u0105dzenia",
      "slides": {
        "mysteries": "Wybierz cz\u0119\u015B\u0107 r\xF3\u017Ca\u0144ca. Przewi\u0144 w d\xF3\u0142, aby zobaczy\u0107 inne modlitwy.",
        "parts1": "Zacznij od pocz\u0105tku lub przejd\u017A od razu do jednej z pi\u0119ciu tajemnic.",
        "scheduledIntention": "W sekcji \u201EInne modlitwy\u201D dotknij \u201EIntencja (Auto)\u201D. Od razu otworzy si\u0119 pe\u0142ny tekst zaplanowanej intencji. Przesu\u0144 palcem w g\xF3r\u0119, aby czyta\u0107 dalej.",
        "decade": "Podczas modlitwy zapalaj\u0105 si\u0119 kolejne paciorki. Widzisz, w kt\xF3rym miejscu dziesi\u0105tki jeste\u015B.",
        "peace": "W Koronce Pokoju z Medziugoria paciorki uk\u0142adaj\u0105 si\u0119 w siedem grup modlitw.",
        "mercy": "Odmawiaj Koronk\u0119 do Mi\u0142osierdzia Bo\u017Cego przed obrazem Jezusa Mi\u0142osiernego. Roz\u015Bwietlone paciorki wskazuj\u0105 post\u0119p modlitwy.",
        "menu": "Przesu\u0144 palcem w g\xF3r\u0119 na ekranie modlitwy, aby otworzy\u0107 menu.",
        "statsHistory": "S\u0142upki pokazuj\u0105, jakie modlitwy by\u0142y odmawiane w poszczeg\xF3lne dni.",
        "menuSettings": "Dostosuj ustawienia wy\u015Bwietlacza, d\u017Awi\u0119ku i zasilania do swoich potrzeb.",
        "quick": "Na ekranie modlitwy poci\u0105gnij g\xF3rny uchwyt w d\xF3\u0142. Przesu\u0144 palcem po kole lub dotknij go, aby otworzy\u0107 du\u017Cy suwak. Zale\u017Cnie od modelu mo\u017Cesz w\u0142\u0105czy\u0107 d\u017Awi\u0119k, sygna\u0142y, czytanie lub wibracje. Przesu\u0144 w g\xF3r\u0119, aby zamkn\u0105\u0107.",
        "quickBrightness": "Suwak pokazuje 0\u2013100%. Przy 0% ekran zachowuje jasno\u015B\u0107 10%, aby pozosta\u0142 widoczny. Przesu\u0144 w prawo, aby wr\xF3ci\u0107.",
        "gallery": "Dotknij t\u0142a. Przesuwaj palcem na boki lub u\u017Cyj suwaka stron. Dotknij miniatury, aby j\u0105 wybra\u0107, albo przesu\u0144 w g\xF3r\u0119, aby zachowa\u0107 bie\u017C\u0105ce t\u0142o.",
        "theme": "Ods\u0142uchaj zainstalowane motywy d\u017Awi\u0119kowe i wybierz ulubiony.",
        "touch": "Skalibruj ekran dotykowy, je\u015Bli przestanie precyzyjnie reagowa\u0107 na dotyk.",
        "sd": "Sprawd\u017A ilo\u015B\u0107 wolnego miejsca i zarz\u0105dzaj kart\u0105 microSD na r\xF3\u017Ca\u0144cu."
      }
    },
    "fr": {
      "title": "D\xE9couvrez le chapelet",
      "body": "Choisissez un myst\xE8re, lisez votre intention et retrouvez vos pri\xE8res dans l\u2019historique. Voici la nouvelle interface du chapelet rectangulaire.",
      "open": "Consulter le guide",
      "slides": {
        "mysteries": "Choisissez une s\xE9rie de myst\xE8res. Faites d\xE9filer pour d\xE9couvrir les autres pri\xE8res.",
        "parts1": "Commencez au d\xE9but ou passez directement \xE0 l\u2019un des cinq myst\xE8res.",
        "scheduledIntention": "Dans \xAB Autres pri\xE8res \xBB, touchez \xAB Intention (Auto) \xBB pour ouvrir directement le texte int\xE9gral de l\u2019intention pr\xE9vue. Balayez vers le haut pour poursuivre la lecture.",
        "decade": "Les grains s\u2019illuminent au fil de la pri\xE8re pour vous situer dans la dizaine.",
        "peace": "Pour le chapelet de la paix de Me\u0111ugorje, les grains suivent les sept groupes de pri\xE8res.",
        "mercy": "Priez le chapelet de la Divine Mis\xE9ricorde devant l\u2019image de J\xE9sus mis\xE9ricordieux. Les grains \xE9clair\xE9s indiquent votre progression.",
        "menu": "Balayez l\u2019\xE9cran de pri\xE8re vers le haut pour ouvrir le menu.",
        "statsHistory": "Les barres indiquent les pri\xE8res r\xE9cit\xE9es chaque jour.",
        "menuSettings": "Adaptez l\u2019affichage, le son et l\u2019alimentation \xE0 vos habitudes.",
        "quick": "Sur l\u2019\xE9cran de pri\xE8re, tirez la poign\xE9e sup\xE9rieure vers le bas. Faites glisser le doigt sur le cercle ou touchez-le pour agrandir le curseur. Selon le mod\xE8le, activez le son, les signaux, la lecture ou les vibrations. Balayez vers le haut pour fermer.",
        "quickBrightness": "Le curseur indique 0 \xE0 100 %. \xC0 0 %, l\u2019\xE9cran conserve une luminosit\xE9 de 10 % pour rester visible. Balayez vers la droite pour revenir.",
        "gallery": "Touchez le fond. Balayez de c\xF4t\xE9 ou d\xE9placez le curseur de page. Touchez une miniature pour la choisir ou balayez vers le haut pour conserver le fond actuel.",
        "theme": "\xC9coutez les th\xE8mes sonores install\xE9s avant de faire votre choix.",
        "touch": "\xC9talonnez l\u2019\xE9cran tactile si vos gestes deviennent impr\xE9cis.",
        "sd": "V\xE9rifiez l\u2019espace libre et g\xE9rez votre carte microSD sur le chapelet."
      }
    },
    "es": {
      "title": "Descubre el rosario",
      "body": "Elige un misterio, lee tu intenci\xF3n y consulta lo que ya has rezado. As\xED se ve la nueva interfaz del rosario rectangular.",
      "open": "Abrir el manual",
      "slides": {
        "mysteries": "Elige un grupo de misterios. Despl\xE1zate hacia abajo para ver otras oraciones.",
        "parts1": "Empieza desde el principio o ve directamente a uno de los cinco misterios.",
        "scheduledIntention": "En \xABM\xE1s oraciones\xBB, toca \xABIntenci\xF3n (Auto)\xBB para abrir el texto completo de la intenci\xF3n programada. Desliza hacia arriba para seguir leyendo.",
        "decade": "Las cuentas se iluminan al rezar para que sepas por d\xF3nde vas en la decena.",
        "peace": "En la Corona de la Paz de Me\u0111ugorje, las cuentas siguen siete grupos de oraciones.",
        "mercy": "Reza la Coronilla de la Divina Misericordia ante la imagen de Jes\xFAs Misericordioso. Las cuentas iluminadas indican tu avance.",
        "menu": "Desliza hacia arriba en la pantalla de oraci\xF3n para abrir el men\xFA.",
        "statsHistory": "Las barras muestran qu\xE9 has rezado cada d\xEDa.",
        "menuSettings": "Adapta la pantalla, el sonido y el consumo de energ\xEDa a tu rutina.",
        "quick": "En la pantalla de oraci\xF3n, baja el tirador superior. Desliza el dedo sobre el c\xEDrculo o t\xF3calo para ampliar el control. Seg\xFAn el modelo, activa el sonido, los avisos, la lectura o la vibraci\xF3n. Desliza hacia arriba para cerrar.",
        "quickBrightness": "El control indica del 0 al 100 %. Al 0 %, la pantalla conserva un brillo del 10 % para seguir visible. Desliza hacia la derecha para volver.",
        "gallery": "Toca el fondo. Desliza hacia los lados o mueve el control de p\xE1gina. Toca una miniatura para elegirla o desliza hacia arriba para conservar el fondo actual.",
        "theme": "Escucha los temas de sonido instalados antes de elegir uno.",
        "touch": "Calibra la pantalla t\xE1ctil si deja de responder con precisi\xF3n.",
        "sd": "Consulta el espacio libre y gestiona la tarjeta microSD desde el rosario."
      }
    },
    "pt": {
      "title": "Conhece o ros\xE1rio",
      "body": "Escolhe um mist\xE9rio, l\xEA a tua inten\xE7\xE3o e consulta o que j\xE1 rezaste. V\xEA a nova interface do ros\xE1rio retangular.",
      "open": "Abrir o manual",
      "slides": {
        "mysteries": "Escolhe um grupo de mist\xE9rios. Desliza para ver outras ora\xE7\xF5es.",
        "parts1": "Come\xE7a do princ\xEDpio ou passa diretamente a um dos cinco mist\xE9rios.",
        "scheduledIntention": "Em \xABMais ora\xE7\xF5es\xBB, toca em \xABInten\xE7\xE3o (Auto)\xBB para abrir diretamente o texto da inten\xE7\xE3o agendada. Desliza para cima para continuar a ler.",
        "decade": "As contas iluminam-se \xE0 medida que rezas e mostram em que ponto da dezena est\xE1s.",
        "peace": "Na Coroa da Paz de Me\u0111ugorje, as contas acompanham os sete grupos de ora\xE7\xF5es.",
        "mercy": "Reza o Ter\xE7o da Divina Miseric\xF3rdia diante da imagem de Jesus Misericordioso. As contas iluminadas mostram o teu progresso.",
        "menu": "Desliza para cima no ecr\xE3 de ora\xE7\xE3o para abrir o menu.",
        "statsHistory": "As barras mostram o que rezaste em cada dia.",
        "menuSettings": "Ajusta o ecr\xE3, o som e a energia \xE0 tua rotina.",
        "quick": "No ecr\xE3 de ora\xE7\xE3o, puxe a pega superior para baixo. Deslize o dedo sobre o c\xEDrculo ou toque para ampliar o controlo. Conforme o modelo, ative o som, os avisos, a leitura ou a vibra\xE7\xE3o. Deslize para cima para fechar.",
        "quickBrightness": "O controlo indica 0 a 100 %. A 0 %, o ecr\xE3 mant\xE9m 10 % de brilho para continuar vis\xEDvel. Deslize para a direita para voltar.",
        "gallery": "Toque no fundo. Deslize para os lados ou mova o controlo de p\xE1gina. Toque numa miniatura para a escolher ou deslize para cima para manter o fundo atual.",
        "theme": "Ouve os temas sonoros instalados antes de escolher um.",
        "touch": "Calibra o ecr\xE3 t\xE1til se deixar de responder com precis\xE3o.",
        "sd": "Consulta o espa\xE7o livre e gere o cart\xE3o microSD no ros\xE1rio."
      }
    }
  };
  async function publishedVersion() {
    try {
      const response = await fetch("/smartrosary-web-installer/manifest.json", {
        cache: "no-cache",
        signal: AbortSignal.timeout(6e3)
      });
      if (!response.ok) return;
      const { version } = await response.json();
      if (typeof version === "string" && /^v[1-9]\d*\.\d{2}$/.test(version)) return version.slice(1);
    } catch {
    }
  }
  function portraitUrl(lang, view2, version) {
    return "/smartrosary-howto/howto/screens/" + lang + "/portrait/" + view2 + ".webp?v=" + version;
  }

  // src/feature-tours.ts
  var app = ["device", "statistics", "photo", "wallpaper", "card", "wifi", "history"];
  var companionViews = [
    "device",
    "statistics",
    "history",
    "remote",
    "intentions-editor",
    "intention-schedule",
    "wallpaper",
    "photo",
    "prayer-wallpapers",
    "mystery-pack",
    "card",
    "files",
    "backup",
    "wifi",
    "connection",
    "usb-connect",
    "usb-board",
    "downloads",
    "home"
  ];
  var dashboard = [
    "overview",
    "upload",
    "settings",
    "history",
    "history-editor",
    "avg",
    "intentions",
    "intention-editor",
    "prayers"
  ];
  function trio(index, length) {
    return [index, (index + length - 1) % length, (index + 1) % length];
  }
  var copy5 = {
    de: {
      assistant: {
        "heading": "Der Smart Rosary Skill",
        "intro": "Smart Rosary hat einen eigenen KI-Skill. Binde ihn in deinen KI-Assistenten ein, zum Beispiel in ChatGPT, Claude oder Google Gemini.",
        "access": "\xDCber WebMCP im Browser kann dein Assistent Anliegen planen, Einstellungen \xE4ndern, SD-Sicherungen anzeigen und den Rosary per Tastendruck oder Touch bedienen. F\xFCr Codex gibt es eine lokale MCP-Br\xFCcke. \xC4nderungen best\xE4tigst du selbst.",
        "preview": "So sieht der Skill in ChatGPT aus",
        "illustration": "Beispielansichten \xB7 Darstellung und Logo k\xF6nnen je nach App variieren.",
        "list": "Unter \u201ESkills\u201C siehst du, ob Smart Rosary aktiviert ist.",
        "chat": "Tippe im Chat @ und w\xE4hle Smart Rosary f\xFCr deine Frage aus.",
        "claude": "Aktiviere Smart Rosary in der Skill-Liste von Claude.",
        "gemini": "W\xE4hle in Gemini den importierten Smart Rosary Skill f\xFCr deine Frage aus.",
        "download": "Skill herunterladen (ZIP)",
        "link": "Zur Einrichtung mit Beispielfragen",
        "example": "Beispiel f\xFCr deinen KI-Chat",
        "question": "Schreib mir ein kurzes Anliegen f\xFCr einsame Menschen zum zweiten freudenreichen Geheimnis, vom 1. bis 31. Mai 2027.",
        "title": "F\xFCr Menschen, die allein sind",
        "answer": "Maria, wie du Elisabet besucht hast, so lass uns heute auf jemanden zugehen, der sich nach N\xE4he sehnt.",
        "part": "Freudenreiche \xB7 II",
        "period": "1.\u201331. Mai 2027"
      },
      title: "Dein Rosenkranz im Browser",
      body: "Verbinde den Rosary \xFCber Bluetooth oder bei unterst\xFCtzten Modellen am Computer \xFCber USB. Tippe auf dem Rosary links auf \u201EErlauben\u201C. Nutze Chrome am Computer oder unter Android und Bluefy auf dem iPhone oder iPad. Nach der Bluetooth-Freigabe kannst du den Rosary ab Firmware 2.19 auf unterst\xFCtzten Modellen auch \xFCber WLAN verwalten.",
      open: "Dashboard \xF6ffnen",
      controls: ["Zur\xFCck", "Weiter", "Pause", "Abspielen"],
      slides: {
        "home": "\xD6ffne auf der Startseite deinen Rosenkranz und sieh, wie viele Ges\xE4tze du bereits gebetet hast.",
        "remote": "Steuere den Rosenkranz mit dem Touchfeld oder den Richtungstasten auf deinem Smartphone.",
        "intentions-editor": "Formuliere ein eigenes Gebetsanliegen und bearbeite den Text direkt auf dem Smartphone.",
        "intention-schedule": "W\xE4hle die Dauer eines Anliegens oder trage die Daten selbst ein. Abgelaufene Anliegen bleiben markiert.",
        "prayer-wallpapers": "Ordne einer Geheimnisgruppe ein Bild zu und lege f\xFCr einzelne Ges\xE4tze eigene Motive fest.",
        "downloads": "\xDCberspringe die Zusatzinhalte und lade sie bei Bedarf unter \u201EUpdates & Daten\u201C. Firmware wird separat bei der Installation geladen.",
        "mystery-pack": "Installiere das Rosenkranz-Paket auf der SD-Karte. Vier Startbilder f\xFChren zu den 20 Bildern der einzelnen Ges\xE4tze.",
        "files": "Suche im internen Speicher und auf der SD-Karte nach Dateien und verwalte deine Bilder.",
        "backup": "Sichere deine Daten und w\xE4hle bei Bedarf eine fr\xFChere Sicherung zum Wiederherstellen aus.",
        "connection": "Verbinde dich \xFCber Bluetooth oder w\xE4hle einen bereits gekoppelten Rosenkranz aus.",
        "usb-connect": "Android \xB7 Tippe auf der Startseite auf \u201EPer USB verbinden\u201C. Ist Bluetooth aktiv, w\xE4hle \u201EUSB-Verbindung nutzen\u201C. Nach der Freigabe zeigt die Statusleiste \u201E\xDCber USB verbunden\u201C. Jetzt kannst du Ger\xE4tedaten aktualisieren und Anliegen, Einstellungen und Verlauf \xFCber das Kabel \xFCbertragen.",
        "usb-board": "Android \xB7 Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Nur f\xFCr ein neues Ger\xE4t. W\xE4hle die Ausrichtung des Displays. Die Einrichtung ersetzt alle internen Daten. F\xFCr einen eingerichteten Rosary nutze \u201EUpdates & Daten\u201C.",
        history: "Sieh im Verlauf, welche Geheimnisse du an den einzelnen Tagen gebetet hast.",
        device: "Verfolge in der Live-Ansicht, bei welcher Perle du gerade bist.",
        statistics: "Vergleiche, wie viel Zeit du dir in den letzten Wochen zum Beten genommen hast.",
        photo: "Nimm ein Bild mit der Kamera auf oder w\xE4hle eines aus deinen Fotos und lade es als Hintergrund auf den Rosenkranz.",
        wallpaper: "Durchsuche die Bildergalerie und wische durch deine Auswahl, bevor du die Bilder sendest.",
        card: "Auf Ger\xE4ten mit SD-Karte kannst du einzelne Bilder aktivieren und die \xFCbrigen im Archiv lassen.",
        wifi: "Tippe auf deinen Rosenkranz, um die Live-Ansicht zu \xF6ffnen. Auf kompatiblen Ger\xE4ten kannst du hier auch WLAN einschalten.",
        overview: "Pr\xFCfe den Akkustand und sieh in der Live-Ansicht, wo du im Gebet stehst.",
        upload: "Lade ein eigenes Foto \xFCber \u201EDatei w\xE4hlen\u201C hoch oder w\xE4hle ein Motiv aus der Bildergalerie.",
        intentions: "W\xE4hle die Dauer ab heute oder trage die Daten selbst ein. Abgelaufene Anliegen bleiben im Dashboard markiert und bearbeitbar. Mehrere Anliegen kannst du gemeinsam l\xF6schen.",
        settings: "Passe die Helligkeit des Displays, die Lautst\xE4rke und die Hinweist\xF6ne an. Mit \u25B6 h\xF6rst du das gew\xE4hlte Klangthema im Browser.",
        "history-editor": "Filtere den Verlauf und korrigiere bei Bedarf Datum, Uhrzeit oder Geheimnis eines Eintrags.",
        "intention-editor": "Formuliere ein eigenes Anliegen und pr\xFCfe in der Vorschau, wie der Text auf dem Rosenkranz aussieht.",
        prayers: "Unter \u201EEinzelne Geheimnisse\u201C w\xE4hlst du das Intro und die Bilder f\xFCr I bis V. Bei aktivem SD-Paket siehst du die Paketbilder.",
        avg: "Entdecke, welche Geheimnisse du am h\xE4ufigsten betest und wie lange ein Rosenkranz bei dir im Schnitt dauert."
      }
    },
    en: {
      assistant: {
        "heading": "The Smart Rosary Skill",
        "intro": "Smart Rosary has its own AI skill. Add it to your AI assistant, such as ChatGPT, Claude or Google Gemini.",
        "access": "With WebMCP in your browser, your assistant can schedule intentions, adjust settings, show SD backups and use the Rosary\u2019s buttons or touch controls. Codex can use the local MCP bridge. You confirm each change.",
        "preview": "Using the skill in ChatGPT",
        "illustration": "Illustrative views \xB7 The layout and icon may vary by app.",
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
        "part": "Joyful \xB7 II",
        "period": "1\u201331 May 2027"
      },
      title: "Your rosary in the browser",
      body: "Connect via Bluetooth or, on supported models, via USB on a computer. Tap \u201CAllow\u201D on the left of the rosary display. Use Chrome on desktop or Android and Bluefy on iPhone or iPad. After Bluetooth approval, supported devices running firmware 2.19 or later can also be managed over Wi-Fi.",
      open: "Open dashboard",
      controls: ["Previous", "Next", "Pause", "Play"],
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
        "usb-connect": "Android \xB7 On the home screen tap Connect via USB. If Bluetooth is active, choose Use USB connection. After approval, the status bar shows Connected via USB. Refresh device data or transfer intentions, settings and history over the cable.",
        "usb-board": "Android \xB7 Waveshare ESP32-S3 Touch AMOLED 1.8 V2. For a new device only. Choose the display orientation. Setup replaces all internal data. For an existing Rosary, use Updates & Data.",
        history: "Look back at the mysteries you prayed each day.",
        device: "See which bead you\u2019re on in Live view.",
        statistics: "Compare how much time you spent in prayer over the past few weeks.",
        photo: "Take a picture with your camera or choose one from your photos and upload it as your rosary wallpaper.",
        wallpaper: "Search the gallery and swipe through your selection before sending the pictures.",
        card: "On devices with an SD card, activate individual pictures and keep the others in the archive.",
        wifi: "Tap your rosary to open Live view. On compatible devices you can also turn on Wi-Fi here.",
        overview: "Check the battery and follow your prayer in Live view.",
        upload: "Choose a file to upload your own photo or pick a wallpaper from the gallery.",
        intentions: "Choose a duration from today or enter the dates yourself. Expired intentions stay labeled and editable in the dashboard. You can delete several intentions together.",
        settings: "Adjust display brightness, volume and notification sounds. Press \u25B6 to preview the selected sound theme in your browser.",
        "history-editor": "Filter your history and correct the date, time or mystery of an entry.",
        "intention-editor": "Write your own intention and preview how it will look on your rosary.",
        prayers: "In Individual mysteries, choose the intro and pictures I\u2013V. When an SD pack is active, you see its pictures.",
        avg: "See which mysteries you pray most often and how long a rosary usually takes you."
      }
    },
    pl: {
      assistant: {
        "heading": "Skill Smart Rosary",
        "intro": "Smart Rosary ma w\u0142asny skill AI. Dodaj go do swojego asystenta, na przyk\u0142ad ChatGPT, Claude lub Google Gemini.",
        "access": "Dzi\u0119ki WebMCP w przegl\u0105darce asystent mo\u017Ce planowa\u0107 intencje, zmienia\u0107 ustawienia, wy\u015Bwietla\u0107 kopie na karcie SD i sterowa\u0107 r\xF3\u017Ca\u0144cem przyciskami lub dotykiem. Codex mo\u017Ce u\u017Cy\u0107 lokalnego mostu MCP. Ka\u017Cd\u0105 zmian\u0119 zatwierdzasz samodzielnie.",
        "preview": "Jak korzysta\u0107 ze skilla w ChatGPT",
        "illustration": "Przyk\u0142adowe widoki \xB7 Wygl\u0105d i ikona zale\u017C\u0105 od aplikacji.",
        "list": "W sekcji Skills sprawdzisz, czy Smart Rosary jest w\u0142\u0105czony.",
        "chat": "Wpisz @ na czacie i wybierz Smart Rosary, aby zada\u0107 pytanie.",
        "claude": "W\u0142\u0105cz Smart Rosary na li\u015Bcie umiej\u0119tno\u015Bci w Claude.",
        "gemini": "Wybierz zaimportowan\u0105 umiej\u0119tno\u015B\u0107 Smart Rosary w Gemini, aby zada\u0107 pytanie.",
        "download": "Pobierz skill (ZIP)",
        "link": "Instrukcja i przyk\u0142adowe pytania",
        "example": "Przyk\u0142ad rozmowy z AI",
        "question": "Napisz kr\xF3tk\u0105 intencj\u0119 za osoby samotne do drugiej tajemnicy radosnej, od 1 do 31 maja 2027.",
        "title": "Za osoby samotne",
        "answer": "Maryjo, tak jak odwiedzi\u0142a\u015B El\u017Cbiet\u0119, pom\xF3\u017C nam dzi\u015B wyj\u015B\u0107 do kogo\u015B, kto t\u0119skni za blisko\u015Bci\u0105.",
        "part": "Radosne \xB7 II",
        "period": "1\u201331 maja 2027"
      },
      title: "Tw\xF3j r\xF3\u017Caniec w przegl\u0105darce",
      body: "Po\u0142\u0105cz si\u0119 przez Bluetooth lub, w obs\u0142ugiwanych modelach, przez USB na komputerze. Na ekranie r\xF3\u017Ca\u0144ca dotknij \u201EZezw\xF3l\u201D po lewej stronie. U\u017Cyj Chrome na komputerze lub Androidzie albo Bluefy na iPhonie lub iPadzie. Po zatwierdzeniu po\u0142\u0105czenia Bluetooth na obs\u0142ugiwanych modelach z oprogramowaniem od 2.19 mo\u017Cesz zarz\u0105dza\u0107 r\xF3\u017Ca\u0144cem przez Wi-Fi.",
      open: "Otw\xF3rz panel",
      controls: ["Wstecz", "Dalej", "Pauza", "Odtw\xF3rz"],
      slides: {
        "home": "Na ekranie g\u0142\xF3wnym otw\xF3rz sw\xF3j r\xF3\u017Caniec i sprawd\u017A liczb\u0119 odm\xF3wionych dziesi\u0105tek.",
        "remote": "Steruj r\xF3\u017Ca\u0144cem z telefonu za pomoc\u0105 panelu dotykowego lub strza\u0142ek.",
        "intentions-editor": "Zapisz w\u0142asn\u0105 intencj\u0119 modlitewn\u0105 i edytuj jej tre\u015B\u0107 w telefonie.",
        "intention-schedule": "Wybierz okres lub wpisz daty r\u0119cznie. Wygas\u0142e intencje pozostaj\u0105 na li\u015Bcie z oznaczeniem.",
        "prayer-wallpapers": "Wybierz obraz dla ca\u0142ej cz\u0119\u015Bci r\xF3\u017Ca\u0144ca i osobne obrazy dla poszczeg\xF3lnych tajemnic.",
        "downloads": "Pomi\u0144 dodatkowe tre\u015Bci i pobierz je p\xF3\u017Aniej w sekcji \u201EAktualizacje i dane\u201D. Oprogramowanie pobiera si\u0119 osobno podczas instalacji.",
        "mystery-pack": "Zainstaluj pakiet na karcie SD. Cztery obrazy pocz\u0105tkowe wprowadzaj\u0105 w 20 tajemnic r\xF3\u017Ca\u0144ca.",
        "files": "Wyszukuj pliki w pami\u0119ci wewn\u0119trznej i na karcie SD oraz zarz\u0105dzaj obrazami.",
        "backup": "Utw\xF3rz kopi\u0119 zapasow\u0105 danych i w razie potrzeby przywr\xF3\u0107 poprzedni\u0105 kopi\u0119.",
        "connection": "Po\u0142\u0105cz si\u0119 przez Bluetooth lub wybierz wcze\u015Bniej sparowany r\xF3\u017Caniec.",
        "usb-connect": "Android \xB7 Na ekranie g\u0142\xF3wnym wybierz po\u0142\u0105czenie USB, r\xF3wnie\u017C wtedy, gdy dzia\u0142a Bluetooth. Po zatwierdzeniu na pasku stanu zobaczysz \u201EPo\u0142\u0105czono przez USB\u201D. Mo\u017Cesz od\u015Bwie\u017Cy\u0107 dane lub przes\u0142a\u0107 intencje, ustawienia i histori\u0119 przez kabel.",
        "usb-board": "Android \xB7 Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Tylko dla nowego urz\u0105dzenia. Wybierz orientacj\u0119 ekranu. Instalacja zast\u0105pi wszystkie dane wewn\u0119trzne. Do aktualizacji u\u017Cyj sekcji aktualizacji i danych.",
        history: "Sprawd\u017A w historii, kt\xF3re tajemnice rozwa\u017Casz w poszczeg\xF3lne dni.",
        device: "W podgl\u0105dzie na \u017Cywo zobaczysz, przy kt\xF3rym paciorku jeste\u015B.",
        statistics: "Por\xF3wnaj, ile czasu po\u015Bwi\u0119casz na modlitw\u0119 w kolejnych tygodniach.",
        photo: "Zr\xF3b zdj\u0119cie aparatem lub wybierz je z galerii telefonu i prze\u015Blij na r\xF3\u017Caniec jako tapet\u0119.",
        wallpaper: "Wyszukaj motywy w galerii i przesuwaj palcem po wybranych obrazach, zanim je wy\u015Blesz.",
        card: "Na urz\u0105dzeniu z kart\u0105 SD mo\u017Cesz w\u0142\u0105czy\u0107 wybrane obrazy, a reszt\u0119 pozostawi\u0107 w archiwum.",
        wifi: "Dotknij r\xF3\u017Ca\u0144ca, aby otworzy\u0107 podgl\u0105d na \u017Cywo. Na zgodnych urz\u0105dzeniach mo\u017Cesz tu tak\u017Ce w\u0142\u0105czy\u0107 Wi-Fi.",
        overview: "Sprawd\u017A stan baterii i \u015Bled\u017A przebieg modlitwy na \u017Cywo.",
        upload: "Wybierz plik z w\u0142asnym zdj\u0119ciem lub ustaw tapet\u0119 z galerii.",
        intentions: "Wybierz okres od dzi\u015B lub wpisz daty r\u0119cznie. W panelu wygas\u0142e intencje pozostaj\u0105 oznaczone i mo\u017Cna je edytowa\u0107. Mo\u017Cesz usun\u0105\u0107 kilka intencji naraz.",
        settings: "Ustaw jasno\u015B\u0107 ekranu, g\u0142o\u015Bno\u015B\u0107 i d\u017Awi\u0119ki powiadomie\u0144. Naci\u015Bnij \u25B6, aby pos\u0142ucha\u0107 wybranego motywu w przegl\u0105darce.",
        "history-editor": "Filtruj histori\u0119 i w razie potrzeby popraw dat\u0119, godzin\u0119 lub tajemnic\u0119 we wpisie.",
        "intention-editor": "Napisz w\u0142asn\u0105 intencj\u0119 i sprawd\u017A w podgl\u0105dzie, jak tekst b\u0119dzie wygl\u0105da\u0142 na r\xF3\u017Ca\u0144cu.",
        prayers: "W sekcji \u201EPoszczeg\xF3lne tajemnice\u201D wybierz obraz na wst\u0119p i obrazy I\u2013V. Po w\u0142\u0105czeniu pakietu SD zobaczysz jego obrazy.",
        avg: "Zobacz, kt\xF3re tajemnice rozwa\u017Casz najcz\u0119\u015Bciej i ile czasu \u015Brednio zajmuje Ci odm\xF3wienie r\xF3\u017Ca\u0144ca."
      }
    },
    fr: {
      assistant: {
        "heading": "Le Skill Smart Rosary",
        "intro": "Smart Rosary propose son propre skill IA. Ajoutez-le \xE0 votre assistant, par exemple ChatGPT, Claude ou Google Gemini.",
        "access": "Avec WebMCP dans le navigateur, votre assistant peut planifier des intentions, modifier les r\xE9glages, afficher les sauvegardes SD et utiliser les touches ou l\u2019\xE9cran tactile du chapelet. Une passerelle MCP locale est disponible pour Codex. Vous confirmez chaque modification.",
        "preview": "Utiliser le skill dans ChatGPT",
        "illustration": "Vues illustratives \xB7 La pr\xE9sentation et l\u2019ic\xF4ne varient selon l\u2019application.",
        "list": "Dans les comp\xE9tences, v\xE9rifiez que Smart Rosary est activ\xE9.",
        "chat": "Tapez @ dans la conversation et choisissez Smart Rosary pour poser votre question.",
        "claude": "Activez Smart Rosary dans la liste des comp\xE9tences de Claude.",
        "gemini": "S\xE9lectionnez la comp\xE9tence Smart Rosary import\xE9e dans Gemini pour poser votre question.",
        "download": "T\xE9l\xE9charger le skill (ZIP)",
        "link": "Installation et exemples de questions",
        "example": "Exemple de discussion avec l\u2019IA",
        "question": "R\xE9dige une courte intention pour les personnes seules, pour le deuxi\xE8me myst\xE8re joyeux, du 1er au 31 mai 2027.",
        "title": "Pour les personnes seules",
        "answer": "Marie, toi qui as rendu visite \xE0 \xC9lisabeth, aide-nous \xE0 aller aujourd\u2019hui vers quelqu\u2019un qui attend une pr\xE9sence.",
        "part": "Joyeux \xB7 II",
        "period": "1er\u201331 mai 2027"
      },
      title: "Votre chapelet dans le navigateur",
      body: "Connectez le chapelet en Bluetooth ou, sur les mod\xE8les compatibles, en USB sur ordinateur. Touchez \xAB Autoriser \xBB \xE0 gauche sur le chapelet. Utilisez Chrome sur ordinateur ou Android et Bluefy sur iPhone ou iPad. Apr\xE8s autorisation Bluetooth, vous pouvez aussi g\xE9rer le chapelet en Wi-Fi sur les mod\xE8les compatibles \xE0 partir du micrologiciel 2.19.",
      open: "Ouvrir le tableau de bord",
      controls: ["Pr\xE9c\xE9dent", "Suivant", "Pause", "Lecture"],
      slides: {
        "home": "Sur l\u2019\xE9cran d\u2019accueil, ouvrez votre chapelet et consultez le nombre de dizaines pri\xE9es.",
        "remote": "Pilotez le chapelet avec le pav\xE9 tactile ou les fl\xE8ches du t\xE9l\xE9phone.",
        "intentions-editor": "R\xE9digez une intention de pri\xE8re et modifiez son texte sur votre t\xE9l\xE9phone.",
        "intention-schedule": "Choisissez une dur\xE9e ou saisissez les dates. Les intentions expir\xE9es restent signal\xE9es.",
        "prayer-wallpapers": "Associez une image \xE0 un groupe de myst\xE8res et choisissez une image par dizaine.",
        "downloads": "Ignorez ces contenus et retrouvez-les dans Mises \xE0 jour et donn\xE9es. Le micrologiciel se t\xE9l\xE9charge s\xE9par\xE9ment \xE0 l\u2019installation.",
        "mystery-pack": "Installez le pack sur la carte SD. Quatre images d\u2019ouverture introduisent les 20 myst\xE8res du rosaire.",
        "files": "Recherchez des fichiers dans la m\xE9moire interne et sur la carte SD et g\xE9rez vos images.",
        "backup": "Sauvegardez vos donn\xE9es et choisissez une sauvegarde \xE0 restaurer si n\xE9cessaire.",
        "connection": "Connectez-vous par Bluetooth ou choisissez un chapelet d\xE9j\xE0 associ\xE9.",
        "usb-connect": "Android \xB7 Sur l\u2019\xE9cran d\u2019accueil, choisissez la connexion USB, m\xEAme si le Bluetooth est actif. Apr\xE8s autorisation, la barre d\u2019\xE9tat indique \xAB Connexion USB active \xBB. Actualisez les donn\xE9es ou transf\xE9rez les intentions, les r\xE9glages et l\u2019historique par c\xE2ble.",
        "usb-board": "Android \xB7 Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Pour un appareil neuf. Choisissez l\u2019orientation. Toutes les donn\xE9es internes seront remplac\xE9es. Pour un chapelet d\xE9j\xE0 configur\xE9, utilisez les mises \xE0 jour.",
        history: "Retrouvez dans l\u2019historique les myst\xE8res m\xE9dit\xE9s chaque jour.",
        device: "Suivez en direct le grain o\xF9 vous en \xEAtes.",
        statistics: "Comparez le temps consacr\xE9 \xE0 la pri\xE8re au fil des semaines.",
        photo: "Prenez une photo avec l\u2019appareil photo ou choisissez une image dans vos photos et envoyez-la au chapelet comme fond d\u2019\xE9cran.",
        wallpaper: "Parcourez la galerie et faites d\xE9filer votre s\xE9lection avant l\u2019envoi.",
        card: "Sur les appareils avec carte SD, activez les images de votre choix et gardez les autres dans les archives.",
        wifi: "Touchez le chapelet pour ouvrir la vue en direct. Sur les appareils compatibles, vous pouvez aussi activer le Wi-Fi ici.",
        overview: "V\xE9rifiez la batterie et suivez votre pri\xE8re en direct.",
        upload: "Choisissez un fichier pour envoyer votre propre photo ou s\xE9lectionnez une image de la galerie.",
        intentions: "Choisissez une dur\xE9e \xE0 partir d\u2019aujourd\u2019hui ou saisissez les dates. Les intentions expir\xE9es restent signal\xE9es et modifiables dans le tableau de bord. Vous pouvez supprimer plusieurs intentions \xE0 la fois.",
        settings: "R\xE9glez la luminosit\xE9 de l\u2019\xE9cran, le volume et les sons de notification. Appuyez sur \u25B6 pour \xE9couter le th\xE8me sonore choisi dans le navigateur.",
        "history-editor": "Filtrez l\u2019historique et rectifiez la date, l\u2019heure ou le myst\xE8re d\u2019une entr\xE9e.",
        "intention-editor": "R\xE9digez une intention et v\xE9rifiez son apparence sur l\u2019\xE9cran du chapelet gr\xE2ce \xE0 l\u2019aper\xE7u.",
        prayers: "Dans \xAB Myst\xE8res individuels \xBB, choisissez l\u2019image de d\xE9but puis les images I \xE0 V. Si le pack SD est actif, ses images s\u2019affichent.",
        avg: "D\xE9couvrez les myst\xE8res que vous m\xE9ditez le plus souvent et la dur\xE9e moyenne de votre chapelet."
      }
    },
    es: {
      assistant: {
        "heading": "El Skill de Smart Rosary",
        "intro": "Smart Rosary tiene su propio skill de IA. A\xF1\xE1delo a tu asistente, por ejemplo ChatGPT, Claude o Google Gemini.",
        "access": "Con WebMCP en el navegador, tu asistente puede programar intenciones, ajustar opciones, mostrar copias en la SD y usar los botones o la pantalla t\xE1ctil del rosario. Codex puede usar el puente MCP local. T\xFA confirmas cada cambio.",
        "preview": "C\xF3mo usar el skill en ChatGPT",
        "illustration": "Vistas de ejemplo \xB7 El dise\xF1o y el icono pueden variar seg\xFAn la aplicaci\xF3n.",
        "list": "En Habilidades puedes comprobar si Smart Rosary est\xE1 activo.",
        "chat": "Escribe @ en el chat y elige Smart Rosary para hacer tu pregunta.",
        "claude": "Activa Smart Rosary en la lista de habilidades de Claude.",
        "gemini": "Selecciona la habilidad Smart Rosary importada en Gemini para hacer tu pregunta.",
        "download": "Descargar el skill (ZIP)",
        "link": "Gu\xEDa de configuraci\xF3n y ejemplos",
        "example": "Ejemplo de conversaci\xF3n con IA",
        "question": "Redacta una intenci\xF3n breve por las personas que se sienten solas para el segundo misterio gozoso, del 1 al 31 de mayo de 2027.",
        "title": "Por las personas que est\xE1n solas",
        "answer": "Mar\xEDa, as\xED como visitaste a Isabel, ay\xFAdanos hoy a acercarnos a alguien que anhela compa\xF1\xEDa.",
        "part": "Gozosos \xB7 II",
        "period": "1\u201331 de mayo de 2027"
      },
      title: "Tu rosario en el navegador",
      body: "Conecta el rosario por Bluetooth o, en modelos compatibles, por USB desde el ordenador. Toca \xABPermitir\xBB a la izquierda en el rosario. Usa Chrome en el ordenador o en Android y Bluefy en el iPhone o el iPad. Tras autorizar Bluetooth, puedes gestionar el rosario por Wi-Fi en modelos compatibles a partir del firmware 2.19.",
      open: "Abrir el panel",
      controls: ["Anterior", "Siguiente", "Pausa", "Reproducir"],
      slides: {
        "home": "Abre tu rosario en la pantalla de inicio y consulta cu\xE1ntas decenas has rezado.",
        "remote": "Controla el rosario desde el m\xF3vil con el panel t\xE1ctil o las flechas.",
        "intentions-editor": "Escribe una intenci\xF3n de oraci\xF3n y edita el texto desde el m\xF3vil.",
        "intention-schedule": "Elige una duraci\xF3n o introduce las fechas. Las intenciones vencidas siguen marcadas.",
        "prayer-wallpapers": "Asigna una imagen a un grupo de misterios y elige otras para cada decena.",
        "downloads": "Omite el contenido opcional y desc\xE1rgalo cuando lo necesites en Actualizaciones y datos. El firmware se descarga por separado al instalarlo.",
        "mystery-pack": "Instala el paquete en la tarjeta SD. Cuatro im\xE1genes iniciales presentan los 20 misterios del rosario.",
        "files": "Busca archivos en la memoria interna y en la tarjeta SD y gestiona tus im\xE1genes.",
        "backup": "Crea una copia de seguridad y elige una copia anterior para restaurar tus datos.",
        "connection": "Con\xE9ctate por Bluetooth o elige un rosario que ya hayas vinculado.",
        "usb-connect": "Android \xB7 En la pantalla de inicio elige la conexi\xF3n USB, incluso si tienes Bluetooth activo. Tras confirmarla, la barra de estado muestra \xABConectado por USB\xBB. Actualiza los datos o transfiere intenciones, ajustes e historial por cable.",
        "usb-board": "Android \xB7 Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Solo para un dispositivo nuevo. Elige la orientaci\xF3n. Se sustituir\xE1n todos los datos internos. Para un rosario ya configurado, usa las actualizaciones.",
        history: "Consulta en el historial qu\xE9 misterios has rezado cada d\xEDa.",
        device: "Sigue en directo la cuenta del rosario en la que est\xE1s.",
        statistics: "Compara el tiempo que has dedicado a la oraci\xF3n en las \xFAltimas semanas.",
        photo: "Haz una foto con la c\xE1mara o elige una de tus fotos y s\xFAbela al rosario como fondo de pantalla.",
        wallpaper: "Busca en la galer\xEDa y desliza el dedo para revisar las im\xE1genes seleccionadas antes de enviarlas.",
        card: "En dispositivos con tarjeta SD puedes activar algunas im\xE1genes y dejar las dem\xE1s en el archivo.",
        wifi: "Toca el rosario para abrir la vista en directo. En dispositivos compatibles tambi\xE9n puedes activar la wifi aqu\xED.",
        overview: "Comprueba la bater\xEDa y sigue tu oraci\xF3n en directo.",
        upload: "Selecciona un archivo para subir tu propia foto o elige una imagen de la galer\xEDa.",
        intentions: "Elige una duraci\xF3n desde hoy o introduce las fechas a mano. Las intenciones vencidas siguen marcadas y editables en el panel. Puedes eliminar varias intenciones a la vez.",
        settings: "Ajusta el brillo de la pantalla, el volumen y los sonidos de aviso. Pulsa \u25B6 para escuchar el tema elegido en el navegador.",
        "history-editor": "Filtra el historial y corrige la fecha, la hora o el misterio de una entrada.",
        "intention-editor": "Escribe tu propia intenci\xF3n y comprueba en la vista previa c\xF3mo se ver\xE1 en el rosario.",
        prayers: "En \xABMisterios individuales\xBB, elige la imagen de inicio y las im\xE1genes I\u2013V. Si el paquete SD est\xE1 activo, ver\xE1s sus im\xE1genes.",
        avg: "Descubre qu\xE9 misterios rezas con m\xE1s frecuencia y cu\xE1nto tardas de media en rezar el rosario."
      }
    },
    pt: {
      assistant: {
        "heading": "O Skill do Smart Rosary",
        "intro": "O Smart Rosary tem o seu pr\xF3prio skill de IA. Adiciona-o ao teu assistente, como o ChatGPT, o Claude ou o Google Gemini.",
        "access": "Com WebMCP no navegador, o assistente pode agendar inten\xE7\xF5es, ajustar defini\xE7\xF5es, mostrar c\xF3pias no cart\xE3o SD e usar os bot\xF5es ou o ecr\xE3 t\xE1til do ter\xE7o. O Codex pode usar a ponte MCP local. Confirmas cada altera\xE7\xE3o.",
        "preview": "Como usar o skill no ChatGPT",
        "illustration": "Exemplos ilustrativos \xB7 O aspeto e o \xEDcone podem variar conforme a aplica\xE7\xE3o.",
        "list": "Em Compet\xEAncias, verifica se o Smart Rosary est\xE1 ativo.",
        "chat": "Escreve @ na conversa e seleciona Smart Rosary para fazeres a tua pergunta.",
        "claude": "Ativa o Smart Rosary na lista de compet\xEAncias do Claude.",
        "gemini": "Seleciona a compet\xEAncia Smart Rosary importada no Gemini para fazeres a tua pergunta.",
        "download": "Descarregar o skill (ZIP)",
        "link": "Configura\xE7\xE3o e exemplos de perguntas",
        "example": "Exemplo de conversa com IA",
        "question": "Escreve uma inten\xE7\xE3o breve pelas pessoas que se sentem s\xF3s, para o segundo mist\xE9rio gozoso, de 1 a 31 de maio de 2027.",
        "title": "Pelas pessoas que est\xE3o s\xF3s",
        "answer": "Maria, tal como visitaste Isabel, ajuda-nos hoje a ir ao encontro de algu\xE9m que anseia por companhia.",
        "part": "Gozosos \xB7 II",
        "period": "1\u201331 de maio de 2027"
      },
      title: "O seu ter\xE7o no navegador",
      body: "Ligue o ter\xE7o por Bluetooth ou, nos modelos compat\xEDveis, por USB no computador. Toque em \xABPermitir\xBB \xE0 esquerda no ecr\xE3 do ter\xE7o. Use o Chrome no computador ou em Android e o Bluefy no iPhone ou iPad. Ap\xF3s autorizar o Bluetooth, pode gerir o ter\xE7o por Wi-Fi nos modelos compat\xEDveis com firmware 2.19 ou posterior.",
      open: "Abrir o painel",
      controls: ["Anterior", "Seguinte", "Pausa", "Reproduzir"],
      slides: {
        "home": "Abra o ter\xE7o no ecr\xE3 inicial e veja quantas dezenas j\xE1 rezou.",
        "remote": "Controle o ter\xE7o com o painel t\xE1til ou as setas do telem\xF3vel.",
        "intentions-editor": "Escreva uma inten\xE7\xE3o de ora\xE7\xE3o e edite o texto no telem\xF3vel.",
        "intention-schedule": "Escolha uma dura\xE7\xE3o ou introduza as datas. As inten\xE7\xF5es expiradas ficam assinaladas.",
        "prayer-wallpapers": "Associe uma imagem a um grupo de mist\xE9rios e escolha outras para cada dezena.",
        "downloads": "Ignora os conte\xFAdos opcionais e transfere-os mais tarde em Atualiza\xE7\xF5es e dados. O firmware \xE9 transferido \xE0 parte durante a instala\xE7\xE3o.",
        "mystery-pack": "Instale o pacote no cart\xE3o SD. Quatro imagens iniciais apresentam os 20 mist\xE9rios do ros\xE1rio.",
        "files": "Pesquise ficheiros na mem\xF3ria interna e no cart\xE3o SD e fa\xE7a a gest\xE3o das suas imagens.",
        "backup": "Crie uma c\xF3pia de seguran\xE7a e escolha uma c\xF3pia anterior para restaurar os dados.",
        "connection": "Ligue-se por Bluetooth ou escolha um ter\xE7o j\xE1 emparelhado.",
        "usb-connect": "Android \xB7 No ecr\xE3 inicial escolhe a liga\xE7\xE3o USB, mesmo com Bluetooth ativo. Ap\xF3s a confirma\xE7\xE3o, a barra de estado mostra \xABLiga\xE7\xE3o USB ativa\xBB. Atualiza os dados ou transfere inten\xE7\xF5es, defini\xE7\xF5es e hist\xF3rico pelo cabo.",
        "usb-board": "Android \xB7 Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Apenas para um dispositivo novo. Escolha a orienta\xE7\xE3o. Todos os dados internos ser\xE3o substitu\xEDdos. Para um ros\xE1rio j\xE1 configurado, utilize as atualiza\xE7\xF5es.",
        history: "Consulte no hist\xF3rico os mist\xE9rios que rezou em cada dia.",
        device: "Acompanhe em direto em que conta do ter\xE7o est\xE1.",
        statistics: "Compare o tempo que dedicou \xE0 ora\xE7\xE3o nas \xFAltimas semanas.",
        photo: "Tire uma fotografia com a c\xE2mara ou escolha uma das suas fotografias e envie-a para o ter\xE7o como fundo de ecr\xE3.",
        wallpaper: "Pesquise na galeria e deslize o dedo para rever as imagens selecionadas antes de as enviar.",
        card: "Nos dispositivos com cart\xE3o SD, ative as imagens que quiser e guarde as outras no arquivo.",
        wifi: "Toque no ter\xE7o para abrir a vista em direto. Nos dispositivos compat\xEDveis tamb\xE9m pode ativar o Wi-Fi aqui.",
        overview: "Verifique a bateria e acompanhe a ora\xE7\xE3o em direto.",
        upload: "Selecione um ficheiro para enviar uma fotografia sua ou escolha uma imagem da galeria.",
        intentions: "Escolha uma dura\xE7\xE3o a partir de hoje ou introduza as datas \xE0 m\xE3o. As inten\xE7\xF5es expiradas continuam assinaladas e edit\xE1veis no painel. Pode eliminar v\xE1rias inten\xE7\xF5es de uma vez.",
        settings: "Ajuste o brilho do ecr\xE3, o volume e os sons de aviso. Prima \u25B6 para ouvir o tema escolhido no navegador.",
        "history-editor": "Filtre o hist\xF3rico e corrija a data, a hora ou o mist\xE9rio de um registo.",
        "intention-editor": "Escreva a sua inten\xE7\xE3o e veja na pr\xE9-visualiza\xE7\xE3o como ficar\xE1 no ecr\xE3 do ter\xE7o.",
        prayers: "Em \xABMist\xE9rios individuais\xBB, escolha a imagem de in\xEDcio e as imagens I a V. Se o pacote SD estiver ativo, ver\xE1 as imagens do pacote.",
        avg: "Descubra que mist\xE9rios reza com mais frequ\xEAncia e quanto tempo demora, em m\xE9dia, a rezar o ter\xE7o."
      }
    }
  };
  function featureTours(dialog) {
    assistantExamples(copy5);
    const zoom = dialog.querySelector("img");
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let active;
    function show(image) {
      zoom.src = image.src;
      zoom.alt = image.alt;
      dialog.setAttribute("aria-label", image.alt);
    }
    dialog.onclick = () => dialog.close();
    dialog.onclose = () => {
      active = void 0;
    };
    for (const root of document.querySelectorAll(".sr-tour")) {
      let schedule2 = function() {
        window.clearTimeout(timer);
        if (!visible || paused || document.hidden || dialog.open || root.querySelector(".sr-frames:focus-within")) return;
        timer = window.setTimeout(() => step(1), 8e3);
      }, load2 = function(i) {
        const { view: view2, img } = cards2[i];
        const mode = document.documentElement.dataset.srTheme === "dark" ? "dark" : "light";
        const src = isRosary ? ready.has(lang) ? portraitUrl(lang, view2, published) : "design/rosary/" + lang + "-" + view2 + ".webp" : "design/" + (isHome ? "automations" : isApp ? "companion" : "dashboard") + "/" + lang + "-" + mode + "-" + view2 + ".webp";
        if (img.getAttribute("src") !== src) img.src = src;
        img.alt = label(view2);
        return img;
      }, preloadNext2 = function() {
        if (!visible || paused || document.hidden) return;
        for (const i of trio(wrap(index + 1), views2.length)) {
          if (cards2[i].button.inert) load2(i).loading = "eager";
        }
      }, render2 = function() {
        const t = copy5[lang];
        const [prev, forward, pause, resume] = t.controls;
        if (isRosary) {
          const device = deviceCopy();
          document.querySelector("#rosary-heading").textContent = device.title;
          document.querySelector("#rosary-copy").textContent = device.body;
          const link = document.querySelector("#rosary-action");
          link.textContent = device.open;
          link.search = "?lang=" + lang + "&device=esp32-s3-touch-amoled-1-8-portrait";
        } else if (isHome) {
          const words = home();
          const separator = lang === "fr" ? "\u202F: " : ": ";
          document.querySelector("#automation-title").textContent = words[5] + separator + words[6 + 2 * index];
          document.querySelector("#automation-copy").textContent = words[7 + 2 * index];
          const element2 = document.querySelector("#automation-link");
          element2.href = "https://drlechk.github.io/smartrosary-ha/" + lang + ".html#" + examples2[index];
          element2.textContent = words[12];
        } else if (!isApp) {
          document.querySelector("#dashboard-heading").textContent = t.title;
          document.querySelector("#dashboard-copy").textContent = t.body;
          document.querySelector("#dashboard-action").textContent = t.open;
        }
        play.textContent = paused ? "\u25B6" : "\u2161";
        for (const [button, label2] of [[back, prev], [next, forward], [play, paused ? resume : pause]]) {
          button.title = label2;
          button.setAttribute("aria-label", label2);
        }
        caption.setAttribute("aria-live", paused ? "polite" : "off");
        caption.textContent = label(views2[index]);
        counter.textContent = index + 1 + " / " + views2.length;
        const positions = trio(index, views2.length);
        cards2.forEach(({ button }, i) => {
          const slot = ["center", "left", "right"][positions.indexOf(i)] ?? "back";
          if (slot !== "back") {
            const img = load2(i);
            if (active === img && dialog.open) show(img);
          }
          if (slot === "back") {
            const ahead = wrap(i - index);
            button.dataset.wing = ahead <= views2.length / 2 ? "right" : "left";
          }
          button.dataset.slot = slot;
          button.inert = slot === "back";
          button.setAttribute("aria-current", String(slot === "center"));
        });
        preloadNext2();
        schedule2();
      }, refresh2 = function() {
        ++generation;
        requested = index;
        render2();
      };
      var schedule = schedule2, load = load2, preloadNext = preloadNext2, render = render2, refresh = refresh2;
      const isApp = root.id === "app-tour";
      const isRosary = root.id === "rosary-tour";
      const isHome = root.id === "automation-tour";
      const examples2 = ["light", "reminder", "battery"];
      const views2 = isHome ? examples2 : isRosary ? rosaryScreens : !isApp ? dashboard : root.classList.contains("app-gallery") ? companionViews : app;
      const frames = root.querySelector(".sr-frames");
      const initial = frames.querySelectorAll("button");
      const first = trio(0, views2.length);
      const cards2 = views2.map((view2, i) => {
        const button = initial[first.indexOf(i)] ?? document.createElement("button");
        if (!button.parentElement) {
          button.type = "button";
          button.dataset.slot = "back";
          button.append(new Image());
          frames.append(button);
        }
        const img = button.querySelector("img");
        return { view: view2, button, img };
      });
      const caption = root.querySelector(".sr-tour-caption");
      const counter = root.querySelector("output");
      const back = root.querySelector("[data-back]");
      const play = root.querySelector("[data-play]");
      const next = root.querySelector("[data-next]");
      let index = 0;
      let requested = 0;
      let generation = 0;
      let lang = "en";
      let published = "";
      let nearTour = false;
      const ready = /* @__PURE__ */ new Set();
      const pendingSets = /* @__PURE__ */ new Set();
      async function preparePortraits(language) {
        if (!published || !nearTour || ready.has(language) || pendingSets.has(language)) return;
        pendingSets.add(language);
        try {
          await Promise.all(rosaryScreens.map(async (view2) => {
            const image = new Image();
            image.src = portraitUrl(language, view2, published);
            await image.decode();
            if (image.naturalWidth !== 368 || image.naturalHeight !== 448) throw Error(view2);
          }));
          ready.add(language);
          if (lang === language) refresh2();
        } catch {
        } finally {
          pendingSets.delete(language);
        }
      }
      let visible = false;
      let paused = !!reduced?.matches;
      let timer;
      const wrap = (i) => (i + views2.length) % views2.length;
      const deviceCopy = () => rosaryCopy[lang] ?? rosaryCopy.en;
      const home = () => automationCopy[lang] ?? automationCopy.en;
      const label = (view2) => {
        const t = home();
        return { ...copy5[lang].slides, ...deviceCopy().slides, light: t[6], reminder: t[8], battery: t[10] }[view2];
      };
      async function step(delta) {
        window.clearTimeout(timer);
        const token = ++generation;
        const target = requested = wrap(requested + delta);
        const pending2 = trio(target, views2.length).map(load2).filter((img) => !img.complete && img.decode);
        if (pending2.length) {
          await Promise.all(pending2.map((img) => {
            img.loading = "eager";
            return img.decode().catch(() => void 0);
          }));
        }
        if (token !== generation) return;
        index = target;
        render2();
        if (!reduced?.matches) {
          caption.getAnimations?.().forEach((animation) => animation.cancel());
          caption.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 480, easing: "ease" });
        }
      }
      back.onclick = () => step(-1);
      next.onclick = () => step(1);
      play.onclick = () => {
        paused = !paused;
        refresh2();
      };
      root.onkeydown = (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        step(e.key === "ArrowLeft" ? -1 : 1);
      };
      let start;
      root.addEventListener("touchstart", (e) => {
        start = e.touches.length === 1 ? e.touches[0] : void 0;
      }, { passive: true });
      root.addEventListener("touchend", (e) => {
        const end = e.changedTouches[0];
        if (!start || !end) return;
        const dx = end.clientX - start.clientX;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.5) step(dx < 0 ? 1 : -1);
        start = void 0;
      }, { passive: true });
      cards2.forEach(({ img, button }) => {
        button.onclick = () => {
          ++generation;
          requested = index;
          active = img;
          dialog.classList.toggle("sr-wide", !isApp && !isRosary);
          dialog.classList.toggle("sr-device-zoom", isRosary);
          show(img);
          dialog.showModal();
          schedule2();
        };
      });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(([entry]) => {
          visible = !!entry?.isIntersecting;
          preloadNext2();
          schedule2();
        }).observe(root);
      }
      root.addEventListener("focusin", schedule2);
      root.addEventListener("focusout", () => queueMicrotask(schedule2));
      dialog.addEventListener("close", schedule2);
      document.addEventListener("visibilitychange", schedule2);
      document.addEventListener("sr-theme", refresh2);
      reduced?.addEventListener?.("change", () => {
        paused = !!reduced.matches;
        refresh2();
      });
      translated((value) => {
        lang = copy5[value] ? value : "en";
        refresh2();
        if (isRosary) void preparePortraits(lang);
      });
      if (isRosary && location.origin === "https://drlechk.github.io" && typeof window.fetch === "function") {
        const label2 = document.querySelector("#rosary-version");
        if (!label2) continue;
        void publishedVersion().then((version) => {
          if (!version) return;
          label2.textContent = published = version;
          void preparePortraits(lang);
        });
        if ("IntersectionObserver" in window) {
          const observer = new IntersectionObserver((entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;
            observer.disconnect();
            nearTour = true;
            void preparePortraits(lang);
          }, { rootMargin: "600px" });
          observer.observe(root);
        } else nearTour = true;
      }
    }
  }

  // src/companion.ts
  var views = ["home", "device", "history", "statistics"];
  var captions = {
    de: ["Verwalte deinen Smart Rosary auf dem Smartphone", "Verfolge dein Gebet live, plane deine Gebetsanliegen und sieh dir deinen Gebetsverlauf und deine Statistiken an. W\xE4hle Hintergrundbilder aus der Galerie oder \xFCbertrage eigene Fotos. Verbinde dich per Bluetooth, bei unterst\xFCtzten Modellen auch per WLAN oder unter Android per USB.", "Waveshare AMOLED 1.8 V2 \xB7 Live-Ansicht im Hochformat", "Gebetsverlauf", "Statistik", "Vorschau schlie\xDFen"],
    en: ["Manage your Smart Rosary on your smartphone", "Follow your prayer live, schedule intentions and review your prayer history and statistics. Choose wallpapers from the gallery or upload your own photos. Connect via Bluetooth or, on supported models, via Wi-Fi or USB on Android.", "Waveshare AMOLED 1.8 V2 \xB7 Portrait live view", "Prayer history", "Statistics", "Close preview"],
    pl: ["Zarz\u0105dzaj Smart Rosary na smartfonie", "\u015Aled\u017A modlitw\u0119 na \u017Cywo, planuj intencje i przegl\u0105daj histori\u0119 oraz statystyki modlitwy. Wybieraj tapety z galerii lub przesy\u0142aj w\u0142asne zdj\u0119cia. Po\u0142\u0105cz si\u0119 przez Bluetooth, a w obs\u0142ugiwanych modelach tak\u017Ce przez Wi-Fi lub przez USB na Androidzie.", "Waveshare AMOLED 1.8 V2 \xB7 Podgl\u0105d na \u017Cywo w pionie", "Historia modlitwy", "Statystyki", "Zamknij podgl\u0105d"],
    fr: ["G\xE9rez votre Smart Rosary depuis votre smartphone", "Suivez votre pri\xE8re en direct, planifiez vos intentions et consultez votre historique de pri\xE8re et vos statistiques. Choisissez des fonds d\u2019\xE9cran dans la galerie ou envoyez vos propres photos. Connectez-vous par Bluetooth ou, sur les mod\xE8les compatibles, par Wi-Fi ou par USB sous Android.", "Waveshare AMOLED 1.8 V2 \xB7 Vue en direct au format portrait", "Historique de pri\xE8re", "Statistiques", "Fermer l\u2019aper\xE7u"],
    es: ["Gestiona tu Smart Rosary desde el m\xF3vil", "Sigue tu oraci\xF3n en directo, programa tus intenciones y consulta el historial y las estad\xEDsticas de oraci\xF3n. Elige fondos de pantalla de la galer\xEDa o sube tus propias fotos. Con\xE9ctate por Bluetooth y, en modelos compatibles, tambi\xE9n por Wi-Fi o por USB en Android.", "Waveshare AMOLED 1.8 V2 \xB7 Vista en directo en vertical", "Historial de oraci\xF3n", "Estad\xEDsticas", "Cerrar vista previa"],
    pt: ["Gira o seu Smart Rosary no telem\xF3vel", "Acompanhe a ora\xE7\xE3o em direto, programe inten\xE7\xF5es e consulte o hist\xF3rico e as estat\xEDsticas de ora\xE7\xE3o. Escolha imagens de fundo da galeria ou envie as suas fotografias. Ligue-se por Bluetooth e, nos modelos compat\xEDveis, tamb\xE9m por Wi-Fi ou por USB no Android.", "Waveshare AMOLED 1.8 V2 \xB7 Vista em direto na vertical", "Hist\xF3rico de ora\xE7\xE3o", "Estat\xEDsticas", "Fechar pr\xE9-visualiza\xE7\xE3o"]
  };
  function companion() {
    const dialog = document.querySelector("#app-preview");
    if (!dialog) return;
    if (document.querySelector("#app-tour")) {
      translated((lang) => {
        const labels3 = captions[lang] ?? captions.en;
        const heading = document.querySelector("#app-heading");
        const description = document.querySelector("#app-description");
        if (heading) heading.textContent = labels3[0];
        if (description) description.textContent = labels3[1];
        dialog.querySelector("button").setAttribute("aria-label", labels3[5]);
      });
      featureTours(dialog);
      return;
    }
    const preview = dialog.querySelector("img");
    const images = document.querySelectorAll(".sr-phones img");
    const defaults = images.length === 3 ? views.slice(1) : views;
    const gallery = Array.from(images, (image, index) => ({
      image,
      view: views.find((key) => key === image.dataset.view) ?? defaults[index] ?? "device"
    }));
    let language = "en";
    let active;
    function show(image) {
      preview.src = image.src;
      preview.alt = image.alt;
      dialog.setAttribute("aria-label", image.alt);
    }
    images.forEach((image) => {
      image.parentElement.onclick = () => {
        active = image;
        show(image);
        dialog.showModal();
      };
    });
    dialog.onclick = () => dialog.close();
    translated((lang) => {
      const labels3 = captions[lang] ?? captions.en;
      const heading = document.querySelector("#app-heading");
      const description = document.querySelector("#app-description");
      if (heading) heading.textContent = labels3[0];
      if (description) description.textContent = labels3[1];
      const home = { de: "Startseite", en: "Home", pl: "Ekran g\u0142\xF3wny", fr: "Accueil", es: "Inicio", pt: "In\xEDcio", it: "Home", la: "Home" };
      const alts = { home: home[lang], device: labels3[2], history: labels3[3], statistics: labels3[4] };
      dialog.querySelector("button").setAttribute("aria-label", labels3[5]);
      language = captions[lang] ? lang : "en";
      gallery.forEach(({ image, view: view2 }) => {
        image.alt = alts[view2];
      });
      refresh();
    });
    function refresh() {
      const mode = document.documentElement.dataset.srTheme === "dark" ? "dark" : "light";
      gallery.forEach(({ image, view: view2 }) => {
        const file = `design/companion/${language}-${mode}-${view2}.webp`;
        if (image.getAttribute("src") !== file) image.src = file;
      });
      if (active && dialog?.open) show(active);
    }
    document.addEventListener("sr-theme", refresh);
  }

  // src/language-links.ts
  function localizeLinks() {
    const root = document.documentElement;
    const lang = root.lang.split("-")[0];
    if (!lang || !/^(de|en|pl|es|fr|pt|it|la)$/.test(lang)) return;
    for (const anchor of document.querySelectorAll("a[href]:not([download])")) {
      if (anchor.hreflang) {
        if (anchor.hreflang === lang) anchor.setAttribute("aria-current", "page");
        else anchor.removeAttribute("aria-current");
        continue;
      }
      if (anchor.getAttribute("href")?.startsWith("#")) continue;
      const url = new URL(anchor.href, location.href);
      const app2 = url.pathname.match(/^\/(smartrosary-desktop-app|smartrosary-ha)\/(?:[a-z]{2}\.html)?$/);
      if (url.origin === "https://drlechk.github.io" && app2) {
        const language = lang === "it" || lang === "la" ? "en" : lang;
        url.pathname = "/" + app2[1] + "/" + language + ".html";
        url.searchParams.delete("lang");
        if (anchor.href !== url.href) anchor.href = url.href;
        continue;
      }
      const published = url.hostname === "drlechk.github.io" && /^\/smartrosary(?:-(?:dashboard|web-installer|howto|history-editor|intentions(?:-editor)?|audio))?\//.test(url.pathname);
      const local2 = root.dataset.site === "landing-page" && url.origin === location.origin;
      if (!(published || local2) || !/(?:\/|\.html)$/.test(url.pathname)) continue;
      const page = url.pathname.match(/^\/smartrosary\/(?:(app|privacy|about)(?:-[a-z]{2})?\.html|[a-z]{2}\.html)?$/);
      if (published && /\/smartrosary-howto\/howto\/(?:guide|companion|dashboard)-[a-z]{2}\.html$/.test(url.pathname)) {
        url.pathname = url.pathname.replace(/-[a-z]{2}\.html$/, "-" + lang + ".html");
        url.searchParams.delete("lang");
      } else if (published && page && root.dataset.locale) {
        url.pathname = "/smartrosary/" + (page[1] ? page[1] + "-" : "") + lang + ".html";
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set(url.pathname.includes("/smartrosary-audio/") ? "ui" : "lang", lang);
      }
      if (anchor.href !== url.href) anchor.href = url.href;
    }
    const current = new URL(location.href);
    const parameter = root.dataset.site === "audio" ? "ui" : "lang";
    if (root.dataset.locale) {
      const alt = document.querySelector('link[hreflang="' + lang + '"]');
      if (alt) {
        current.pathname = current.pathname.replace(/[^/]+$/, new URL(alt.href).pathname.split("/").pop());
        current.searchParams.delete("lang");
        if (current.href !== location.href) {
          try {
            history.replaceState(history.state, "", current);
          } catch {
          }
        }
        const canonical = document.querySelector('link[rel="canonical"]');
        if (canonical) canonical.href = alt.href;
      }
    } else if (current.searchParams.has(parameter) && current.searchParams.get(parameter) !== lang) {
      current.searchParams.set(parameter, lang);
      try {
        history.replaceState(history.state, "", current);
      } catch {
      }
    }
  }
  window.addEventListener("DOMContentLoaded", () => setTimeout(() => {
    new MutationObserver(localizeLinks).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    localizeLinks();
  }, 0));
  window.addEventListener("pageshow", localizeLinks);

  // src/mobile-menu.ts
  function mobileMenu(nav, tools) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sr-burger";
    button.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 5h18M3 12h18M3 19h18"/></svg>';
    nav.id = "sr-navigation";
    nav.classList.add("sr-menu");
    button.setAttribute("aria-controls", nav.id);
    tools.append(button);
    function toggle(open) {
      button.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("sr-open", open);
    }
    toggle(false);
    translated((lang) => {
      button.setAttribute("aria-label", lang === "de" ? "Men\xFC" : lang === "es" ? "Men\xFA" : "Menu");
    });
    button.addEventListener("click", () => toggle(!nav.classList.contains("sr-open")));
    document.addEventListener("click", (e) => {
      if (!(e.target instanceof Element) || button.contains(e.target)) return;
      if (nav.contains(e.target) && e.target.closest("a")) button.focus({ preventScroll: true });
      toggle(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("sr-open")) {
        toggle(false);
        button.focus();
      }
    });
    document.addEventListener("focusin", (e) => {
      if (e.target instanceof Element && !nav.contains(e.target) && !button.contains(e.target)) toggle(false);
    });
  }

  // src/main.ts
  function updateKeywords(lang) {
    if (!document.documentElement.dataset.locale || lang === "it" || lang === "la") return;
    const meta = document.querySelector("meta[name=keywords]");
    if (!meta || meta.content === keywords_default[lang]) return;
    meta.content = keywords_default[lang];
    const schema = document.querySelector('script[type="application/ld+json"]');
    if (schema?.textContent) {
      const data = JSON.parse(schema.textContent);
      data.keywords = meta.content;
      schema.textContent = JSON.stringify(data);
    }
  }
  var product = {
    de: [
      "Smart Rosary ist ein digitaler Rosenkranz f\xFCr unterwegs. W\xE4hle ein Geheimnis und gehe mit jedem Tastendruck eine Perle weiter. Dein Smartphone kann in der Tasche bleiben.",
      "Wie funktioniert ein elektronischer Rosenkranz?",
      "Den Faden behalten",
      "Ob freudenreiche, lichtreiche, schmerzhafte oder glorreiche Geheimnisse \u2013 das Display zeigt dir die aktuelle Perle. Nach einer Pause kannst du dort weiterbeten.",
      "So betest du den Rosenkranz",
      "F\xFCr jemanden beten",
      "Hinterlege ein pers\xF6nliches Anliegen oder lade einen gemeinsamen Gebetsplan. Mit einem Startdatum erscheint das passende Anliegen zur richtigen Zeit.",
      "Anliegen entdecken",
      "Eine Stimme, die begleitet",
      "Auf Ger\xE4ten mit Lautsprecher spricht eine Stimme das Vaterunser und das Ave Maria vor. Beim Wechselgebet bleibt Zeit f\xFCr deine Antwort.",
      "Stimmen anh\xF6ren",
      "Einrichten und verwalten",
      "Zum Ger\xE4tehandbuch"
    ],
    en: [
      "Smart Rosary is a digital rosary that fits in your hand. Choose a mystery and press the button to move one bead at a time. Your phone can stay in your pocket.",
      "How does an electronic rosary work?",
      "Keep your place",
      "Choose the Joyful, Luminous, Sorrowful or Glorious Mysteries. The display shows the current bead so you can pick up where you left off after a pause.",
      "How to pray the Rosary",
      "Pray for someone",
      "Add a personal intention or load a shared prayer plan. A start date brings each intention to the screen at the right time.",
      "Explore intentions",
      "A voice to pray with",
      "On models with a speaker, listen to the Our Father and Hail Mary. In call and response mode, the voice pauses for your reply.",
      "Listen to voices",
      "Set up and manage",
      "Open the device manual"
    ],
    pl: [
      "Smart Rosary to cyfrowy r\xF3\u017Caniec, kt\xF3ry mie\u015Bci si\u0119 w d\u0142oni. Wybierz tajemnic\u0119 i przechod\u017A do kolejnych paciork\xF3w jednym naci\u015Bni\u0119ciem przycisku. Telefon mo\u017Ce zosta\u0107 w kieszeni.",
      "Jak dzia\u0142a r\xF3\u017Caniec elektroniczny?",
      "Nie zgub miejsca",
      "Wybierz tajemnice radosne, \u015Bwiat\u0142a, bolesne lub chwalebne. Ekran wskazuje bie\u017C\u0105cy paciorek, wi\u0119c po przerwie mo\u017Cesz wr\xF3ci\u0107 do modlitwy w tym samym miejscu.",
      "Jak odmawia\u0107 r\xF3\u017Caniec",
      "M\xF3dl si\u0119 za kogo\u015B",
      "Zapisz w\u0142asn\u0105 intencj\u0119 lub wczytaj wsp\xF3lny plan modlitwy. Dzi\u0119ki dacie rozpocz\u0119cia w\u0142a\u015Bciwa intencja pojawi si\u0119 w odpowiednim czasie.",
      "Poznaj intencje",
      "G\u0142os do wsp\xF3lnej modlitwy",
      "W modelach z g\u0142o\u015Bnikiem lektor prowadzi modlitwy \u201EOjcze nasz\u201D i \u201EZdrowa\u015B Maryjo\u201D. W trybie modlitwy naprzemiennej czeka na Twoj\u0105 odpowied\u017A.",
      "Pos\u0142uchaj g\u0142os\xF3w",
      "Konfiguracja i narz\u0119dzia",
      "Otw\xF3rz instrukcj\u0119 urz\u0105dzenia"
    ],
    fr: [
      "Smart Rosary est un chapelet num\xE9rique qui tient dans la main. Choisissez un myst\xE8re et avancez d\u2019un grain \xE0 chaque pression. Votre t\xE9l\xE9phone peut rester dans votre poche.",
      "Comment fonctionne un chapelet \xE9lectronique\u202F?",
      "Gardez le fil",
      "Choisissez les myst\xE8res joyeux, lumineux, douloureux ou glorieux. L\u2019\xE9cran indique le grain en cours pour vous permettre de reprendre votre pri\xE8re apr\xE8s une pause.",
      "Comment prier le chapelet",
      "Priez pour quelqu\u2019un",
      "Ajoutez une intention personnelle ou chargez un programme de pri\xE8re partag\xE9. La date de d\xE9but permet d\u2019afficher chaque intention le jour voulu.",
      "D\xE9couvrir les intentions",
      "Une voix pour vous accompagner",
      "Sur les mod\xE8les avec haut-parleur, une voix vous guide pour le Notre P\xE8re et le Je vous salue Marie. En mode altern\xE9, elle vous laisse le temps de r\xE9pondre.",
      "\xC9couter les voix",
      "Configuration et outils",
      "Consulter le manuel"
    ],
    es: [
      "Smart Rosary es un rosario digital que cabe en la palma de tu mano. Elige un misterio y avanza una cuenta con cada pulsaci\xF3n. El m\xF3vil puede quedarse en el bolsillo.",
      "\xBFC\xF3mo funciona un rosario electr\xF3nico?",
      "Retoma tu oraci\xF3n",
      "Elige los misterios gozosos, luminosos, dolorosos o gloriosos. La pantalla indica en qu\xE9 cuenta est\xE1s para que puedas retomar la oraci\xF3n despu\xE9s de una pausa.",
      "C\xF3mo rezar el rosario",
      "Reza por alguien",
      "A\xF1ade una intenci\xF3n personal o carga un plan de oraci\xF3n compartido. La fecha de inicio permite que cada intenci\xF3n aparezca el d\xEDa previsto.",
      "Descubre las intenciones",
      "Una voz que te acompa\xF1a",
      "En los modelos con altavoz, una voz te gu\xEDa al rezar el padrenuestro y el avemar\xEDa. En el modo de oraci\xF3n alternada, hace una pausa para que respondas.",
      "Escucha las voces",
      "Configuraci\xF3n y herramientas",
      "Abrir el manual"
    ],
    pt: [
      "O Smart Rosary \xE9 um ros\xE1rio digital que cabe na palma da m\xE3o. Escolha um mist\xE9rio e avance uma conta de cada vez com o bot\xE3o. O telem\xF3vel pode ficar no bolso.",
      "Como funciona um ter\xE7o eletr\xF3nico?",
      "Retome a ora\xE7\xE3o",
      "Escolha os mist\xE9rios gozosos, luminosos, dolorosos ou gloriosos. O ecr\xE3 mostra a conta atual para poder retomar a ora\xE7\xE3o depois de uma pausa.",
      "Como rezar o ter\xE7o",
      "Reze por algu\xE9m",
      "Adicione uma inten\xE7\xE3o pessoal ou carregue um plano de ora\xE7\xE3o partilhado. Com uma data de in\xEDcio, cada inten\xE7\xE3o aparece no dia previsto.",
      "Descobrir inten\xE7\xF5es",
      "Uma voz que acompanha",
      "Nos modelos com altifalante, uma voz acompanha a ora\xE7\xE3o do Pai-Nosso e da Ave-Maria. Na ora\xE7\xE3o alternada, faz uma pausa para que possa responder.",
      "Ouvir as vozes",
      "Configura\xE7\xE3o e ferramentas",
      "Abrir o manual"
    ]
  };
  var welcome = {
    de: ["Ein Moment", "f\xFCr dein Gebet.", "Smart Rosary begleitet dich beim Rosenkranzgebet \u2013 zu Hause und unterwegs.", "Dashboard \xF6ffnen", "Web-Installer", "Firmware installieren und aktualisieren.", "Gebetsanliegen", "Anliegen schreiben und \xFCbertragen."],
    en: ["A moment", "for prayer.", "Smart Rosary accompanies you as you pray the Rosary at home or on the go.", "Open dashboard", "Web installer", "Install and update firmware.", "Prayer intentions", "Write and transfer your intentions."],
    pl: ["Chwila", "na modlitw\u0119.", "Smart Rosary towarzyszy Ci w modlitwie r\xF3\u017Ca\u0144cowej w domu i w podr\xF3\u017Cy.", "Otw\xF3rz panel", "Instalator", "Zainstaluj lub zaktualizuj oprogramowanie.", "Intencje modlitewne", "Zapisz i prze\u015Blij swoje intencje."],
    fr: ["Un moment", "pour prier.", "Smart Rosary vous accompagne dans la pri\xE8re du rosaire, chez vous et en d\xE9placement.", "Tableau de bord", "Installation web", "Installer et mettre \xE0 jour le micrologiciel.", "Intentions de pri\xE8re", "R\xE9diger et transf\xE9rer vos intentions."],
    es: ["Un momento", "para rezar.", "Smart Rosary te acompa\xF1a al rezar el rosario, en casa y fuera de ella.", "Abrir el panel", "Instalador web", "Instala y actualiza el firmware.", "Intenciones de oraci\xF3n", "Escribe y transfiere tus intenciones."],
    pt: ["Um momento", "para rezar.", "O Smart Rosary acompanha voc\xEA na ora\xE7\xE3o do ros\xE1rio, em casa e em viagem.", "Abrir painel", "Instalador web", "Instale e atualize o firmware.", "Inten\xE7\xF5es de ora\xE7\xE3o", "Escreva e transfira as suas inten\xE7\xF5es."]
  };
  var historyLabels = {
    en: ["History Editor", "Review and edit your prayer history"],
    de: ["Verlaufseditor", "Gebetsverlauf ansehen und bearbeiten"],
    pl: ["Edytor historii", "Przegl\u0105daj i edytuj histori\u0119 modlitwy"],
    fr: ["\xC9diteur d\u2019historique", "Consulter et modifier votre historique de pri\xE8re"],
    es: ["Editor del historial", "Consulta y edita tu historial de oraci\xF3n"],
    pt: ["Editor de hist\xF3rico", "Consulte e edite o seu hist\xF3rico de ora\xE7\xE3o"]
  };
  addEventListener("DOMContentLoaded", () => {
    initDisclosures();
    enableTheme();
    companion();
    initSharing();
    initGallery();
    initHero();
    const nav = document.querySelector(".sr-nav");
    const tools = document.querySelector(".sr-tools");
    if (nav && tools) {
      mobileMenu(nav, tools);
      const small = matchMedia("(max-width:1120px)");
      const place = () => {
        if (small.matches) tools.after(nav);
        else tools.before(nav);
      };
      small.addEventListener("change", place);
      place();
    }
    const links = document.querySelectorAll("[data-destination]");
    for (const link of links) {
      const target = document.getElementById(link.dataset.destination ?? "");
      if (!(target instanceof HTMLAnchorElement)) continue;
      link.href = target.href;
      link.target = target.target;
      link.rel = target.rel;
    }
    const updateVoices = voiceSamples();
    translated((lang) => {
      if (document.querySelector(".sr-hardware")) hardware(lang);
      updateKeywords(lang);
      smartHome();
      const list = document.querySelector(".sr-languages ul");
      if (list) {
        const entries = Array.from(list.querySelectorAll("li[lang]"));
        const order = [.../* @__PURE__ */ new Set([lang, "pl", "en", "de", "es", "fr", "it", "la", "pt"])];
        entries.sort((a, b) => order.indexOf(a.lang) - order.indexOf(b.lang));
        list.append(...entries);
        updateVoices?.(lang, entries);
      }
      document.querySelectorAll("[data-history]").forEach((node) => {
        node.textContent = (historyLabels[lang] ?? historyLabels.en)[Number(node.dataset.history)] ?? "";
      });
      prayerGuides(lang);
      const story = product[lang] ?? product.en;
      document.querySelectorAll("[data-product]").forEach((node) => {
        node.textContent = story[Number(node.dataset.product)] ?? "";
        if (node instanceof HTMLAnchorElement) {
          const url = new URL(node.href);
          url.searchParams.set("lang", lang);
          if (node.dataset.product === "10") url.searchParams.set("ui", lang);
          node.href = url.href;
        }
      });
      const labels3 = welcome[lang] ?? welcome.en;
      document.querySelectorAll("[data-welcome]").forEach((node) => {
        node.textContent = labels3[Number(node.dataset.welcome)] ?? "";
      });
      for (const link of links) {
        const target = document.getElementById(link.dataset.destination ?? "");
        if (target instanceof HTMLAnchorElement) link.href = target.href;
      }
    });
  });
  addEventListener("DOMContentLoaded", () => translated((lang) => {
    const link = document.querySelector("[data-story-about]");
    if (!link) return;
    const home = document.querySelector("[data-story-home]");
    const names2 = { "de": "\xDCber uns", "en": "About us", "es": "Sobre nosotros", "fr": "\xC0 propos", "pl": "O nas", "pt": "Sobre n\xF3s" };
    link.textContent = names2[lang] ?? names2.en;
    link.href = "about-" + lang + ".html";
    if (home) home.href = lang + ".html";
  }));
  var guideCopy = {
    it: [
      "Guida rapida da stampare",
      "Quattro pagine A4 per Smart Rosary con schermo AMOLED da 1,8 pollici in verticale. Le immagini mostrano i gesti, la prima preghiera e come trovare intenzioni, cronologia e impostazioni.",
      "Apri PDF",
      "Lingua del PDF",
      "Scarica PDF"
    ],
    la: [
      "Brevis institutio imprimenda",
      "Quattuor paginae A4 pro Smart Rosary cum ecrano AMOLED 1,8\u2033 erecto. Imagines gestus et initium orationis demonstrant. Disce ubi sint intentiones, historia et optiones.",
      "Aperi PDF",
      "Lingua documenti",
      "Depone PDF"
    ],
    "de": [
      "Schnellanleitung zum Ausdrucken",
      "Vier A4-Seiten f\xFCr den Smart Rosary mit 1,8-Zoll-AMOLED im Hochformat. Die Bilder zeigen dir die Wischgesten, das erste Gebet und die Wege zu Anliegen, Verlauf und Einstellungen.",
      "PDF ansehen",
      "PDF-Sprache",
      "PDF herunterladen"
    ],
    "pl": [
      "Skr\xF3cona instrukcja do druku",
      "Cztery strony A4 dla Smart Rosary z pionowym ekranem AMOLED 1,8 cala. Ilustracje pokazuj\u0105 gesty, rozpocz\u0119cie modlitwy oraz drog\u0119 do intencji, historii i ustawie\u0144.",
      "Otw\xF3rz PDF",
      "J\u0119zyk PDF",
      "Pobierz PDF"
    ],
    "en": [
      "Printable quick start guide",
      "Four A4 pages for Smart Rosary on the 1.8-inch AMOLED in portrait mode. Follow the screens to learn the gestures, begin a prayer and find intentions, history and settings.",
      "View PDF",
      "PDF language",
      "Download PDF"
    ],
    "fr": [
      "Guide de d\xE9marrage \xE0 imprimer",
      "Quatre pages A4 pour Smart Rosary sur \xE9cran AMOLED de 1,8 pouce en mode portrait. Les images montrent les gestes, la premi\xE8re pri\xE8re et l\u2019acc\xE8s aux intentions, \xE0 l\u2019historique et aux r\xE9glages.",
      "Voir le PDF",
      "Langue du PDF",
      "T\xE9l\xE9charger le PDF"
    ],
    "es": [
      "Gu\xEDa de inicio r\xE1pido para imprimir",
      "Cuatro p\xE1ginas A4 para Smart Rosary con pantalla AMOLED de 1,8 pulgadas en vertical. Las im\xE1genes muestran los gestos, la primera oraci\xF3n y c\xF3mo acceder a las intenciones, el historial y los ajustes.",
      "Ver PDF",
      "Idioma del PDF",
      "Descargar PDF"
    ],
    "pt": [
      "Guia de in\xEDcio r\xE1pido para imprimir",
      "Quatro p\xE1ginas A4 para o Smart Rosary com ecr\xE3 AMOLED de 1,8 polegadas na vertical. As imagens mostram os gestos, a primeira ora\xE7\xE3o e como aceder \xE0s inten\xE7\xF5es, ao hist\xF3rico e \xE0s defini\xE7\xF5es.",
      "Ver PDF",
      "Idioma do PDF",
      "Descarregar PDF"
    ]
  };
  addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector("#quick-guide");
    if (!section) return;
    const picker = section.querySelector("#guide-language");
    const preview = section.querySelector(".sr-guide-cover");
    const download = section.querySelector("a[download]");
    function updateGuide() {
      const file = "design/guides/smart-rosary-" + picker.value;
      download.hreflang = picker.value;
      download.href = preview.href = file + ".pdf";
      preview.querySelector("img").src = file + ".png";
    }
    picker.addEventListener("change", updateGuide);
    translated((lang) => {
      const [title, description, view2, label, action] = guideCopy[lang];
      section.querySelector("h2").textContent = title;
      section.querySelector("p").textContent = description;
      preview.querySelector("span").textContent = view2;
      section.querySelector("label").textContent = label;
      download.querySelector("span").textContent = action;
      for (const option of picker.options) option.defaultSelected = option.value === lang;
      picker.value = lang;
      updateGuide();
    });
  });
})();
