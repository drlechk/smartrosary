const film = document.querySelector('video');
const play = document.querySelector('button');
const file = document.querySelector('main > a');
function useControls() {
  play.hidden = true;
  film.controls = true;
}
function showPoster() {
  if (!film.paused || film.error || !file.hidden) return;
  film.controls = false;
  play.hidden = false;
}
function showFile() {
  useControls();
  file.hidden = false;
}
film.addEventListener('play', useControls);
film.addEventListener('error', showFile);
// Skipping HEVC is normal on devices without a decoder. Wait for the last source.
film.querySelector('source:last-of-type').addEventListener('error', showFile);
play.addEventListener('click', () => {
  useControls();
  film.focus({preventScroll:true});
  film.play().catch(() => film.error ? showFile() : useControls());
  if (typeof filmScreen !== 'undefined') filmScreen.start(film);
});

// Keep the music audible. If autoplay is blocked, one tap starts the film.
if (typeof filmScreen !== 'undefined' && filmScreen.handheld) {
  // Mobile fullscreen needs a tap, even if the device would allow autoplay.
  if (!navigator.connection?.saveData) film.preload = 'metadata';
  showPoster();
} else if (navigator.connection?.saveData || matchMedia('(prefers-reduced-motion: reduce)').matches) {
  showPoster();
} else {
  film.play().catch(showPoster);
}
