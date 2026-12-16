// Generated from src/main.ts. Run npm run compile after editing.
"use strict";
(() => {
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

  // src/share-cards.ts
  var cards = {
    "de": {
      "image": "smartrosary-de-0f560f3698.jpg",
      "title": "Smart Rosary \u2013 Digitaler Rosenkranz",
      "message": "Smart Rosary f\xFChrt dich Perle f\xFCr Perle durch das Gebet. Das Ger\xE4t funktioniert auch ohne Smartphone. Hier findest du die kostenlose Software und die Anleitung.",
      "alt": "Smart Rosary und das Ringdiagramm zur Verteilung der Geheimnisse in der App im Dunkelmodus."
    },
    "en": {
      "image": "smartrosary-en-bca981eabe.jpg",
      "title": "Smart Rosary \u2013 Digital rosary",
      "message": "Smart Rosary guides you through prayer, one bead at a time. It works without a phone. Get the free software and setup guide.",
      "alt": "Smart Rosary and the doughnut chart showing the breakdown of mysteries in the app in dark mode."
    },
    "pl": {
      "image": "smartrosary-pl-02408ad462.jpg",
      "title": "Smart Rosary \u2013 Cyfrowy r\xF3\u017Caniec",
      "message": "Smart Rosary prowadzi Ci\u0119 przez modlitw\u0119, paciorek po paciorku. Dzia\u0142a r\xF3wnie\u017C bez telefonu. Pobierz bezp\u0142atne oprogramowanie i zobacz, jak je zainstalowa\u0107.",
      "alt": "Smart Rosary i wykres pier\u015Bcieniowy z podzia\u0142em tajemnic w aplikacji w trybie ciemnym."
    },
    "fr": {
      "image": "smartrosary-fr-43ebb0fa60.jpg",
      "title": "Smart Rosary \u2013 Chapelet num\xE9rique",
      "message": "Smart Rosary vous accompagne dans la pri\xE8re, grain apr\xE8s grain, m\xEAme sans t\xE9l\xE9phone. D\xE9couvrez le logiciel gratuit et le guide d\u2019installation.",
      "alt": "Smart Rosary et le diagramme en anneau de la r\xE9partition des myst\xE8res dans l\u2019application en mode sombre."
    },
    "es": {
      "image": "smartrosary-es-1fe53c539a.jpg",
      "title": "Smart Rosary \u2013 Rosario digital",
      "message": "Smart Rosary te acompa\xF1a en la oraci\xF3n, cuenta a cuenta, incluso sin tel\xE9fono. Descubre el software gratuito y la gu\xEDa de instalaci\xF3n.",
      "alt": "Smart Rosary y el gr\xE1fico de anillo con la distribuci\xF3n de los misterios en la aplicaci\xF3n en modo oscuro."
    },
    "pt": {
      "image": "smartrosary-pt-6332514eb2.jpg",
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
    let lang = "pl";
    let attachment;
    let request = 0;
    async function copy3(field, output) {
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
    async function prepare(format) {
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
    get("#sr-copy").onclick = () => copy3(value, status);
    get("#ig-copy").onclick = () => copy3(caption, igStatus);
    get("#sr-instagram").onclick = () => {
      igStatus.textContent = "";
      void prepare("post");
      dialog.showModal();
    };
    get("[data-dismiss]").onclick = () => dialog.close();
    get("[data-format=post]").onclick = () => prepare("post");
    get("[data-format=story]").onclick = () => prepare("story");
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

  // src/hero-prayers.ts
  var headings = {
    de: ["Zeit f\xFCr", "Beten mit"],
    pl: ["Czas na", "M\xF3dl si\u0119"],
    en: ["Time for", "Pray with"],
    fr: ["Un temps pour", "Prier avec"],
    es: ["Tiempo de", "Reza con"],
    pt: ["Tempo de", "Reze com"]
  };
  var shrine = (id, zoom, place, text) => ({ id, zoom, place, text });
  var saint = (id, zoom, text) => ({ id, zoom, text });
  var journeys = [
    [
      shrine("fatima", 135, "F\xE1tima", {
        de: ["Hoffnung", "Maria, lass aus jedem Ave Maria eine Bitte um Frieden werden."],
        pl: ["nadziej\u0119", "Maryjo, niech ka\u017Cde Zdrowa\u015B Maryjo b\u0119dzie pro\u015Bb\u0105 o pok\xF3j."],
        en: ["hope", "Mary, let every Hail Mary become a prayer for peace."],
        fr: ["esp\xE9rer", "Marie, que chaque Je vous salue Marie soit une pri\xE8re pour la paix."],
        es: ["esperanza", "Mar\xEDa, que cada avemar\xEDa sea una oraci\xF3n por la paz."],
        pt: ["esperan\xE7a", "Maria, que cada ave-maria seja uma ora\xE7\xE3o pela paz."]
      }),
      shrine("guadalupe", 142, "Guadalupe", {
        de: ["Vertrauen", "Maria, erinnere mich daran, dass ich bei dir geborgen bin."],
        pl: ["ufno\u015B\u0107", "Maryjo, przypomnij mi, \u017Ce jestem pod Twoj\u0105 opiek\u0105."],
        en: ["trust", "Mary, remind me that I am safe in your care."],
        fr: ["la confiance", "Marie, rappelle-moi que je suis sous ta protection."],
        es: ["confianza", "Mar\xEDa, recu\xE9rdame que estoy bajo tu amparo."],
        pt: ["confian\xE7a", "Maria, lembra-me que estou sob a tua prote\xE7\xE3o."]
      }),
      shrine("lourdes", 162, "Lourdes", {
        de: ["Stille", "Maria, sei bei denen, die heute auf eine Diagnose warten."],
        pl: ["cisz\u0119", "Maryjo, b\u0105d\u017A przy tych, kt\xF3rzy dzi\u015B czekaj\u0105 na diagnoz\u0119."],
        en: ["stillness", "Mary, stay with those waiting for a diagnosis today."],
        fr: ["le silence", "Marie, reste aupr\xE8s de ceux qui attendent un diagnostic."],
        es: ["silencio", "Mar\xEDa, acompa\xF1a a quienes hoy esperan un diagn\xF3stico."],
        pt: ["sil\xEAncio", "Maria, acompanha quem hoje espera um diagn\xF3stico."]
      }),
      saint("francis", 219, {
        de: ["Franziskus", "Herr, zeig mir, wo ich heute den ersten Schritt zum Frieden tun kann."],
        pl: ["z Franciszkiem", "Panie, poka\u017C mi, gdzie dzi\u015B mog\u0119 zrobi\u0107 pierwszy krok ku zgodzie."],
        en: ["Francis", "Lord, show me where I can take the first step towards peace today."],
        fr: ["Fran\xE7ois", "Seigneur, montre-moi o\xF9 faire le premier pas vers la paix."],
        es: ["Francisco", "Se\xF1or, mu\xE9strame d\xF3nde puedo dar hoy el primer paso hacia la paz."],
        pt: ["Francisco", "Senhor, mostra-me onde posso dar hoje o primeiro passo para a paz."]
      }),
      saint("clare", 218, {
        de: ["Klara von Assisi", "Jesus, lass mich in der Stille vor dir zur Ruhe kommen."],
        pl: ["z Klar\u0105 z Asy\u017Cu", "Jezu, pozw\xF3l mi odpocz\u0105\u0107 w ciszy przed Tob\u0105."],
        en: ["Clare of Assisi", "Jesus, let me rest in the silence of your presence."],
        fr: ["Claire d\u2019Assise", "J\xE9sus, donne-moi de go\xFBter le silence en ta pr\xE9sence."],
        es: ["Clara de As\xEDs", "Jes\xFAs, d\xE9jame descansar en silencio ante ti."],
        pt: ["Clara de Assis", "Jesus, deixa-me descansar em sil\xEAncio na tua presen\xE7a."]
      }),
      saint("bernadette", 230, {
        de: ["Bernadette", "Herr, gib mir den Mut, auch dann die Wahrheit zu sagen, wenn mir keiner glaubt."],
        pl: ["z Bernadet\u0105", "Panie, daj mi odwag\u0119 m\xF3wi\u0107 prawd\u0119, nawet gdy nikt mi nie wierzy."],
        en: ["Bernadette", "Lord, give me courage to tell the truth even when no one believes me."],
        fr: ["Bernadette", "Seigneur, aide-moi \xE0 dire la v\xE9rit\xE9 m\xEAme si personne ne me croit."],
        es: ["Bernadette", "Se\xF1or, dame valor para decir la verdad aunque nadie me crea."],
        pt: ["Bernadete", "Senhor, d\xE1-me coragem para dizer a verdade mesmo que ningu\xE9m acredite em mim."]
      })
    ],
    [
      shrine("czestochowa", 136, "Cz\u0119stochowa", {
        de: ["Geborgenheit", "Schwarze Madonna, nimm meine Familie unter deinen Schutz."],
        pl: ["blisko\u015B\u0107", "Czarna Madonno, we\u017A moj\u0105 rodzin\u0119 pod swoj\u0105 opiek\u0119."],
        en: ["comfort", "Black Madonna, hold my family close and keep us safe."],
        fr: ["le r\xE9confort", "Vierge noire, prends ma famille sous ta protection."],
        es: ["consuelo", "Virgen Negra, acoge a mi familia bajo tu protecci\xF3n."],
        pt: ["consolo", "Virgem Negra, acolhe a minha fam\xEDlia sob a tua prote\xE7\xE3o."]
      }),
      shrine("mariazell", 126, "Mariazell", {
        de: ["Dankbarkeit", "Maria, danke f\xFCr die Menschen, die ein St\xFCck Weg mit mir gehen."],
        pl: ["wdzi\u0119czno\u015B\u0107", "Maryjo, dzi\u0119kuj\u0119 za ludzi, kt\xF3rzy id\u0105 ze mn\u0105 przez \u017Cycie."],
        en: ["gratitude", "Mary, thank you for the people who walk beside me."],
        fr: ["dire merci", "Marie, merci pour ceux qui font un bout de chemin avec moi."],
        es: ["dar gracias", "Mar\xEDa, gracias por quienes caminan a mi lado."],
        pt: ["gratid\xE3o", "Maria, agrade\xE7o por quem caminha ao meu lado."]
      }),
      shrine("aparecida", 119, "Aparecida", {
        de: ["Zuversicht", "Maria, steh denen bei, die heute mit leeren H\xE4nden heimkehren."],
        pl: ["otuch\u0119", "Maryjo, b\u0105d\u017A przy tych, kt\xF3rzy dzi\u015B wracaj\u0105 z pustymi r\u0119kami."],
        en: ["courage", "Mary, be with all who come home empty-handed today."],
        fr: ["le courage", "Marie, accompagne ceux qui rentrent les mains vides ce soir."],
        es: ["\xE1nimo", "Mar\xEDa, acompa\xF1a a quienes hoy vuelven a casa con las manos vac\xEDas."],
        pt: ["\xE2nimo", "Maria, acompanha quem hoje volta para casa de m\xE3os vazias."]
      }),
      saint("faustina", 213, {
        de: ["Faustina", "Jesus, ich vertraue dir auch das an, was ich mir selbst schwer vergeben kann."],
        pl: ["z Faustyn\u0105", "Jezu, powierzam Ci tak\u017Ce to, czego trudno mi sobie wybaczy\u0107."],
        en: ["Faustina", "Jesus, I entrust to you even what I find hard to forgive in myself."],
        fr: ["Faustine", "J\xE9sus, je te confie m\xEAme ce que j\u2019ai du mal \xE0 me pardonner."],
        es: ["Faustina", "Jes\xFAs, te conf\xEDo incluso lo que me cuesta perdonarme."],
        pt: ["Faustina", "Jesus, confio a ti at\xE9 aquilo que me custa perdoar em mim."]
      }),
      saint("joseph", 219, {
        de: ["Josef", "Herr, segne die H\xE4nde, die Tag f\xFCr Tag f\xFCr andere arbeiten."],
        pl: ["z J\xF3zefem", "Panie, b\u0142ogos\u0142aw d\u0142oniom, kt\xF3re ka\u017Cdego dnia pracuj\u0105 dla innych."],
        en: ["Joseph", "Lord, bless the hands that work for others day after day."],
        fr: ["Joseph", "Seigneur, b\xE9nis les mains qui travaillent chaque jour pour les autres."],
        es: ["Jos\xE9", "Se\xF1or, bendice las manos que d\xEDa a d\xEDa trabajan por los dem\xE1s."],
        pt: ["Jos\xE9", "Senhor, aben\xE7oa as m\xE3os que trabalham pelos outros todos os dias."]
      }),
      saint("therese", 222, {
        de: ["Th\xE9r\xE8se", "Jesus, zeig mir eine kleine Geste, die heute jemandem guttut."],
        pl: ["z Teres\u0105 z Lisieux", "Jezu, podpowiedz mi drobny gest, kt\xF3ry dzi\u015B kogo\u015B ucieszy."],
        en: ["Th\xE9r\xE8se", "Jesus, show me one small kindness I can offer today."],
        fr: ["Th\xE9r\xE8se", "J\xE9sus, inspire-moi un petit geste qui fera du bien \xE0 quelqu\u2019un."],
        es: ["Teresita", "Jes\xFAs, insp\xEDrame un peque\xF1o gesto que hoy alegre a alguien."],
        pt: ["Teresinha", "Jesus, inspira-me um pequeno gesto que alegre algu\xE9m hoje."]
      })
    ],
    [
      shrine("knock", 122, "Knock", {
        de: ["N\xE4he", "Maria, bleib bei mir, wenn mir die Worte zum Beten fehlen."],
        pl: ["obecno\u015B\u0107", "Maryjo, zosta\u0144 przy mnie, gdy brakuje mi s\u0142\xF3w do modlitwy."],
        en: ["closeness", "Mary, stay beside me when I cannot find the words to pray."],
        fr: ["\xEAtre l\xE0", "Marie, reste pr\xE8s de moi quand les mots me manquent pour prier."],
        es: ["cercan\xEDa", "Mar\xEDa, qu\xE9date conmigo cuando me falten palabras para rezar."],
        pt: ["proximidade", "Maria, fica comigo quando me faltarem palavras para rezar."]
      }),
      shrine("gietrzwald", 133, "Gietrzwa\u0142d", {
        de: ["Gebet", "Maria, hilf mir, heute eine Perle lang ganz bei Jesus zu sein."],
        pl: ["modlitw\u0119", "Maryjo, pom\xF3\u017C mi przy tym paciorku skupi\u0107 si\u0119 tylko na Jezusie."],
        en: ["prayer", "Mary, help me give Jesus my full attention for this one bead."],
        fr: ["prier", "Marie, que je sois tout \xE0 J\xE9sus le temps d\u2019un grain du chapelet."],
        es: ["oraci\xF3n", "Mar\xEDa, ay\xFAdame a pensar solo en Jes\xFAs al pasar esta cuenta."],
        pt: ["ora\xE7\xE3o", "Maria, ajuda-me a pensar s\xF3 em Jesus ao passar esta conta do ter\xE7o."]
      }),
      shrine("loreto", 123, "Loreto", {
        de: ["Familie", "Maria, lass an unserem Tisch immer Platz f\xFCr einen Gast sein."],
        pl: ["dom", "Maryjo, niech przy naszym stole zawsze b\u0119dzie miejsce dla go\u015Bcia."],
        en: ["home", "Mary, may there always be room for a guest at our table."],
        fr: ["accueillir", "Marie, qu\u2019il y ait toujours une place \xE0 notre table pour un invit\xE9."],
        es: ["acoger", "Mar\xEDa, que siempre haya sitio para un invitado en nuestra mesa."],
        pt: ["acolher", "Maria, que sempre haja lugar para mais algu\xE9m \xE0 nossa mesa."]
      }),
      saint("benedict", 212, {
        de: ["Benedikt", "Gott, gib meinem Tag einen guten Rhythmus von Arbeit und Gebet."],
        pl: ["z Benedyktem", "Bo\u017Ce, nadaj mojemu dniu dobry rytm pracy i modlitwy."],
        en: ["Benedict", "God, give my day a gentle rhythm of work and prayer."],
        fr: ["Beno\xEEt", "Seigneur, donne \xE0 ma journ\xE9e un juste rythme de travail et de pri\xE8re."],
        es: ["Benito", "Se\xF1or, ay\xFAdame a encontrar tiempo para el trabajo y la oraci\xF3n."],
        pt: ["Bento", "Senhor, ajuda-me a encontrar tempo para o trabalho e a ora\xE7\xE3o."]
      }),
      saint("hildegard", 221, {
        de: ["Hildegard", "Sch\xF6pfer, lass mich im kleinsten Blatt deine Lebenskraft erkennen."],
        pl: ["z Hildegard\u0105", "Stw\xF3rco, daj mi dostrzec Twoj\u0105 \u017Cyciodajn\u0105 moc w najmniejszym li\u015Bciu."],
        en: ["Hildegard", "Creator, let me see your life-giving power in the smallest leaf."],
        fr: ["Hildegarde", "Cr\xE9ateur, fais-moi voir ta force de vie dans la plus petite feuille."],
        es: ["Hildegarda", "Creador, d\xE9jame ver tu fuerza vital en la hoja m\xE1s peque\xF1a."],
        pt: ["Hildegarda", "Criador, deixa-me ver a tua for\xE7a de vida na menor das folhas."]
      }),
      saint("anthony", 224, {
        de: ["Antonius", "Herr, hilf mir, den Menschen wiederzufinden, den ich aus den Augen verloren habe."],
        pl: ["z Antonim", "Panie, pom\xF3\u017C mi odnowi\u0107 wi\u0119\u017A z kim\u015B, kogo od dawna nie widuj\u0119."],
        en: ["Anthony", "Lord, help me reconnect with someone I have lost touch with."],
        fr: ["Antoine", "Seigneur, aide-moi \xE0 retrouver une personne perdue de vue."],
        es: ["Antonio", "Se\xF1or, ay\xFAdame a reencontrarme con alguien de quien me alej\xE9."],
        pt: ["Ant\xF4nio", "Senhor, ajuda-me a reencontrar algu\xE9m de quem me afastei."]
      })
    ],
    [
      shrine("montserrat", 124, "Montserrat", {
        de: ["Weitblick", "Maria, lass mich \xFCber die Sorgen dieses Tages hinausblicken."],
        pl: ["refleksj\u0119", "Maryjo, pom\xF3\u017C mi spojrze\u0107 dalej ni\u017C dzisiejsze troski."],
        en: ["perspective", "Mary, help me see beyond the worries of this day."],
        fr: ["voir plus loin", "Marie, aide-moi \xE0 voir au-del\xE0 des soucis de ce jour."],
        es: ["mirar lejos", "Mar\xEDa, ay\xFAdame a ver m\xE1s all\xE1 de las preocupaciones de hoy."],
        pt: ["olhar adiante", "Maria, ajuda-me a ver al\xE9m das preocupa\xE7\xF5es de hoje."]
      }),
      shrine("kibeho", 145, "Kibeho", {
        de: ["Vers\xF6hnung", "Maria, gib mir den Mut, um Verzeihung zu bitten."],
        pl: ["pojednanie", "Maryjo, dodaj mi odwagi, by poprosi\u0107 o przebaczenie."],
        en: ["reconciliation", "Mary, give me the courage to ask for forgiveness."],
        fr: ["le pardon", "Marie, donne-moi le courage de demander pardon."],
        es: ["reconciliaci\xF3n", "Mar\xEDa, dame la valent\xEDa de pedir perd\xF3n."],
        pt: ["reconcilia\xE7\xE3o", "Maria, d\xE1-me coragem para pedir perd\xE3o."]
      }),
      shrine("velankanni", 118, "Velankanni", {
        de: ["F\xFCrsorge", "Maria, st\xE4rke alle, die diese Nacht an einem Krankenbett wachen."],
        pl: ["trosk\u0119", "Maryjo, umocnij tych, kt\xF3rzy tej nocy czuwaj\u0105 przy chorych."],
        en: ["care", "Mary, give strength to those keeping watch at a bedside tonight."],
        fr: ["prendre soin", "Marie, soutiens ceux qui veillent cette nuit au chevet d\u2019un malade."],
        es: ["cuidar", "Mar\xEDa, fortalece a quienes esta noche velan junto a un enfermo."],
        pt: ["cuidar", "Maria, fortalece quem passa esta noite \xE0 cabeceira de um doente."]
      }),
      saint("dominic", 217, {
        de: ["Dominikus", "Jesus, lass mich beim Rosenkranz dein Leben mit Marias Augen sehen."],
        pl: ["z Dominikiem", "Jezu, pozw\xF3l mi w r\xF3\u017Ca\u0144cu patrze\u0107 na Twoje \u017Cycie oczami Maryi."],
        en: ["Dominic", "Jesus, as I pray the Rosary, let me see your life through Mary\u2019s eyes."],
        fr: ["Dominique", "J\xE9sus, au fil du rosaire, fais-moi voir ta vie avec les yeux de Marie."],
        es: ["Domingo", "Jes\xFAs, al rezar el rosario, d\xE9jame ver tu vida con los ojos de Mar\xEDa."],
        pt: ["Domingos", "Jesus, ao rezar o ter\xE7o, deixa-me ver a tua vida com os olhos de Maria."]
      }),
      saint("bakhita", 225, {
        de: ["Bakhita", "Gott, \xF6ffne mir die Augen f\xFCr Menschen, denen die Freiheit genommen wird."],
        pl: ["z Bakhit\u0105", "Bo\u017Ce, otw\xF3rz mi oczy na ludzi, kt\xF3rym odbiera si\u0119 wolno\u015B\u0107."],
        en: ["Bakhita", "God, open my eyes to people whose freedom is taken from them."],
        fr: ["Bakhita", "Seigneur, ouvre mes yeux sur ceux que l\u2019on prive de libert\xE9."],
        es: ["Bakhita", "Dios m\xEDo, abre mis ojos a quienes se ven privados de libertad."],
        pt: ["Bakhita", "Senhor, abre os meus olhos para quem perdeu a liberdade."]
      }),
      saint("charbel", 208, {
        de: ["Scharbel", "Herr, hilf mir, den L\xE4rm des Tages f\xFCr ein paar Atemz\xFCge loszulassen."],
        pl: ["z Szarbelem", "Panie, pozw\xF3l mi na kilka oddech\xF3w zapomnie\u0107 o zgie\u0142ku dnia."],
        en: ["Charbel", "Lord, let the noise of the day fall away for a few quiet breaths."],
        fr: ["Charbel", "Seigneur, apaise le bruit du jour le temps de quelques respirations."],
        es: ["Ch\xE1rbel", "Se\xF1or, acalla el ruido del d\xEDa mientras respiro en tu presencia."],
        pt: ["Charbel", "Senhor, silencia o ru\xEDdo do dia enquanto respiro na tua presen\xE7a."]
      })
    ],
    [
      shrine("einsiedeln", 120, "Einsiedeln", {
        de: ["Einkehr", "Maria, hilf mir zu h\xF6ren, was im Alltag so leicht untergeht."],
        pl: ["skupienie", "Maryjo, pom\xF3\u017C mi us\u0142ysze\u0107 to, co ginie w codziennym zgie\u0142ku."],
        en: ["reflection", "Mary, help me hear what the bustle of daily life drowns out."],
        fr: ["se recueillir", "Marie, aide-moi \xE0 entendre ce que couvre le bruit du quotidien."],
        es: ["recogimiento", "Mar\xEDa, ay\xFAdame a escuchar lo que el ruido de cada d\xEDa oculta."],
        pt: ["recolhimento", "Maria, ajuda-me a ouvir o que o barulho do dia a dia abafa."]
      }),
      shrine("banneux", 150, "Banneux", {
        de: ["Mitgef\xFChl", "Maria, zeig mir, wer heute meine Hilfe braucht und nicht darum bittet."],
        pl: ["wsp\xF3\u0142czucie", "Maryjo, poka\u017C mi, kto dzi\u015B potrzebuje pomocy, cho\u0107 o ni\u0105 nie prosi."],
        en: ["compassion", "Mary, show me who needs my help today but cannot ask."],
        fr: ["la compassion", "Marie, montre-moi qui a besoin de mon aide sans oser la demander."],
        es: ["compasi\xF3n", "Mar\xEDa, mu\xE9strame qui\xE9n necesita mi ayuda y no se atreve a pedirla."],
        pt: ["compaix\xE3o", "Maria, mostra-me quem precisa de ajuda e n\xE3o ousa pedir."]
      }),
      shrine("harissa", 143, "Harissa", {
        de: ["Frieden", "Maria, breite deine Arme \xFCber die Familien im Libanon aus."],
        pl: ["pok\xF3j", "Maryjo, otocz ramionami rodziny w Libanie."],
        en: ["peace", "Mary, wrap your arms around the families of Lebanon."],
        fr: ["la paix", "Marie, serre dans tes bras les familles du Liban."],
        es: ["paz", "Mar\xEDa, abraza a las familias del L\xEDbano."],
        pt: ["paz", "Maria, abra\xE7a as fam\xEDlias do L\xEDbano."]
      }),
      saint("peter", 225, {
        de: ["Petrus", "Jesus, reich mir die Hand, wenn mir der Mut ausgeht."],
        pl: ["z Piotrem", "Jezu, podaj mi r\u0119k\u0119, gdy brakuje mi odwagi."],
        en: ["Peter", "Jesus, reach out your hand when my courage fails."],
        fr: ["Pierre", "J\xE9sus, tends-moi la main quand le courage me manque."],
        es: ["Pedro", "Jes\xFAs, ti\xE9ndeme la mano cuando me falte valor."],
        pt: ["Pedro", "Jesus, estende-me a m\xE3o quando me faltar coragem."]
      }),
      saint("paul", 219, {
        de: ["Paulus", "Herr, schenke mir ein Wort, das einem anderen Menschen Mut macht."],
        pl: ["z Paw\u0142em", "Panie, daj mi s\u0142owo, kt\xF3rym dodam komu\u015B otuchy."],
        en: ["Paul", "Lord, give me words that will lift someone\u2019s spirits."],
        fr: ["Paul", "Seigneur, donne-moi un mot qui redonne courage \xE0 quelqu\u2019un."],
        es: ["Pablo", "Se\xF1or, dame una palabra que pueda animar a alguien."],
        pt: ["Paulo", "Senhor, d\xE1-me uma palavra que leve \xE2nimo a algu\xE9m."]
      }),
      saint("magdalene", 215, {
        de: ["Maria Magdalena", "Jesus, lass mich deine Stimme erkennen, wenn du mich beim Namen rufst."],
        pl: ["z Mari\u0105 Magdalen\u0105", "Jezu, daj mi rozpozna\u0107 Tw\xF3j g\u0142os, gdy wo\u0142asz mnie po imieniu."],
        en: ["Mary Magdalene", "Jesus, let me know your voice when you call me by name."],
        fr: ["Marie Madeleine", "J\xE9sus, fais-moi reconna\xEEtre ta voix quand tu m\u2019appelles par mon nom."],
        es: ["Mar\xEDa Magdalena", "Jes\xFAs, ay\xFAdame a reconocer tu voz cuando me llamas por mi nombre."],
        pt: ["Maria Madalena", "Jesus, ajuda-me a reconhecer a tua voz quando me chamas pelo nome."]
      })
    ],
    [
      shrine("lasalette", 157, "La Salette", {
        de: ["Trost", "Maria, weine mit denen, die ihre Trauer vor anderen verbergen."],
        pl: ["pocieszenie", "Maryjo, p\u0142acz z tymi, kt\xF3rzy ukrywaj\u0105 sw\xF3j smutek przed innymi."],
        en: ["solace", "Mary, weep with those who hide their grief from others."],
        fr: ["la consolation", "Marie, pleure avec ceux qui cachent leur peine aux autres."],
        es: ["consuelo", "Mar\xEDa, llora con quienes esconden su dolor a los dem\xE1s."],
        pt: ["consolo", "Maria, chora com quem esconde a sua dor dos outros."]
      }),
      shrine("vilnius", 119, "Vilnius", {
        de: ["Erbarmen", "Maria, lass mich heute milder \xFCber andere urteilen."],
        pl: ["mi\u0142osierdzie", "Maryjo, pom\xF3\u017C mi dzi\u015B patrze\u0107 na innych z wi\u0119ksz\u0105 \u0142agodno\u015Bci\u0105."],
        en: ["mercy", "Mary, help me judge others less harshly today."],
        fr: ["la mis\xE9ricorde", "Marie, aide-moi \xE0 porter un regard plus doux sur les autres."],
        es: ["misericordia", "Mar\xEDa, ay\xFAdame a mirar a los dem\xE1s con m\xE1s ternura."],
        pt: ["miseric\xF3rdia", "Maria, ajuda-me a olhar para os outros com mais ternura."]
      }),
      shrine("lujan", 119, "Luj\xE1n", {
        de: ["Aufbruch", "Maria, begleite alle, die heute fern von zu Hause neu anfangen."],
        pl: ["nowy pocz\u0105tek", "Maryjo, b\u0105d\u017A z tymi, kt\xF3rzy dzi\u015B zaczynaj\u0105 od nowa daleko od domu."],
        en: ["a fresh start", "Mary, walk with those starting over far from home today."],
        fr: ["repartir", "Marie, accompagne ceux qui recommencent leur vie loin de chez eux."],
        es: ["empezar", "Mar\xEDa, acompa\xF1a a quienes hoy empiezan de nuevo lejos de casa."],
        pt: ["recome\xE7ar", "Maria, acompanha quem hoje recome\xE7a a vida longe de casa."]
      }),
      saint("rita", 214, {
        de: ["Rita", "Gott, ich lege dir ans Herz, wof\xFCr ich selbst keinen Ausweg sehe."],
        pl: ["z Rit\u0105", "Bo\u017Ce, powierzam Ci spraw\u0119, w kt\xF3rej nie widz\u0119 wyj\u015Bcia."],
        en: ["Rita", "God, I place in your hands the situation where I see no way forward."],
        fr: ["Rita", "Seigneur, je te confie cette situation qui me para\xEEt sans issue."],
        es: ["Rita", "Se\xF1or, pongo en tus manos esta situaci\xF3n en la que no veo salida."],
        pt: ["Rita", "Senhor, entrego-te esta situa\xE7\xE3o em que n\xE3o vejo sa\xEDda."]
      }),
      saint("avila", 221, {
        de: ["Teresa von \xC1vila", "Jesus, lass mich mit dir sprechen wie mit einem vertrauten Freund."],
        pl: ["z Teres\u0105 z \xC1vili", "Jezu, pozw\xF3l mi rozmawia\u0107 z Tob\u0105 jak z bliskim przyjacielem."],
        en: ["Teresa of \xC1vila", "Jesus, let me speak to you as I would to a dear friend."],
        fr: ["Th\xE9r\xE8se d\u2019Avila", "J\xE9sus, apprends-moi \xE0 te parler comme \xE0 un ami proche."],
        es: ["Teresa de \xC1vila", "Jes\xFAs, ens\xE9\xF1ame a hablar contigo como con un amigo cercano."],
        pt: ["Teresa de \xC1vila", "Jesus, ensina-me a falar contigo como com um amigo querido."]
      }),
      saint("augustine", 221, {
        de: ["Augustinus", "Gott, bei dir darf mein unruhiges Herz ausruhen."],
        pl: ["z Augustynem", "Bo\u017Ce, przy Tobie moje niespokojne serce mo\u017Ce odpocz\u0105\u0107."],
        en: ["Augustine", "God, let my restless heart find rest in you."],
        fr: ["Augustin", "Seigneur, que mon c\u0153ur inquiet trouve en toi son repos."],
        es: ["Agust\xEDn", "Se\xF1or, que mi coraz\xF3n inquieto encuentre descanso en ti."],
        pt: ["Agostinho", "Senhor, que o meu cora\xE7\xE3o inquieto encontre descanso em ti."]
      })
    ]
  ];

  // src/hero.ts
  var duration = 8e3;
  var slides = journeys.flat();
  function portraits(index) {
    const motif = slides[index];
    if (motif.place) return [motif];
    const group = journeys[Math.floor(index / 6)];
    const offset = index % 6 - 3;
    return [2, 0, 1].map((delta) => group[3 + (offset + delta) % 3]);
  }
  function element(tag, className) {
    const node = document.createElement(tag);
    node.className = className;
    return node;
  }
  async function makeSlide(index, ring) {
    const motif = slides[index];
    const panel = element("div", "sr-inside sr-slide");
    const copy3 = element("div", "sr-copy");
    const label = element("div", "sr-over");
    label.textContent = "Smart Rosary";
    if (motif.place) {
      const place = element("span", "sr-place");
      place.textContent = motif.place;
      label.append(place);
    }
    const title = document.createElement("h2");
    const emphasis = document.createElement("em");
    const prayer = document.createElement("p");
    copy3.append(label, title, prayer);
    const art = element("div", motif.place ? "sr-product sr-shrine" : "sr-windows");
    art.setAttribute("aria-hidden", "true");
    if (motif.place) art.append(ring.cloneNode(true));
    panel.append(copy3, art);
    const images = portraits(index).map(({ id, zoom }) => {
      const frame = element("div", "sr-portrait");
      const img = new Image();
      img.alt = "";
      img.src = "design/hero/" + id + ".webp";
      img.style.width = zoom + "%";
      frame.append(img);
      art.append(frame);
      return img.decode();
    });
    await Promise.all(images);
    return {
      panel,
      translate(lang) {
        const [word, line] = motif.text[lang];
        emphasis.textContent = word + ".";
        title.replaceChildren(headings[lang][motif.place ? 0 : 1] + " ", emphasis);
        title.classList.toggle("sr-long", word.length >= 13);
        prayer.textContent = line;
      }
    };
  }
  function initHero() {
    const hero = document.querySelector(".sr-hero");
    const original = hero?.querySelector(".sr-inside");
    const ring = original?.querySelector(".halo");
    if (!hero || !original || !ring) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let language = "en";
    let current;
    let next = 0;
    let timer;
    let inView = true;
    let generation = 0;
    translated((lang) => {
      language = lang === "la" || lang === "it" ? "en" : lang;
      current?.translate(language);
    });
    const schedule = () => {
      clearTimeout(timer);
      const token = ++generation;
      if (reduced.matches) {
        current?.panel.remove();
        current = void 0;
        original.classList.remove("sr-away");
        next = 0;
        return;
      }
      if (document.hidden || !inView) return;
      const ready = makeSlide(next, ring).catch(() => void 0);
      timer = window.setTimeout(async () => {
        const slide = await ready;
        if (token !== generation) return;
        next = (next + 1) % slides.length;
        if (slide) {
          const previous = current?.panel;
          (previous ?? original).classList.add("sr-away");
          previous?.setAttribute("aria-hidden", "true");
          slide.translate(language);
          hero.append(slide.panel);
          current = slide;
          if (previous) window.setTimeout(() => previous.remove(), 1e3);
        }
        schedule();
      }, duration);
    };
    document.addEventListener("visibilitychange", schedule);
    reduced.addEventListener("change", schedule);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        if (!entry || entry.isIntersecting === inView) return;
        inView = entry.isIntersecting;
        schedule();
      }).observe(hero);
    }
    schedule();
  }

  // src/gallery-names.ts
  var names = {
    "de": {
      "joyful": "Freudenreiche",
      "luminous": "Lichtreiche",
      "sorrowful": "Schmerzhafte",
      "glorious": "Glorreiche",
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
      "joyful": "Joyful",
      "luminous": "Luminous",
      "sorrowful": "Sorrowful",
      "glorious": "Glorious",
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
      "joyful": "Radosne",
      "luminous": "\u015Awiat\u0142a",
      "sorrowful": "Bolesne",
      "glorious": "Chwalebne",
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
      "joyful": "Joyeux",
      "luminous": "Lumineux",
      "sorrowful": "Douloureux",
      "glorious": "Glorieux",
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
      "joyful": "Gozosos",
      "luminous": "Luminosos",
      "sorrowful": "Dolorosos",
      "glorious": "Gloriosos",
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
      "joyful": "Gozosos",
      "luminous": "Luminosos",
      "sorrowful": "Dolorosos",
      "glorious": "Gloriosos",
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
  var copy = {
    de: ["Ein Bild f\xFCr dein Gebet", "Auf dem Weg nach Lourdes oder F\xE1tima? W\xE4hle den Wallfahrtsort als Hintergrund. Wenn du einen Heiligen um F\xFCrsprache bittest, kann dich sein Bild beim Beten begleiten.", "Malerisch", "Grafisch", "Johannes Paul II.", "Im Dashboard ausw\xE4hlen", "Verbinde deinen Rosenkranz und \xF6ffne die Bildergalerie. Dort ist dein Motiv schon ausgew\xE4hlt."],
    pl: ["Obraz do Twojej modlitwy", "Pielgrzymujesz do Lourdes lub Fatimy? Ustaw sanktuarium jako t\u0142o. Gdy prosisz \u015Bwi\u0119tego o wstawiennictwo, jego wizerunek mo\u017Ce Ci towarzyszy\u0107 w modlitwie.", "Malarskie", "Graficzne", "Jan Pawe\u0142 II", "Wybierz w panelu", "Po\u0142\u0105cz r\xF3\u017Caniec i otw\xF3rz galeri\u0119 tapet. Tw\xF3j obraz b\u0119dzie ju\u017C zaznaczony."],
    en: ["A picture for your prayer", "On pilgrimage to Lourdes or F\xE1tima? Choose the shrine as your wallpaper. When you ask a saint to intercede for you, their image can accompany your prayer.", "Painted", "Graphic", "John Paul II", "Choose in the dashboard", "Connect your rosary and open the wallpaper gallery. Your picture will already be selected."],
    fr: ["Une image pour votre pri\xE8re", "En p\xE8lerinage \xE0 Lourdes ou \xE0 F\xE1tima ? Choisissez le sanctuaire comme fond d\u2019\xE9cran. Si vous demandez \xE0 un saint d\u2019interc\xE9der pour vous, son image peut accompagner votre pri\xE8re.", "Peinture", "Graphique", "Jean-Paul II", "Choisir dans le tableau de bord", "Connectez votre chapelet et ouvrez la galerie de fonds. Votre image sera d\xE9j\xE0 s\xE9lectionn\xE9e."],
    es: ["Una imagen para tu oraci\xF3n", "\xBFPeregrinas a Lourdes o F\xE1tima? Elige el santuario como fondo. Si pides la intercesi\xF3n de un santo, su imagen puede acompa\xF1arte al rezar.", "Pict\xF3rico", "Gr\xE1fico", "Juan Pablo II", "Elegir en el panel", "Conecta tu rosario y abre la galer\xEDa de fondos. Tu imagen ya estar\xE1 seleccionada."],
    pt: ["Uma imagem para a tua ora\xE7\xE3o", "Vais em peregrina\xE7\xE3o a Lourdes ou F\xE1tima? Escolhe o santu\xE1rio como fundo. Se pedires a intercess\xE3o de um santo, a sua imagem pode acompanhar a tua ora\xE7\xE3o.", "Pintura", "Gr\xE1fico", "Jo\xE3o Paulo II", "Escolher no painel", "Liga o teu ros\xE1rio e abre a galeria de fundos. A tua imagem j\xE1 estar\xE1 selecionada."]
  };
  function sampleMotifs(pictures, count) {
    const groups = /* @__PURE__ */ new Map();
    for (const { id, category, sources } of pictures) {
      if (!category || !sources["368x448"] || id.endsWith("-graphic")) continue;
      if (!groups.has(category)) groups.set(category, []);
      groups.get(category).push(id);
    }
    function draw(pool) {
      return pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
    }
    const chosen = Array.from(groups.values(), draw);
    const rest = [...groups.values()].flat();
    while (chosen.length < count && rest.length) chosen.push(draw(rest));
    return Array.from({ length: Math.min(count, chosen.length) }, () => draw(chosen));
  }
  var selection;
  function wallpaperPreview(lang, pictures = []) {
    const section = document.getElementById("wallpapers");
    if (!section) return;
    const [title, body, painted, graphic, pope, action, help] = copy[lang] ?? copy.en;
    section.querySelector("h2").textContent = title;
    section.querySelector("p").textContent = body;
    section.querySelector("small").textContent = help;
    const preview = section.querySelector("figure img");
    const link = section.querySelector("a");
    const items = section.querySelectorAll("[data-motif]");
    const styles = section.querySelectorAll("[data-style]");
    const names2 = { lourdes: "Lourdes", fatima: "F\xE1tima", czestochowa: "Cz\u0119stochowa", acutis: names[lang]?.acutis ?? "St. Carlo Acutis", jp2: names[lang]?.jp2 ?? "St. " + pope, faustina: names[lang]?.faustina ?? "St. Faustina Kowalska" };
    const catalog = new Map(pictures.map((p) => [p.id, p]));
    if (pictures.length && !selection) {
      const sample = sampleMotifs(pictures, items.length);
      if (sample.length === items.length && !section.dataset.selected) selection = sample;
    }
    if (selection) items.forEach((button, i) => button.dataset.motif = selection[i]);
    function render() {
      const current = section.dataset.selected || items[0].dataset.motif;
      const mode = section.dataset.variant || "painted";
      const suffix = mode === "graphic" ? "-graphic" : "";
      function display(img, id) {
        const pic = catalog.get(id + suffix) ?? catalog.get(id);
        const key = pic?.id ?? id + suffix;
        const title2 = pic?.title ?? names2[id];
        const src = pic?.sources["368x448"] ?? "design/wallpapers/" + key + ".webp";
        if (img.getAttribute("src") !== src) {
          img.onerror = pic ? () => {
            img.onerror = null;
            img.src = src.startsWith("https://raw.githubusercontent.com/") ? "https://drlechk.github.io/smartrosary-web-installer/wallpaper/gallery/368x448/" + key + ".png" : "https://raw.githubusercontent.com/drlechk/smartrosary-wallpaper/main/img-368x448-png/" + (key.endsWith("-graphic") ? "graphic/" : "") + id + ".png";
          } : null;
          img.src = src;
        }
        return { title: title2, key };
      }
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
      section.querySelector("figcaption").textContent = selected.title + (hasStyles ? " \xB7 " + (suffix ? graphic : painted) : "");
      link.textContent = action;
      const url = new URL(link.href);
      url.searchParams.set("lang", lang);
      url.searchParams.set("wallpaper", selected.key);
      link.href = url.href;
    }
    for (const button of items) button.onclick = () => {
      section.dataset.selected = button.dataset.motif;
      render();
    };
    for (const button of styles) button.onclick = () => {
      section.dataset.variant = button.dataset.style;
      render();
    };
    render();
  }

  // src/gallery.ts
  var strings = {
    de: {
      open: "Alle Bilder ansehen",
      title: "Bildergalerie",
      search: "Name, Ort oder Motiv suchen",
      style: "Stil",
      categories: ["Alle", "Maria", "Jesus", "Geheimnisse", "Heilige", "Gemeinde"],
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
      open: "Zobacz wszystkie obrazy",
      title: "Galeria tapet",
      search: "Szukaj imienia, miejsca lub motywu",
      style: "Styl",
      categories: ["Wszystkie", "Maryja", "Jezus", "Tajemnice", "\u015Awi\u0119ci", "Wsp\xF3lnota"],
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
      open: "View all images",
      title: "Wallpaper gallery",
      search: "Search by name, place or subject",
      style: "Style",
      categories: ["All", "Mary", "Jesus", "Mysteries", "Saints", "Community"],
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
      open: "Voir toutes les images",
      title: "Galerie de fonds d\u2019\xE9cran",
      search: "Nom, lieu ou th\xE8me",
      style: "Style",
      categories: ["Tous", "Marie", "J\xE9sus", "Myst\xE8res", "Saints", "Communaut\xE9"],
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
      open: "Ver todas las im\xE1genes",
      title: "Galer\xEDa de fondos",
      search: "Buscar por nombre, lugar o tema",
      style: "Estilo",
      categories: ["Todos", "Mar\xEDa", "Jes\xFAs", "Misterios", "Santos", "Comunidad"],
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
      open: "Ver todas as imagens",
      title: "Galeria de fundos",
      search: "Pesquisar nome, lugar ou tema",
      style: "Estilo",
      categories: ["Todos", "Maria", "Jesus", "Mist\xE9rios", "Santos", "Comunidade"],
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
    lourdes: "Lourdes",
    pmkdus: "PMK D\xFCsseldorf"
  };
  var sizes = ["368x448", "466", "448x368", "240"];
  var installer = "https://drlechk.github.io/smartrosary-web-installer/";
  var repository = "https://raw.githubusercontent.com/drlechk/smartrosary-wallpaper/main/";
  function collectImages(data, base2) {
    const entries = /* @__PURE__ */ new Map();
    for (const size of sizes) {
      for (const row of data[size] ?? []) {
        if (row.id === "zywyrozaniec" || !/^[\w-]+$/.test(row.id) || typeof row.label !== "string") continue;
        const address = new URL(row.url, base2);
        if (!address.href.startsWith(base2) || !address.pathname.endsWith(".png")) continue;
        const item = entries.get(row.id) ?? { id: row.id, label: row.label, category: row.category, name: row.name, names: row.names, sources: {} };
        item.category ??= row.category;
        item.sources[size] = address.href;
        entries.set(row.id, item);
      }
    }
    return [...entries.values()];
  }
  async function loadGallery() {
    for (const [root, file] of [[repository, "manifest.json"], [installer, "wallpaper/gallery/catalog.json"]]) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 9e3);
      try {
        const response = await fetch(root + file, { signal: controller.signal, cache: "no-cache" });
        if (!response.ok) continue;
        const entries = collectImages(await response.json(), root);
        if (entries.length) return entries;
      } catch {
      } finally {
        clearTimeout(timeout);
      }
    }
    return [];
  }
  function fold(input) {
    return input.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("\u0142", "l").replaceAll("\u0111", "d");
  }
  function describe(entry, lang) {
    const id = entry.id.replace(/-graphic$/, "");
    const style = id === entry.id ? 1 : 2;
    const category = entry.category === "mary" ? 1 : entry.category === "jesus" ? 2 : entry.category === "mysteries" ? 3 : entry.category === "saints" ? 4 : entry.category === "community" ? 5 : id === "pmkdus" ? 5 : places[id] ? 1 : id === "jezus" ? 2 : ["joyful", "luminous", "sorrowful", "glorious"].includes(id) ? 3 : names.en?.[id] ? 4 : 0;
    const title = places[id] ?? entry.names?.[lang] ?? entry.name ?? names[lang]?.[id] ?? entry.label.split(" \xB7 ")[0];
    const t = strings[lang];
    const keywords = fold([
      title,
      id,
      entry.label,
      t.categories[category],
      t.styles[style],
      ...Object.values(entry.names ?? {}),
      ...Object.values(names).map((list) => list[id])
    ].join(" "));
    return { ...entry, category, style, title, keywords };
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
    const close = create(header, "button", "", "\xD7");
    close.setAttribute("aria-label", closeLabel);
    close.onclick = () => dialog.close();
    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    return { dialog, title };
  }
  function showImage(img, entry, size) {
    img.alt = entry.title;
    const src = entry.sources[size];
    img.onerror = () => {
      img.onerror = null;
      if (src.startsWith(installer)) {
        const path = entry.id.replace(/-graphic$/, "") + ".png";
        img.src = repository + "img-" + size + "-png/" + (entry.style === 2 ? "graphic/" : "") + path;
      }
    };
    img.src = src;
  }
  function view(pictures, index, t) {
    const { dialog, title } = popup("sr-view", "", t.close);
    const stage = create(dialog, "div", "sr-stage");
    const previous = create(stage, "button", "", "\u2039");
    const img = create(stage, "img");
    const next = create(stage, "button", "", "\u203A");
    previous.setAttribute("aria-label", t.previous);
    next.setAttribute("aria-label", t.next);
    previous.disabled = next.disabled = pictures.length < 2;
    const bottom = create(dialog, "div", "sr-view-bottom");
    const caption = create(bottom, "span");
    caption.setAttribute("aria-live", "polite");
    const format = create(bottom, "select");
    format.setAttribute("aria-label", t.format);
    let preferred = "368x448";
    function move(delta) {
      index = (index + delta + pictures.length) % pictures.length;
      const picture = pictures[index];
      const available = sizes.filter((s) => picture.sources[s]);
      const size = available.includes(preferred) ? preferred : available[0];
      title.textContent = picture.title;
      caption.textContent = t.styles[picture.style] + " \xB7 " + (index + 1) + " / " + pictures.length;
      format.replaceChildren(...available.map((s) => new Option(s.includes("x") ? s.replace("x", " \xD7 ") : "\u25CB " + s, s)));
      format.value = size;
      format.disabled = available.length === 1;
      showImage(img, picture, size);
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
      if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1);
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
  function browse(lang, initial = 0) {
    const t = strings[lang];
    const { dialog } = popup("sr-browse", t.title, t.close);
    const tools = create(dialog, "div", "sr-filters");
    const search = create(tools, "input");
    search.type = "search";
    search.placeholder = t.search;
    search.setAttribute("aria-label", t.search);
    const styles = create(tools, "select");
    styles.setAttribute("aria-label", t.style);
    t.styles.forEach((s, i) => styles.add(new Option(s, String(i))));
    const tabs = create(dialog, "div", "sr-categories");
    let category = initial;
    const buttons = t.categories.map((label, i) => {
      const button = create(tabs, "button", "", label);
      const badge = create(button, "b", "sr-count");
      badge.setAttribute("aria-hidden", "true");
      button.onclick = () => {
        category = i;
        filter();
      };
      return button;
    });
    const count = create(tabs, "span");
    count.setAttribute("role", "status");
    const grid = create(dialog, "div", "sr-wall-grid");
    const notice = create(dialog, "div", "sr-notice");
    const message = create(notice, "p");
    message.setAttribute("role", "status");
    const action = create(notice, "button");
    let items = [];
    function filter() {
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === category)));
      if (!items.length) return;
      const words = fold(search.value.trim()).split(/\s+/);
      const style = Number(styles.value);
      const matches = items.filter((pic) => (!style || pic.style === style) && words.every((word) => pic.keywords.includes(word)));
      buttons.forEach((button, i) => {
        const n = i ? matches.filter((pic) => pic.category === i).length : matches.length;
        button.querySelector("b").textContent = "(" + n + ")";
        button.setAttribute("aria-description", t.count + " \xB7 " + n);
      });
      const results = category ? matches.filter((pic) => pic.category === category) : matches;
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
        card.onclick = () => view(results, i, t);
      });
      grid.scrollTop = 0;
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
      if (!initialized) wallpaperPreview(lang);
      open.querySelector("span").textContent = strings[lang].open;
      open.onclick = () => browse(lang);
      open.hidden = false;
      void getCatalog().then((entries) => {
        if (!entries.length) return;
        const pictures = entries.map((e) => describe(e, lang));
        initialized = true;
        wallpaperPreview(lang, pictures);
        total.textContent = "(" + pictures.length + ")";
        summary.replaceChildren();
        strings[lang].categories.forEach((label, i) => {
          if (!i) return;
          const n = pictures.filter((pic) => pic.category === i).length;
          if (!n) return;
          const link = create(summary, "button", "", label);
          link.type = "button";
          link.setAttribute("aria-haspopup", "dialog");
          create(link, "b", "sr-count", "(" + n + ")");
          link.onclick = () => browse(lang, i);
        });
      });
    });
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

  // src/hardware.ts
  var copy2 = {
    de: {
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
      trainText: "Im Zug bleibt das Handy in der Tasche. Schalte die Sprachausgabe aus und bete in Stille, Perle f\xFCr Perle.",
      trainAlt: "Smart Rosary auf einem blauen Notizbuch am Zugfenster. Drau\xDFen ziehen H\xFCgel vorbei. Barmherzigkeitskrone.",
      examTitle: "Ein stilles Gebet im H\xF6rsaal",
      examText: "Du f\xFChrst Aufsicht bei einer Klausur. Schalte Stimme und Signalt\xF6ne aus und halte den Smart Rosary diskret in der Hand. So kannst du f\xFCr die Pr\xFCflinge um Ruhe und einen klaren Kopf beten oder ein eigenes Anliegen vor Gott bringen, ohne jemanden zu st\xF6ren.",
      examAlt: "Die Pr\xFCfungsaufsicht h\xE4lt den Smart Rosary in der Hand. Im Hintergrund schreiben Studierende eine Klausur. Ihre Gesichter sind unscharf.",
      eveningTitle: "Ein Gebet am Abend",
      eveningText: "F\xFCr wen m\xF6chtest du heute beten? W\xE4hle ein Gebetsanliegen und lass den Tag mit einem Ges\xE4tz ausklingen.",
      eveningAlt: "Smart Rosary neben einem aufgeschlagenen Gebetbuch, einem Holzkreuz und einer Tasse Tee. Schmerzhafte Geheimnisse.",
      handTitle: "Eine Hand gen\xFCgt",
      handText: "Auch mit der Einkaufst\xFCte am Handgelenk kannst du weiterbeten. Ein kurzer Druck mit dem Daumen auf die untere Seitentaste z\xE4hlt eine Perle weiter, ohne dass du aufs Display schauen musst.",
      handAlt: "Eine Hand h\xE4lt den Smart Rosary, der Daumen liegt auf der unteren Seitentaste. Am Handgelenk h\xE4ngt eine Einkaufst\xFCte. Das Display zeigt die Muttergottes von F\xE1tima und die Taufe Jesu, das erste lichtreiche Geheimnis.",
      mount: "Die abgebildete L\xFCftungshalterung ist noch nicht erh\xE4ltlich. Eine Vorlage f\xFCr den 3D-Druck zu Hause k\xF6nnte demn\xE4chst folgen.",
      pageTitle: "Smart Rosary \u2013 Digitaler Rosenkranz mit Sprachausgabe",
      description: "Entdecke den digitalen Rosenkranz mit Sprachausgabe, Gebetsanliegen und Companion-App. Kostenloses Projekt mit Anleitung und Firmware f\xFCr Waveshare AMOLED 1.8 V2.",
      road: "Ein Gebet f\xFCr unterwegs",
      spoken: "Das Waveshare 1.8 V2 kann dir den Rosenkranz vorbeten. W\xE4hle im geparkten Auto die Lautst\xE4rke und lass beim Wechselgebet Zeit f\xFCr deine Antwort.",
      voice: "Sprachausgabe einrichten",
      example: "Waveshare mit Rosenkranz auf einer L\xFCftungshalterung im geparkten Auto, Beispielansicht. Friedensrosenkranz (Medjugorje).",
      safety: "Beachte die Verkehrsregeln vor Ort und die aktuelle Verkehrslage. Du bist f\xFCr die sichere Befestigung und Nutzung verantwortlich. Bediene das Ger\xE4t nur, wenn du sicher geparkt hast. Sch\xFCtze dich und alle anderen. Sicht, Geh\xF6r und Aufmerksamkeit m\xFCssen frei bleiben.",
      motto: "Ein Ave Maria mehr.",
      mission: "Wenn du mit Smart Rosary auch nur ein einziges Gebet mehr sprichst, haben wir unser Ziel erreicht.",
      title: "Du besorgst die Hardware. Wir liefern die Software.",
      project: "Smart Rosary ist kostenlos und in wenigen Schritten installiert. Das Projekt ist nicht kommerziell. Wir verkaufen keine Hardware.",
      independence: "Wir sind in keiner Weise mit Waveshare verbunden. F\xFCr Smart Rosary nutzen wir dieses universell einsetzbare Entwicklungsboard, weil du es selbst programmieren kannst.",
      assembly: "Akku einbauen \xB7 Waveshare-Video",
      battery: "W\xE4hle bei Waveshare unbedingt die Variante mit Geh\xE4use (1.8-EN) und Akku.",
      ready: "Pr\xFCfe auf der R\xFCckseite, ob du Version V2 hast. Schlie\xDFe das Ger\xE4t per USB an und w\xE4hle im Web-Installer das 1,8-Zoll-Modell im Hoch- oder Querformat.",
      custom: "Die meisten anderen Modelle verwenden eigens entwickelte Hardware und brauchen ein 3D-gedrucktes Geh\xE4use. Die Druckdateien stellen wir nach und nach bereit.",
      display: "Rosenkranz mit leuchtenden Perlen um das Bild der Muttergottes von F\xE1tima",
      credit: "Smart Rosary auf dem Waveshare \xB7 Hochformat",
      details: "Ger\xE4t bei Waveshare ansehen",
      flash: "Firmware installieren",
      join: "Smart Rosary mitgestalten",
      contribute: "Eine Idee, eine bessere \xDCbersetzung oder ein Fehler, den du entdeckt hast? Auf GitHub ist jeder Beitrag willkommen. Den Quellcode der Firmware ver\xF6ffentlichen wir dort demn\xE4chst.",
      github: "Auf GitHub mitmachen"
    },
    en: {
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
      trainText: "On the train, leave your phone in your pocket. Turn off spoken prayers and pray in silence, one bead at a time.",
      trainAlt: "Smart Rosary on a blue notebook by a train window overlooking rolling hills. Divine Mercy Chaplet.",
      examTitle: "A quiet prayer in the lecture hall",
      examText: "While supervising an exam, turn off speech and sound cues and cradle Smart Rosary discreetly in your hand. Pray for the students to feel calm and think clearly, or for an intention of your own, without disturbing anyone.",
      examAlt: "An invigilator holds Smart Rosary. In the background, students write their exam, their faces out of focus.",
      eveningTitle: "An evening prayer",
      eveningText: "Who would you like to pray for today? Choose an intention and end the day with a decade of the Rosary.",
      eveningAlt: "Smart Rosary beside an open prayer book, a wooden cross and a cup of tea. Sorrowful Mysteries.",
      handTitle: "One hand is enough",
      handText: "Even with a shopping bag on your wrist, you can keep praying. A quick press of the lower side button with your thumb moves you to the next bead without looking at the screen.",
      handAlt: "A hand holds Smart Rosary with the thumb resting on the lower side button and a shopping bag hanging from the wrist. The display shows Our Lady of F\xE1tima and the Baptism of Jesus, the first Luminous Mystery.",
      mount: "The vent mount shown is not yet available. A file for 3D printing at home may follow soon.",
      pageTitle: "Smart Rosary \u2013 Digital rosary with spoken prayers",
      description: "Pray with spoken guidance, personal intentions and the companion app. Explore this free project, the user guide and firmware for Waveshare AMOLED 1.8 V2.",
      road: "A prayer for the journey",
      spoken: "The Waveshare 1.8 V2 can lead you through the Rosary aloud. Set the volume while parked and use response mode to leave time for your part.",
      voice: "Set up spoken prayer",
      example: "Illustration of the Waveshare on an air vent mount in a parked car. Peace Rosary (Medjugorje).",
      safety: "Follow local traffic laws and adapt to road conditions. You are responsible for safe mounting and use. Only operate the device when safely parked. Protect yourself and others by keeping your view, hearing and attention clear.",
      motto: "One more Hail Mary.",
      mission: "If Smart Rosary helps you say even one more prayer, we\u2019ve reached our goal.",
      title: "You bring the hardware. We provide the software.",
      project: "Smart Rosary is free and takes just a few steps to install. This is a non-commercial project. We do not sell hardware.",
      independence: "We have no affiliation with Waveshare. We chose this general-purpose development board for Smart Rosary because you can program it yourself.",
      assembly: "Install the battery \xB7 Waveshare video",
      battery: "When ordering from Waveshare, be sure to choose the version with a case (1.8-EN) and battery.",
      ready: "Check the label on the back for V2, connect the device via USB and select the 1.8-inch portrait or landscape profile in the web installer.",
      custom: "Most other models use custom hardware and need a 3D-printed enclosure. We will publish the print files as they become available.",
      display: "Rosary with glowing beads framing Our Lady of F\xE1tima",
      credit: "Smart Rosary on Waveshare \xB7 Portrait mode",
      details: "View device at Waveshare",
      flash: "Install firmware",
      join: "Help improve Smart Rosary",
      contribute: "Ideas, translations and bug reports are welcome on GitHub. We will publish the firmware source code there soon.",
      github: "Contribute on GitHub"
    },
    pl: {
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
      trainText: "W poci\u0105gu telefon mo\u017Ce zosta\u0107 w kieszeni. Wy\u0142\u0105cz g\u0142os i m\xF3dl si\u0119 w ciszy, paciorek po paciorku.",
      trainAlt: "Smart Rosary na niebieskim notesie przy oknie poci\u0105gu. Za oknem wida\u0107 wzg\xF3rza. Koronka do Mi\u0142osierdzia Bo\u017Cego.",
      examTitle: "Cicha modlitwa w auli",
      examText: "Czuwasz nad przebiegiem egzaminu? Wy\u0142\u0105cz g\u0142os i sygna\u0142y d\u017Awi\u0119kowe. Trzymaj\u0105c dyskretnie Smart Rosary w d\u0142oni, mo\u017Cesz modli\u0107 si\u0119 o spok\xF3j i jasno\u015B\u0107 umys\u0142u dla zdaj\u0105cych albo we w\u0142asnej intencji, nikomu nie przeszkadzaj\u0105c.",
      examAlt: "W d\u0142oni osoby pilnuj\u0105cej egzaminu wida\u0107 Smart Rosary. W tle studenci pisz\u0105 egzamin. Ich twarze s\u0105 nieostre.",
      eveningTitle: "Wieczorna modlitwa",
      eveningText: "Za kogo chcesz si\u0119 dzi\u015B pomodli\u0107? Wybierz intencj\u0119 i zako\u0144cz dzie\u0144 dziesi\u0105tk\u0105 r\xF3\u017Ca\u0144ca.",
      eveningAlt: "Smart Rosary obok otwartego modlitewnika, drewnianego krzy\u017Cyka i fili\u017Canki herbaty. Tajemnice bolesne.",
      handTitle: "Wystarczy jedna r\u0119ka",
      handText: "Mo\u017Cesz modli\u0107 si\u0119 dalej, nawet z torb\u0105 zakup\xF3w na nadgarstku. Wystarczy kr\xF3tko nacisn\u0105\u0107 kciukiem dolny przycisk boczny, aby przej\u015B\u0107 do nast\u0119pnego paciorka bez patrzenia na ekran.",
      handAlt: "D\u0142o\u0144 trzyma Smart Rosary, a kciuk spoczywa na dolnym przycisku bocznym. Na nadgarstku wisi torba z zakupami. Na ekranie wida\u0107 Matk\u0119 Bo\u017C\u0105 Fatimsk\u0105 i chrzest Jezusa, pierwsz\u0105 tajemnic\u0119 \u015Bwiat\u0142a.",
      mount: "Pokazany uchwyt do kratki nawiewu nie jest jeszcze dost\u0119pny. Wkr\xF3tce mo\u017Ce pojawi\u0107 si\u0119 plik do samodzielnego wydruku 3D.",
      pageTitle: "Smart Rosary \u2013 Cyfrowy r\xF3\u017Caniec z modlitw\u0105 g\u0142osow\u0105",
      description: "Poznaj cyfrowy r\xF3\u017Caniec z modlitw\u0105 g\u0142osow\u0105, intencjami i aplikacj\u0105 mobiln\u0105. Bezp\u0142atny projekt, instrukcja i oprogramowanie dla Waveshare AMOLED 1.8 V2.",
      road: "Modlitwa w drodze",
      spoken: "Waveshare 1.8 V2 mo\u017Ce prowadzi\u0107 r\xF3\u017Caniec na g\u0142os. W zaparkowanym samochodzie ustaw g\u0142o\u015Bno\u015B\u0107 i w\u0142\u0105cz tryb naprzemienny, aby mie\u0107 czas na odpowied\u017A.",
      voice: "Skonfiguruj g\u0142os",
      example: "Wizualizacja urz\u0105dzenia Waveshare w uchwycie na kratce wentylacyjnej zaparkowanego auta. R\xF3\u017Caniec pokoju (Medjugorje).",
      safety: "Przestrzegaj miejscowych przepis\xF3w i uwzgl\u0119dniaj warunki na drodze. Odpowiadasz za bezpieczne mocowanie i korzystanie z urz\u0105dzenia. Obs\u0142uguj je tylko po bezpiecznym zaparkowaniu. Dla bezpiecze\u0144stwa swojego i innych zadbaj o widoczno\u015B\u0107, s\u0142yszalno\u015B\u0107 i pe\u0142n\u0105 uwag\u0119 na drodze.",
      motto: "Jedno \u201EZdrowa\u015B Maryjo\u201D wi\u0119cej.",
      mission: "Je\u015Bli dzi\u0119ki Smart Rosary pomodlisz si\u0119 cho\u0107 raz wi\u0119cej, osi\u0105gn\u0119li\u015Bmy nasz cel.",
      title: "Ty wybierasz sprz\u0119t. My dostarczamy oprogramowanie.",
      project: "Smart Rosary jest bezp\u0142atny, a instalacja zajmuje tylko kilka krok\xF3w. Projekt jest niekomercyjny. Nie sprzedajemy sprz\u0119tu.",
      independence: "Nie jeste\u015Bmy w \u017Caden spos\xF3b powi\u0105zani z firm\u0105 Waveshare. Do projektu Smart Rosary wybrali\u015Bmy t\u0119 uniwersaln\u0105 p\u0142ytk\u0119 rozwojow\u0105, poniewa\u017C mo\u017Cesz j\u0105 samodzielnie zaprogramowa\u0107.",
      assembly: "Monta\u017C akumulatora \xB7 Film Waveshare",
      battery: "W sklepie Waveshare koniecznie wybierz wersj\u0119 z obudow\u0105 (1.8-EN) i akumulatorem.",
      ready: "Sprawd\u017A oznaczenie V2 z ty\u0142u urz\u0105dzenia, pod\u0142\u0105cz je przez USB i w instalatorze wybierz model 1,8 cala w orientacji pionowej lub poziomej.",
      custom: "Wi\u0119kszo\u015B\u0107 pozosta\u0142ych modeli wykorzystuje autorsk\u0105 elektronik\u0119 i wymaga obudowy wydrukowanej w 3D. Pliki do druku b\u0119dziemy udost\u0119pnia\u0107 stopniowo.",
      display: "R\xF3\u017Caniec ze \u015Bwiec\u0105cymi paciorkami wok\xF3\u0142 wizerunku Matki Bo\u017Cej Fatimskiej",
      credit: "Smart Rosary na urz\u0105dzeniu Waveshare \xB7 Widok pionowy",
      details: "Zobacz urz\u0105dzenie w Waveshare",
      flash: "Zainstaluj oprogramowanie",
      join: "Rozwijaj z nami Smart Rosary",
      contribute: "Masz pomys\u0142, lepsze t\u0142umaczenie lub chcesz zg\u0142osi\u0107 b\u0142\u0105d? Zapraszamy do wsp\xF3\u0142pracy na GitHubie. Wkr\xF3tce opublikujemy tam kod \u017Ar\xF3d\u0142owy oprogramowania urz\u0105dzenia.",
      github: "Do\u0142\u0105cz na GitHubie"
    },
    fr: {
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
      trainText: "Dans le train, gardez votre t\xE9l\xE9phone dans votre poche. D\xE9sactivez la voix et priez en silence, grain apr\xE8s grain.",
      trainAlt: "Le Smart Rosary repose sur un carnet bleu pr\xE8s de la fen\xEAtre du train. Des collines d\xE9filent au loin. Chapelet de la Mis\xE9ricorde divine.",
      examTitle: "Une pri\xE8re discr\xE8te en amphi",
      examText: "Vous surveillez un examen. Coupez la voix et les signaux sonores et gardez le Smart Rosary au creux de la main. Sans d\xE9ranger personne, priez pour que les \xE9tudiants trouvent le calme et la lucidit\xE9, ou confiez une intention personnelle.",
      examAlt: "La personne qui surveille l\u2019examen tient le Smart Rosary dans sa main. Au second plan, les \xE9tudiants \xE9crivent, les visages flous.",
      eveningTitle: "La pri\xE8re du soir",
      eveningText: "Pour qui aimeriez-vous prier ce soir ? Choisissez une intention et terminez la journ\xE9e par une dizaine de chapelet.",
      eveningAlt: "Le Smart Rosary \xE0 c\xF4t\xE9 d\u2019un livre de pri\xE8res ouvert, d\u2019une croix en bois et d\u2019une tasse de th\xE9. Myst\xE8res douloureux.",
      handTitle: "Une seule main suffit",
      handText: "M\xEAme avec un sac de courses au poignet, vous pouvez continuer \xE0 prier. Une br\xE8ve pression du pouce sur le bouton lat\xE9ral inf\xE9rieur suffit pour passer au grain suivant sans regarder l\u2019\xE9cran.",
      handAlt: "Une main tient le Smart Rosary, le pouce pos\xE9 sur le bouton lat\xE9ral inf\xE9rieur. Un sac de courses est suspendu au poignet. L\u2019\xE9cran montre Notre-Dame de F\xE1tima et le bapt\xEAme de J\xE9sus, premier myst\xE8re lumineux.",
      mount: "Le support de grille d\u2019a\xE9ration illustr\xE9 n\u2019est pas encore disponible. Un fichier \xE0 imprimer en 3D chez soi pourrait bient\xF4t \xEAtre propos\xE9.",
      pageTitle: "Smart Rosary \u2013 Chapelet num\xE9rique avec pri\xE8res audio",
      description: "D\xE9couvrez le chapelet num\xE9rique avec pri\xE8res audio, intentions et application mobile. Projet gratuit, guide et micrologiciel pour Waveshare AMOLED 1.8 V2.",
      road: "Une pri\xE8re en chemin",
      spoken: "Le Waveshare 1.8 V2 peut r\xE9citer le chapelet \xE0 voix haute. Une fois gar\xE9, r\xE9glez le volume et choisissez la pri\xE8re altern\xE9e pour avoir le temps de r\xE9pondre.",
      voice: "Configurer la voix",
      example: "Illustration du Waveshare sur une grille d\u2019a\xE9ration dans une voiture en stationnement. Chapelet de la paix (Medjugorje).",
      safety: "Respectez le code de la route local et les conditions de circulation. Vous \xEAtes responsable de la fixation et de l\u2019utilisation de l\u2019appareil. Manipulez-le uniquement apr\xE8s avoir stationn\xE9 en s\xE9curit\xE9. Pour votre s\xE9curit\xE9 et celle de tous, pr\xE9servez votre visibilit\xE9, votre \xE9coute et votre attention.",
      motto: "Un \xAB Je vous salue, Marie \xBB de plus.",
      mission: "Si Smart Rosary vous aide \xE0 dire ne serait-ce qu\u2019une pri\xE8re de plus, nous avons atteint notre but.",
      title: "Vous choisissez le mat\xE9riel. Nous fournissons le logiciel.",
      project: "Smart Rosary est gratuit et s\u2019installe en quelques \xE9tapes. Ce projet est non commercial. Nous ne vendons pas de mat\xE9riel.",
      independence: "Nous n\u2019avons aucun lien avec Waveshare. Nous avons choisi cette carte de d\xE9veloppement polyvalente pour Smart Rosary parce que vous pouvez la programmer vous-m\xEAme.",
      assembly: "Installer la batterie \xB7 Vid\xE9o Waveshare",
      battery: "Chez Waveshare, choisissez bien la version avec bo\xEEtier (1.8-EN) et batterie.",
      ready: "V\xE9rifiez la mention V2 au dos, branchez l\u2019appareil en USB et s\xE9lectionnez le mod\xE8le 1,8 pouce en mode portrait ou paysage dans l\u2019installateur web.",
      custom: "La plupart des autres mod\xE8les utilisent une \xE9lectronique sur mesure et n\xE9cessitent un bo\xEEtier imprim\xE9 en 3D. Nous publierons les fichiers d\u2019impression au fur et \xE0 mesure.",
      display: "Chapelet aux grains lumineux autour de Notre-Dame de F\xE1tima",
      credit: "Smart Rosary sur Waveshare \xB7 Mode portrait",
      details: "Voir l\u2019appareil chez Waveshare",
      flash: "Installer le micrologiciel",
      join: "Participez \xE0 Smart Rosary",
      contribute: "Vos id\xE9es, traductions et signalements de bugs sont les bienvenus sur GitHub. Nous y publierons prochainement le code source du micrologiciel.",
      github: "Contribuer sur GitHub"
    },
    es: {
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
      trainText: "En el tren, deja el m\xF3vil en el bolsillo. Desactiva la voz y reza en silencio, cuenta a cuenta.",
      trainAlt: "Smart Rosary sobre un cuaderno azul junto a la ventana del tren, con colinas al fondo. Coronilla de la Divina Misericordia.",
      examTitle: "Una oraci\xF3n en silencio en el aula",
      examText: "Mientras vigilas un examen, desactiva la voz y los avisos sonoros. Con el Smart Rosary discretamente en la mano, puedes pedir calma y claridad para los estudiantes o rezar por una intenci\xF3n propia sin molestar a nadie.",
      examAlt: "La persona que vigila el examen sostiene el Smart Rosary. Al fondo, los estudiantes escriben con los rostros desenfocados.",
      eveningTitle: "Una oraci\xF3n al anochecer",
      eveningText: "\xBFPor qui\xE9n te gustar\xEDa rezar hoy? Elige una intenci\xF3n y termina el d\xEDa con una decena del rosario.",
      eveningAlt: "Smart Rosary junto a un libro de oraciones abierto, una cruz de madera y una taza de t\xE9. Misterios dolorosos.",
      handTitle: "Basta una mano",
      handText: "Puedes seguir rezando incluso con la bolsa de la compra colgada de la mu\xF1eca. Pulsa brevemente el bot\xF3n lateral inferior con el pulgar para pasar a la siguiente cuenta sin mirar la pantalla.",
      handAlt: "Una mano sostiene el Smart Rosary con el pulgar sobre el bot\xF3n lateral inferior y una bolsa de la compra colgada de la mu\xF1eca. La pantalla muestra a Nuestra Se\xF1ora de F\xE1tima y el bautismo de Jes\xFAs, el primer misterio luminoso.",
      mount: "El soporte para la rejilla de ventilaci\xF3n a\xFAn no est\xE1 disponible. Es posible que pronto se publique un archivo para imprimirlo en 3D en casa.",
      pageTitle: "Smart Rosary \u2013 Rosario digital con oraciones en audio",
      description: "Descubre el rosario digital con oraciones en audio, intenciones y aplicaci\xF3n m\xF3vil. Proyecto gratuito con gu\xEDa y firmware para Waveshare AMOLED 1.8 V2.",
      road: "Una oraci\xF3n en el camino",
      spoken: "El Waveshare 1.8 V2 puede guiarte en el rezo del rosario en voz alta. Con el coche aparcado, ajusta el volumen y elige el modo alternado para tener tiempo de responder.",
      voice: "Configurar la voz",
      example: "Ilustraci\xF3n del Waveshare en la rejilla de ventilaci\xF3n de un coche aparcado. Rosario de la paz (Medjugorje).",
      safety: "Respeta las normas de tr\xE1fico locales y las condiciones de la v\xEDa. Eres responsable de la fijaci\xF3n y del uso seguro del dispositivo. Man\xE9jalo solo cuando est\xE9s aparcado en un lugar seguro. Por tu seguridad y la de los dem\xE1s, evita que limite tu visi\xF3n, audici\xF3n o atenci\xF3n.",
      motto: "Un avemar\xEDa m\xE1s.",
      mission: "Si Smart Rosary te ayuda a rezar aunque sea una oraci\xF3n m\xE1s, habremos cumplido nuestro prop\xF3sito.",
      title: "T\xFA consigues el dispositivo. Nosotros ponemos el software.",
      project: "Smart Rosary es gratuito y se instala en pocos pasos. Es un proyecto sin fines comerciales. No vendemos dispositivos.",
      independence: "No tenemos ning\xFAn v\xEDnculo con Waveshare. Elegimos esta placa de desarrollo de uso general para Smart Rosary porque puedes programarla por tu cuenta.",
      assembly: "Instalar la bater\xEDa \xB7 V\xEDdeo de Waveshare",
      battery: "Al comprar en Waveshare, aseg\xFArate de elegir la versi\xF3n con carcasa (1.8-EN) y bater\xEDa.",
      ready: "Comprueba que la etiqueta trasera indique V2, conecta el dispositivo por USB y elige el modelo de 1,8 pulgadas en orientaci\xF3n vertical u horizontal en el instalador web.",
      custom: "La mayor\xEDa de los dem\xE1s modelos usan electr\xF3nica a medida y necesitan una carcasa impresa en 3D. Publicaremos los archivos de impresi\xF3n poco a poco.",
      display: "Rosario con cuentas luminosas alrededor de la Virgen de F\xE1tima",
      credit: "Smart Rosary en Waveshare \xB7 Modo vertical",
      details: "Ver dispositivo en Waveshare",
      flash: "Instalar firmware",
      join: "Ayuda a mejorar Smart Rosary",
      contribute: "Tus ideas, traducciones y avisos de errores son bienvenidos en GitHub. Pronto publicaremos all\xED el c\xF3digo fuente del firmware.",
      github: "Colaborar en GitHub"
    },
    pt: {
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
      trainText: "No comboio, deixe o telem\xF3vel no bolso. Desative a voz e reze em sil\xEAncio, conta a conta.",
      trainAlt: "Smart Rosary sobre um caderno azul junto \xE0 janela do comboio, com colinas ao fundo. Ter\xE7o da Divina Miseric\xF3rdia.",
      examTitle: "Uma ora\xE7\xE3o em sil\xEAncio no anfiteatro",
      examText: "Ao vigiar um exame, desligue a voz e os sinais sonoros. Com o Smart Rosary discretamente na m\xE3o, pode pedir serenidade e clareza de pensamento para os estudantes ou rezar por uma inten\xE7\xE3o pessoal sem perturbar ningu\xE9m.",
      examAlt: "A pessoa que vigia o exame segura o Smart Rosary. Ao fundo, os estudantes escrevem e os seus rostos est\xE3o desfocados.",
      eveningTitle: "Uma ora\xE7\xE3o ao fim do dia",
      eveningText: "Por quem gostaria de rezar hoje? Escolha uma inten\xE7\xE3o e termine o dia com uma dezena do ter\xE7o.",
      eveningAlt: "Smart Rosary junto a um livro de ora\xE7\xF5es aberto, uma cruz de madeira e uma ch\xE1vena de ch\xE1. Mist\xE9rios dolorosos.",
      handTitle: "Basta uma m\xE3o",
      handText: "Mesmo com o saco das compras no pulso, pode continuar a rezar. Prima brevemente o bot\xE3o lateral inferior com o polegar para passar \xE0 conta seguinte sem olhar para o ecr\xE3.",
      handAlt: "Uma m\xE3o segura o Smart Rosary com o polegar sobre o bot\xE3o lateral inferior. Um saco de compras est\xE1 pendurado no pulso. O ecr\xE3 mostra Nossa Senhora de F\xE1tima e o batismo de Jesus, o primeiro mist\xE9rio luminoso.",
      mount: "O suporte para a grelha de ventila\xE7\xE3o ainda n\xE3o est\xE1 dispon\xEDvel. Em breve poder\xE1 ser publicado um ficheiro para impress\xE3o 3D em casa.",
      pageTitle: "Smart Rosary \u2013 Ter\xE7o digital com ora\xE7\xF5es em \xE1udio",
      description: "Conhe\xE7a o ter\xE7o digital com ora\xE7\xF5es em \xE1udio, inten\xE7\xF5es e aplica\xE7\xE3o m\xF3vel. Projeto gratuito com guia e firmware para Waveshare AMOLED 1.8 V2.",
      road: "Uma ora\xE7\xE3o a caminho",
      spoken: "O Waveshare 1.8 V2 pode guiar a ora\xE7\xE3o do ter\xE7o em voz alta. Com o carro estacionado, ajuste o volume e escolha o modo alternado para ter tempo de responder.",
      voice: "Configurar a voz",
      example: "Ilustra\xE7\xE3o do Waveshare na grelha de ventila\xE7\xE3o de um carro estacionado. Ros\xE1rio da paz (Medjugorje).",
      safety: "Respeite as regras de tr\xE2nsito locais e as condi\xE7\xF5es da estrada. \xC9 respons\xE1vel pela fixa\xE7\xE3o e utiliza\xE7\xE3o segura do dispositivo. Manuseie-o apenas depois de estacionar em seguran\xE7a. Para sua prote\xE7\xE3o e a dos outros, mantenha a visibilidade, a audi\xE7\xE3o e a aten\xE7\xE3o na estrada.",
      motto: "Uma Ave-Maria a mais.",
      mission: "Se o Smart Rosary ajudar a rezar nem que seja mais uma ora\xE7\xE3o, j\xE1 alcan\xE7\xE1mos o nosso objetivo.",
      title: "Escolha o equipamento. N\xF3s fornecemos o software.",
      project: "O Smart Rosary \xE9 gratuito e instala-se em poucos passos. O projeto n\xE3o tem fins comerciais. N\xE3o vendemos equipamentos.",
      independence: "N\xE3o temos qualquer liga\xE7\xE3o \xE0 Waveshare. Escolhemos esta placa de desenvolvimento de uso geral para o Smart Rosary porque pode program\xE1-la por sua conta.",
      assembly: "Instalar a bateria \xB7 V\xEDdeo da Waveshare",
      battery: "Ao encomendar na Waveshare, certifique-se de que escolhe a vers\xE3o com caixa (1.8-EN) e bateria.",
      ready: "Confirme a indica\xE7\xE3o V2 no verso, ligue o dispositivo por USB e selecione no instalador web o modelo de 1,8 polegadas na vertical ou na horizontal.",
      custom: "A maioria dos outros modelos usa eletr\xF3nica feita \xE0 medida e requer uma caixa impressa em 3D. Vamos publicar os ficheiros de impress\xE3o gradualmente.",
      display: "Ter\xE7o com contas luminosas \xE0 volta de Nossa Senhora de F\xE1tima",
      credit: "Smart Rosary no Waveshare \xB7 Modo vertical",
      details: "Ver dispositivo na Waveshare",
      flash: "Instalar firmware",
      join: "Ajude a melhorar o Smart Rosary",
      contribute: "Partilhe ideias, melhore tradu\xE7\xF5es ou comunique erros no GitHub. Em breve publicaremos a\xED o c\xF3digo-fonte do firmware.",
      github: "Colaborar no GitHub"
    }
  };
  function hardware(locale2) {
    const labels2 = copy2[locale2 === "it" || locale2 === "la" ? "en" : locale2];
    document.title = labels2.pageTitle;
    const socialTitle = document.querySelector('meta[property="og:title"]');
    if (socialTitle) socialTitle.content = labels2.pageTitle;
    for (const meta of document.querySelectorAll('meta[name=description],meta[property="og:description"]')) {
      meta.content = labels2.description;
    }
    const screen = document.querySelector(".sr-display");
    const example = document.querySelector(".sr-road img");
    const hand = document.querySelector(".sr-hand img");
    if (hand) hand.alt = labels2.handAlt;
    const train = document.querySelector(".sr-train");
    const evening = document.querySelector(".sr-evening");
    const exam = document.querySelector(".sr-exam");
    if (exam) exam.alt = labels2.examAlt;
    if (train) train.alt = labels2.trainAlt;
    if (evening) evening.alt = labels2.eveningAlt;
    if (example) example.alt = labels2.example;
    if (screen) screen.alt = labels2.display;
    for (const element2 of document.querySelectorAll("[data-hardware]")) {
      element2.textContent = labels2[element2.dataset.hardware];
    }
  }

  // src/companion.ts
  var views = ["home", "device", "history", "statistics"];
  var captions = {
    de: ["Dein Gebetsverlauf auf dem Smartphone", "Verbinde deinen Rosenkranz per Bluetooth. Sieh nach, welche Geheimnisse du diese Woche gebetet hast und wie viel Zeit du dir daf\xFCr genommen hast.", "Waveshare AMOLED 1.8 V2 \xB7 Live-Ansicht im Hochformat", "Gebetsverlauf", "Statistik", "Vorschau schlie\xDFen"],
    en: ["Your prayer history on your phone", "Connect your rosary via Bluetooth. See which mysteries you prayed this week and how much time you spent in prayer.", "Waveshare AMOLED 1.8 V2 \xB7 Portrait live view", "Prayer history", "Statistics", "Close preview"],
    pl: ["Historia modlitwy w telefonie", "Po\u0142\u0105cz r\xF3\u017Caniec przez Bluetooth. Zobacz, kt\xF3re tajemnice rozwa\u017Casz w tym tygodniu i ile czasu po\u015Bwi\u0119casz na modlitw\u0119.", "Waveshare AMOLED 1.8 V2 \xB7 Podgl\u0105d na \u017Cywo w pionie", "Historia modlitwy", "Statystyki", "Zamknij podgl\u0105d"],
    fr: ["Votre historique de pri\xE8re sur votre t\xE9l\xE9phone", "Connectez votre chapelet par Bluetooth. Retrouvez les myst\xE8res m\xE9dit\xE9s cette semaine et le temps consacr\xE9 \xE0 la pri\xE8re.", "Waveshare AMOLED 1.8 V2 \xB7 Vue en direct au format portrait", "Historique de pri\xE8re", "Statistiques", "Fermer l\u2019aper\xE7u"],
    es: ["Tu historial de oraci\xF3n en el m\xF3vil", "Conecta tu rosario por Bluetooth. Consulta qu\xE9 misterios has rezado esta semana y cu\xE1nto tiempo has dedicado a la oraci\xF3n.", "Waveshare AMOLED 1.8 V2 \xB7 Vista en directo en vertical", "Historial de oraci\xF3n", "Estad\xEDsticas", "Cerrar vista previa"],
    pt: ["O seu hist\xF3rico de ora\xE7\xE3o no telem\xF3vel", "Ligue o ros\xE1rio por Bluetooth. Veja os mist\xE9rios que rezou esta semana e quanto tempo dedicou \xE0 ora\xE7\xE3o.", "Waveshare AMOLED 1.8 V2 \xB7 Vista em direto na vertical", "Hist\xF3rico de ora\xE7\xE3o", "Estat\xEDsticas", "Fechar pr\xE9-visualiza\xE7\xE3o"]
  };
  function companion() {
    const dialog = document.querySelector("#app-preview");
    if (!dialog) return;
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
      const labels2 = captions[lang] ?? captions.en;
      const heading = document.querySelector("#app-heading");
      const description = document.querySelector("#app-description");
      if (heading) heading.textContent = labels2[0];
      if (description) description.textContent = labels2[1];
      const home = { de: "Startseite", en: "Home", pl: "Ekran g\u0142\xF3wny", fr: "Accueil", es: "Inicio", pt: "In\xEDcio", it: "Home", la: "Home" };
      const alts = { home: home[lang], device: labels2[2], history: labels2[3], statistics: labels2[4] };
      dialog.querySelector("button").setAttribute("aria-label", labels2[5]);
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
      if (anchor.getAttribute("href")?.startsWith("#")) continue;
      const url = new URL(anchor.href, location.href);
      const published = url.hostname === "drlechk.github.io" && /^\/smartrosary(?:-(?:dashboard|web-installer|howto|history-editor|intentions(?:-editor)?|audio))?\//.test(url.pathname);
      const local = root.dataset.site === "landing-page" && url.origin === location.origin;
      if (!(published || local) || !/(?:\/|\.html)$/.test(url.pathname)) continue;
      url.searchParams.set(url.pathname.includes("/smartrosary-audio/") ? "ui" : "lang", lang);
      if (anchor.href !== url.href) anchor.href = url.href;
    }
    const current = new URL(location.href);
    const parameter = root.dataset.site === "audio" ? "ui" : "lang";
    if (current.searchParams.has(parameter) && current.searchParams.get(parameter) !== lang) {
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
  var product = {
    de: [
      "Ein digitaler Rosenkranz f\xFCr die Hand. W\xE4hle ein Geheimnis und gehe mit jedem Tastendruck eine Perle weiter. Dein Smartphone kann in der Tasche bleiben.",
      "Beten im eigenen Rhythmus",
      "Den Faden behalten",
      "Auf dem Display siehst du die aktuelle Perle und das Geheimnis. Nach einer Pause kannst du beim letzten Stand weiterbeten.",
      "Das erste Gebet",
      "F\xFCr jemanden beten",
      "Hinterlege ein pers\xF6nliches Anliegen oder lade einen gemeinsamen Gebetsplan. Mit einem Startdatum erscheint das passende Anliegen zur richtigen Zeit.",
      "Anliegen entdecken",
      "Eine Stimme, die begleitet",
      "Auf Modellen mit Tonausgabe kannst du mit einer Stimme beten. Beim Wechselgebet bleibt Zeit f\xFCr deine Antwort.",
      "Stimmen anh\xF6ren",
      "Einrichten und verwalten",
      "Zum Ger\xE4tehandbuch"
    ],
    en: [
      "A digital rosary that fits in your hand. Choose a mystery and press the button to move one bead at a time. Your phone can stay in your pocket.",
      "Pray at your own pace",
      "Keep your place",
      "The display shows your current bead and mystery. After a pause, you can pick up where you left off.",
      "Your first prayer",
      "Pray for someone",
      "Add a personal intention or load a shared prayer plan. A start date brings each intention to the screen at the right time.",
      "Explore intentions",
      "A voice to pray with",
      "On models with audio, choose a voice to accompany you. In call and response, the recording pauses for your reply.",
      "Listen to voices",
      "Set up and manage",
      "Open the device manual"
    ],
    pl: [
      "Cyfrowy r\xF3\u017Caniec, kt\xF3ry mie\u015Bci si\u0119 w d\u0142oni. Wybierz tajemnic\u0119 i przechod\u017A do kolejnych paciork\xF3w jednym naci\u015Bni\u0119ciem przycisku. Telefon mo\u017Ce zosta\u0107 w kieszeni.",
      "M\xF3dl si\u0119 we w\u0142asnym rytmie",
      "Nie zgub miejsca",
      "Na ekranie widzisz aktualny paciorek i tajemnic\u0119. Po przerwie mo\u017Cesz wr\xF3ci\u0107 do miejsca, w kt\xF3rym ko\u0144czysz modlitw\u0119.",
      "Pierwsza modlitwa",
      "M\xF3dl si\u0119 za kogo\u015B",
      "Zapisz w\u0142asn\u0105 intencj\u0119 lub wczytaj wsp\xF3lny plan modlitwy. Dzi\u0119ki dacie rozpocz\u0119cia w\u0142a\u015Bciwa intencja pojawi si\u0119 w odpowiednim czasie.",
      "Poznaj intencje",
      "G\u0142os do wsp\xF3lnej modlitwy",
      "W modelach z d\u017Awi\u0119kiem wybierz g\u0142os, kt\xF3ry b\u0119dzie Ci towarzyszy\u0142. Modlitwa naprzemienna zostawia czas na Twoj\u0105 odpowied\u017A.",
      "Pos\u0142uchaj g\u0142os\xF3w",
      "Konfiguracja i narz\u0119dzia",
      "Otw\xF3rz instrukcj\u0119 urz\u0105dzenia"
    ],
    fr: [
      "Un chapelet num\xE9rique au creux de la main. Choisissez un myst\xE8re et avancez d\u2019un grain \xE0 chaque pression. Votre t\xE9l\xE9phone peut rester dans votre poche.",
      "Priez \xE0 votre rythme",
      "Gardez le fil",
      "L\u2019\xE9cran indique le grain et le myst\xE8re en cours. Apr\xE8s une pause, reprenez l\xE0 o\xF9 vous vous \xEAtes arr\xEAt\xE9.",
      "Votre premi\xE8re pri\xE8re",
      "Priez pour quelqu\u2019un",
      "Ajoutez une intention personnelle ou chargez un programme de pri\xE8re partag\xE9. La date de d\xE9but permet d\u2019afficher chaque intention le jour voulu.",
      "D\xE9couvrir les intentions",
      "Une voix pour vous accompagner",
      "Sur les mod\xE8les avec son, choisissez une voix pour prier avec vous. Dans la pri\xE8re altern\xE9e, une pause vous laisse le temps de r\xE9pondre.",
      "\xC9couter les voix",
      "Configuration et outils",
      "Consulter le manuel"
    ],
    es: [
      "Un rosario digital en la palma de tu mano. Elige un misterio y avanza una cuenta con cada pulsaci\xF3n. El tel\xE9fono puede quedarse en el bolsillo.",
      "Reza a tu ritmo",
      "Retoma tu oraci\xF3n",
      "La pantalla muestra la cuenta y el misterio actuales. Despu\xE9s de una pausa, puedes continuar donde lo dejaste.",
      "Tu primera oraci\xF3n",
      "Reza por alguien",
      "A\xF1ade una intenci\xF3n personal o carga un plan de oraci\xF3n compartido. La fecha de inicio permite que cada intenci\xF3n aparezca el d\xEDa previsto.",
      "Descubre las intenciones",
      "Una voz que te acompa\xF1a",
      "En los modelos con sonido, elige una voz para rezar contigo. La oraci\xF3n alternada deja tiempo para tu respuesta.",
      "Escucha las voces",
      "Configuraci\xF3n y herramientas",
      "Abrir el manual"
    ],
    pt: [
      "Um ros\xE1rio digital na palma da m\xE3o. Escolha um mist\xE9rio e avance uma conta de cada vez com o bot\xE3o. O telem\xF3vel pode ficar no bolso.",
      "Reze ao seu ritmo",
      "Retome a ora\xE7\xE3o",
      "O ecr\xE3 mostra a conta e o mist\xE9rio atuais. Depois de uma pausa, pode continuar onde ficou.",
      "A primeira ora\xE7\xE3o",
      "Reze por algu\xE9m",
      "Adicione uma inten\xE7\xE3o pessoal ou carregue um plano de ora\xE7\xE3o partilhado. Com uma data de in\xEDcio, cada inten\xE7\xE3o aparece no dia previsto.",
      "Descobrir inten\xE7\xF5es",
      "Uma voz que acompanha",
      "Nos modelos com som, escolha uma voz para rezar consigo. A ora\xE7\xE3o alternada deixa tempo para a sua resposta.",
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
      hardware(lang);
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
      const labels2 = welcome[lang] ?? welcome.en;
      document.querySelectorAll("[data-welcome]").forEach((node) => {
        node.textContent = labels2[Number(node.dataset.welcome)] ?? "";
      });
      for (const link of links) {
        const target = document.getElementById(link.dataset.destination ?? "");
        if (target instanceof HTMLAnchorElement) link.href = target.href;
      }
    });
  });
})();
