import type { Locale } from './theme';

export function voiceSamples() {
  const panel = document.querySelector<HTMLElement>('.sr-samples');
  if (!panel) return;
  const language = panel.querySelector('select')!;
  const buttons = panel.querySelectorAll<HTMLButtonElement>('[data-speaker]');
  const error = panel.querySelector<HTMLElement>('[role=alert]')!;
  let playing: HTMLAudioElement | undefined;

  function stop() {
    playing?.pause();
    playing = undefined;
    for (const button of buttons) button.setAttribute('aria-pressed', 'false');
    error.hidden = true;
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const wasPlaying = button.getAttribute('aria-pressed') === 'true';
      stop();
      if (wasPlaying) return;

      const speaker = button.dataset.speaker;
      const clip = new Audio(`https://drlechk.github.io/smartrosary-audio/chatterbox/${language.value}-${speaker}/030.mp3`);
      playing = clip;
      button.setAttribute('aria-pressed', 'true');
      function finish(failed: boolean) {
        if (clip !== playing) return;
        stop();
        error.hidden = !failed;
      }
      clip.onended = () => finish(false);
      clip.onerror = () => finish(true);
      clip.play().catch(() => finish(true));
    });
  }
  language.addEventListener('change', stop);
  window.addEventListener('pagehide', stop);
  return (locale: Locale, entries: HTMLLIElement[]) => {
    stop();
    language.replaceChildren(...entries.map(entry => new Option(entry.textContent, entry.lang)));
    language.value = locale;
    panel.hidden = false;
  };
}
