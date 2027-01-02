const video = document.querySelector('video');
const start = document.querySelector('#watch');
const showControls = () => {
  start.hidden = true;
  video.controls = true;
};
video.controls = false;
start.hidden = false;
video.addEventListener('play', showControls);
start.addEventListener('click', () => {
  showControls();
  video.focus();
  video.play().catch(() => video.controls = true);
});

const copy = document.querySelector('.copy');
const statusText = document.querySelector('[role=status]');
const address = document.querySelector('.actions input');
copy.hidden = false;
copy.addEventListener('click', async () => {
  const url = new URL(document.querySelector('a.send').href).searchParams.get('text');
  try {
    await navigator.clipboard.writeText(url);
    address.hidden = true;
    statusText.textContent = 'Skopiowano link do filmu.';
  } catch {
    address.value = url;
    address.hidden = false;
    address.focus();
    address.select();
    statusText.textContent = 'Skopiuj zaznaczony link do filmu.';
  }
});
