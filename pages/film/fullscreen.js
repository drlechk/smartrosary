// Both players call start synchronously from the same tap as play().
const filmScreen = (() => {
  const handheld = navigator.userAgentData?.mobile === true ||
    matchMedia('(pointer:coarse)').matches ||
    (navigator.maxTouchPoints > 0 && matchMedia('(max-width: 1024px)').matches);

  function fillWindow(video) {
    if (video.error || video.ended || document.fullscreenElement ||
        video.webkitDisplayingFullscreen || document.querySelector('.exit-film')) return;
    const root = document.documentElement;
    const article = document.querySelector('article');
    const exit = document.createElement('button');
    exit.type = 'button';
    exit.className = 'exit-film';
    exit.textContent = '×';
    exit.setAttribute('aria-label',document.body.dataset.exit || 'Zamknij pełny ekran');
    root.classList.add('film-expanded');
    if (article) article.inert = true;
    document.body.append(exit);
    const onKey = event => { if (event.key === 'Escape') close(); };
    function close() {
      root.classList.remove('film-expanded');
      if (article) article.inert = false;
      exit.remove();
      document.removeEventListener('keydown',onKey);
      document.removeEventListener('fullscreenchange',close);
      for (const event of ['ended','error','webkitbeginfullscreen']) video.removeEventListener(event,close);
      if (!document.fullscreenElement) video.focus({preventScroll:true});
    }
    exit.addEventListener('click',close);
    document.addEventListener('keydown',onKey);
    document.addEventListener('fullscreenchange',close);
    for (const event of ['ended','error','webkitbeginfullscreen']) video.addEventListener(event,close);
  }

  function start(video) {
    if (!handheld || document.fullscreenElement || video.webkitDisplayingFullscreen) return;
    // Keep the gesture active for iPhone Safari's native video player.
    try {
      if (video.webkitEnterFullscreen && video.webkitSupportsFullscreen) {
        video.webkitEnterFullscreen();
        return;
      }
    } catch { /* Try the document API on this device. */ }
    try {
      if (video.requestFullscreen && document.fullscreenEnabled !== false) {
        video.requestFullscreen().catch(() => fillWindow(video));
        return;
      }
      if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
        return;
      }
    } catch { /* The host app may block native fullscreen. */ }
    fillWindow(video);
  }
  return {handheld, start};
})();
