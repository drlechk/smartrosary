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
  var welcome = {
    de: ["Ein Moment", "f\xFCr dein Gebet.", "Smart Rosary begleitet dich beim Rosenkranzgebet \u2013 zu Hause und unterwegs.", "Dashboard \xF6ffnen", "Web-Installer", "Firmware installieren und aktualisieren.", "Gebetsanliegen", "Anliegen schreiben und \xFCbertragen.", "Startseite"],
    en: ["A moment", "for prayer.", "Smart Rosary accompanies you as you pray the Rosary at home or on the go.", "Open dashboard", "Web installer", "Install and update firmware.", "Prayer intentions", "Write and transfer your intentions.", "Home"],
    pl: ["Chwila", "na modlitw\u0119.", "Smart Rosary towarzyszy Ci w modlitwie r\xF3\u017Ca\u0144cowej w domu i w podr\xF3\u017Cy.", "Otw\xF3rz panel", "Instalator", "Zainstaluj lub zaktualizuj oprogramowanie.", "Intencje modlitewne", "Zapisz i prze\u015Blij swoje intencje.", "Strona g\u0142\xF3wna"],
    fr: ["Un moment", "pour prier.", "Smart Rosary vous accompagne dans la pri\xE8re du rosaire, chez vous et en d\xE9placement.", "Tableau de bord", "Installation web", "Installer et mettre \xE0 jour le micrologiciel.", "Intentions de pri\xE8re", "R\xE9diger et transf\xE9rer vos intentions.", "Accueil"],
    es: ["Un momento", "para rezar.", "Smart Rosary te acompa\xF1a al rezar el rosario, en casa y fuera de ella.", "Abrir el panel", "Instalador web", "Instala y actualiza el firmware.", "Intenciones de oraci\xF3n", "Escribe y transfiere tus intenciones.", "Inicio"],
    pt: ["Um momento", "para rezar.", "O Smart Rosary acompanha voc\xEA na ora\xE7\xE3o do ros\xE1rio, em casa e em viagem.", "Abrir painel", "Instalador web", "Instale e atualize o firmware.", "Inten\xE7\xF5es de ora\xE7\xE3o", "Escreva e transfira as suas inten\xE7\xF5es.", "In\xEDcio"]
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
      link.addEventListener("click", (event) => {
        event.preventDefault();
        target.click();
      });
    }
    translated((lang) => {
      document.querySelectorAll("[data-history]").forEach((node) => {
        node.textContent = (historyLabels[lang] ?? historyLabels.en)[Number(node.dataset.history)] ?? "";
      });
      const labels = welcome[lang] ?? welcome.en;
      document.querySelectorAll("[data-welcome]").forEach((node) => {
        node.textContent = labels[Number(node.dataset.welcome)] ?? "";
      });
      for (const link of links) {
        const target = document.getElementById(link.dataset.destination ?? "");
        if (target instanceof HTMLAnchorElement) link.href = target.href;
      }
    });
  });
})();
