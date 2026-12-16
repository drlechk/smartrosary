import { translated } from './theme';

const copy = {
  de: ["KI", "Mit KI erstellte Illustration", "Fehlt deine Sprache? Schreib mir eine kurze E-Mail.", "E-Mail-Adresse anzeigen"],
  en: ["AI", "AI-generated illustration", "Is your language missing? Send me a quick email.", "Show email address"],
  fr: ["IA", "Illustration générée par IA", "Votre langue manque à la liste ? Envoyez-moi un petit mot par e-mail.", "Afficher l’adresse e-mail"],
  es: ["IA", "Ilustración generada con IA", "¿Falta tu idioma? Escríbeme un breve correo.", "Mostrar dirección de correo"],
  pt: ["IA", "Ilustração gerada por IA", "Falta a tua língua? Envia-me um breve e-mail.", "Mostrar endereço de e-mail"],
  pl: ["AI", "Ilustracja wygenerowana przez AI", "Brakuje Twojego języka? Napisz do mnie krótki e-mail.", "Pokaż adres e-mail"],
} as const;

// Delay assembling the public address until a visitor asks for it.
// This deters basic HTML scrapers, not a browser that can activate the control.
export function initDisclosures() {
  translated(lang => {
    const [badge, description, prompt, show] = copy[lang as keyof typeof copy] ?? copy.en;
    for (const mark of document.querySelectorAll<HTMLElement>('.sr-ai')) {
      mark.textContent = badge;
      mark.title = description;
      mark.setAttribute('aria-label', description);
    }
    const invitation = document.querySelector('.sr-language-request span');
    if (invitation) invitation.textContent = prompt;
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
      target.href = 'mailto:' + address + '?subject=SmartRosary%20iOS%20TestFlight';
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
