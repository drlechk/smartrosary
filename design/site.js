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

  // src/main.ts
  var welcome = {
    de: ["Ein Moment", "f\xFCr dein Gebet.", "Smart Rosary begleitet dich beim Rosenkranzgebet \u2013 zu Hause und unterwegs.", "Dashboard \xF6ffnen", "Web-Installer", "Firmware installieren und aktualisieren.", "Gebetsanliegen", "Anliegen schreiben und \xFCbertragen.", "Startseite"],
    en: ["A moment", "for prayer.", "Smart Rosary accompanies you as you pray the Rosary at home or on the go.", "Open dashboard", "Web installer", "Install and update firmware.", "Prayer intentions", "Write and transfer your intentions.", "Home"],
    pl: ["Chwila", "na modlitw\u0119.", "Smart Rosary towarzyszy Ci w modlitwie r\xF3\u017Ca\u0144cowej w domu i w podr\xF3\u017Cy.", "Otw\xF3rz panel", "Instalator", "Zainstaluj lub zaktualizuj oprogramowanie.", "Intencje modlitewne", "Zapisz i prze\u015Blij swoje intencje.", "Strona g\u0142\xF3wna"],
    fr: ["Un moment", "pour prier.", "Smart Rosary vous accompagne dans la pri\xE8re du rosaire, chez vous et en d\xE9placement.", "Tableau de bord", "Installation web", "Installer et mettre \xE0 jour le micrologiciel.", "Intentions de pri\xE8re", "R\xE9diger et transf\xE9rer vos intentions.", "Accueil"],
    es: ["Un momento", "para rezar.", "Smart Rosary te acompa\xF1a al rezar el rosario, en casa y fuera de ella.", "Abrir el panel", "Instalador web", "Instala y actualiza el firmware.", "Intenciones de oraci\xF3n", "Escribe y transfiere tus intenciones.", "Inicio"],
    pt: ["Um momento", "para rezar.", "O Smart Rosary acompanha voc\xEA na ora\xE7\xE3o do ros\xE1rio, em casa e em viagem.", "Abrir painel", "Instalador web", "Instale e atualize o firmware.", "Inten\xE7\xF5es de ora\xE7\xE3o", "Escreva e transfira as suas inten\xE7\xF5es.", "In\xEDcio"]
  };
  addEventListener("DOMContentLoaded", () => {
    enableTheme();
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
