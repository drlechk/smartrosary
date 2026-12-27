import { translated } from './theme';

const copy = {
  de: ["KI", "Mit KI erstellte Illustration", "Fehlt deine Sprache?", "E-Mail-Adresse anzeigen", "Schlag uns deine Sprache auf GitHub vor."],
  en: ["AI", "AI-generated illustration", "Is your language missing?", "Show email address", "Suggest your language on GitHub."],
  fr: ["IA", "Illustration générée par IA", "Votre langue manque à la liste ?", "Afficher l’adresse e-mail", "Proposez votre langue sur GitHub."],
  es: ["IA", "Ilustración generada con IA", "¿Falta tu idioma?", "Mostrar dirección de correo", "Propón tu idioma en GitHub."],
  pt: ["IA", "Ilustração gerada por IA", "Falta a tua língua?", "Mostrar endereço de e-mail", "Sugere a tua língua no GitHub."],
  pl: ["AI", "Ilustracja wygenerowana przez AI", "Brakuje Twojego języka?", "Pokaż adres e-mail", "Zaproponuj swój język na GitHubie."],
} as const;

// Delay assembling the public address until a visitor asks for it.
// This deters basic HTML scrapers, not a browser that can activate the control.
export function initDisclosures() {
  translated(lang => {
    const [badge, description, prompt, show, propose] = copy[lang as keyof typeof copy] ?? copy.en;
    for (const mark of document.querySelectorAll<HTMLElement>('.sr-ai')) {
      mark.textContent = badge;
      mark.title = description;
      mark.setAttribute('aria-label', description);
    }
    const invitation = document.querySelector('.sr-language-request span');
    if (invitation) invitation.textContent = prompt;
    const proposal = document.querySelector('.sr-language-request a');
    if (proposal) proposal.textContent = propose;
    for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-show-email]')) {
      button.textContent = show;
    }
  });

  // Privacy content is replaced when the user changes languages.
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const target = event.target.closest<HTMLElement>('[data-show-email], #iosContactLink');
    if (!target) return;
    const address = atob('ZHJsZWNoa28=') + '@' + atob('Z21haWwuY29t');
    if (target instanceof HTMLAnchorElement) {
      target.href = 'mailto:' + address + '?subject=Smart%20Rosary%20iOS%20TestFlight';
      return;
    }
    const link = document.createElement('a');
    link.href = 'mailto:' + address;
    link.textContent = address;
    link.className = 'sr-email';
    target.replaceWith(link);
    link.focus({preventScroll:true});
  });
}
