const filmLabels = document.body.dataset;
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
  video.focus({preventScroll:true});
  video.play().catch(() => video.controls = true);
  if (typeof filmScreen !== 'undefined') filmScreen.start(video);
});

// Use the same edition URL in the browser, on disk and in every share sheet.
const filmUrl = document.querySelector('link[rel=canonical]').href;
const title = document.querySelector('meta[property="og:title"]').content;
const poster = document.querySelector('meta[property="og:image"]').content;
const footer = document.querySelector('.film-share');
const icons = footer.querySelector('nav');
const instagram = document.querySelector('dialog');
const query = (endpoint, params) => endpoint + '?' + new URLSearchParams(params).toString().replaceAll('+','%20');
const message = title + '\n' + filmUrl;
const moreIcons = {
  email:'<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  copy:'<path d="m10 13.8 4-4M7.6 9.7 5 12.3A4.74 4.74 0 1 0 11.7 19l2.6-2.6M9.7 7.6 12.3 5A4.74 4.74 0 1 1 19 11.7l-2.6 2.6"/>',
  native:'<path d="M12 15V2m-5 5 5-5 5 5M6 10H4a1 1 0 0 0-1 1v10h18V11a1 1 0 0 0-1-1h-2"/>'
};
function icon(id, label, action) {
  const button = typeof action === 'function';
  const item = document.createElement(button ? 'button' : 'a');
  item.dataset.social = id;
  item.setAttribute('aria-label', label);
  item.title = label;
  if (button) {
    item.type = 'button';
    item.addEventListener('click',action);
  } else {
    item.href = action;
    if (id !== 'email') {
      item.target = '_blank';
      item.rel = 'noopener noreferrer';
    }
  }
  if (moreIcons[id]) {
    item.innerHTML = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+moreIcons[id]+'</svg>';
  } else {
    const img = document.createElement('img');
    img.src = '../../../design/share/'+id+'.svg';
    img.alt = '';
    img.width = img.height = 19;
    item.append(img);
  }
  icons.append(item);
  return item;
}

function manualCopy(container) {
  const field = container.querySelector('input');
  field.hidden = false;
  field.focus();
  field.select();
  container.querySelector('[role=status]').textContent = filmLabels.manual || 'Skopiuj zaznaczony link do filmu.';
}
async function copyFilm(container) {
  try {
    await navigator.clipboard.writeText(filmUrl);
    container.querySelector('input').hidden = true;
    container.querySelector('[role=status]').textContent = filmLabels.done || 'Skopiowano link do filmu.';
  } catch {
    manualCopy(container);
  }
}
icon('facebook','Facebook',query('https://www.facebook.com/sharer/sharer.php',{u:filmUrl}));
icon('instagram','Instagram',()=>{
  video.pause();
  instagram.showModal();
}).setAttribute('aria-haspopup','dialog');
icon('telegram','Telegram',query('https://t.me/share/url',{url:filmUrl,text:title}));
icon('pinterest','Pinterest',query('https://www.pinterest.com/pin/create/button/',{url:filmUrl,media:poster,description:title}));
icon('linkedin','LinkedIn',query('https://www.linkedin.com/sharing/share-offsite/',{url:filmUrl}));
icon('threads','Threads',query('https://www.threads.net/intent/post',{text:message}));
icon('bluesky','Bluesky',query('https://bsky.app/intent/compose',{text:message}));
icon('x','X',query('https://x.com/intent/tweet',{url:filmUrl,text:title}));
icon('reddit','Reddit',query('https://www.reddit.com/submit',{url:filmUrl,title}));
icon('email','E-mail',query('mailto:',{subject:title,body:message}));
icon('copy',filmLabels.copy || 'Kopiuj link',()=>copyFilm(footer)).className='copy';
instagram.querySelector('.ig-copy').addEventListener('click',()=>copyFilm(instagram));
if (typeof navigator.share === 'function') {
  icon('native',filmLabels.more || 'Inne aplikacje',async()=>{
    try { await navigator.share({title,url:filmUrl}); }
    catch (error) { if (error.name !== 'AbortError') manualCopy(footer); }
  });
  icons.classList.add('native');
}
