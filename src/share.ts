import { translated } from './theme';
import { cards } from './share-cards';

type Language = keyof typeof cards;
const labels = {
  de: {
    heading:'Teile Smart Rosary mit deinen Freunden', mail:'E-Mail', copy:'Link kopieren', more:'Weitere Apps',
    save:'Bild speichern', post:'Beitrag', story:'Story', caption:'Text kopieren', open:'Instagram öffnen',
    guide:'Wähle ein Format und kopiere den Text. Teile das Bild über dein Gerät oder speichere es für Instagram.',
    send:'Bild teilen', close:'Schließen', done:'Kopiert', manual:'Bitte den markierten Text kopieren.'
  },
  pl: {
    heading:'Podziel się Smart Rosary ze znajomymi', mail:'E-mail', copy:'Kopiuj link', more:'Inne aplikacje',
    save:'Zapisz obraz', post:'Post', story:'Relacja', caption:'Kopiuj opis', open:'Otwórz Instagram',
    guide:'Wybierz format i skopiuj opis. Udostępnij obraz z urządzenia lub zapisz go na Instagram.',
    send:'Udostępnij obraz', close:'Zamknij', done:'Skopiowano', manual:'Skopiuj zaznaczony tekst.'
  },
  en: {
    heading:'Share Smart Rosary with your friends', mail:'Email', copy:'Copy link', more:'More apps',
    save:'Save image', post:'Post', story:'Story', caption:'Copy caption', open:'Open Instagram',
    guide:'Choose a format and copy the caption. Share the image from your device or save it for Instagram.',
    send:'Share image', close:'Close', done:'Copied', manual:'Copy the selected text.'
  },
  fr: {
    heading:'Partagez Smart Rosary avec vos amis', mail:'E-mail', copy:'Copier le lien', more:'Autres applis',
    save:'Enregistrer l’image', post:'Publication', story:'Story', caption:'Copier le texte', open:'Ouvrir Instagram',
    guide:'Choisissez le format et copiez le texte. Partagez l’image depuis votre appareil ou enregistrez-la pour Instagram.',
    send:'Partager l’image', close:'Fermer', done:'Copié', manual:'Copiez le texte sélectionné.'
  },
  es: {
    heading:'Comparte Smart Rosary con tus amigos', mail:'Correo', copy:'Copiar enlace', more:'Otras apps',
    save:'Guardar imagen', post:'Publicación', story:'Historia', caption:'Copiar texto', open:'Abrir Instagram',
    guide:'Elige el formato y copia el texto. Comparte la imagen desde tu dispositivo o guárdala para Instagram.',
    send:'Compartir imagen', close:'Cerrar', done:'Copiado', manual:'Copia el texto seleccionado.'
  },
  pt: {
    heading:'Partilhe o Smart Rosary com os seus amigos', mail:'E-mail', copy:'Copiar ligação', more:'Outras apps',
    save:'Guardar imagem', post:'Publicação', story:'História', caption:'Copiar texto', open:'Abrir Instagram',
    guide:'Escolha o formato e copie o texto. Partilhe a imagem a partir do seu dispositivo ou guarde-a para o Instagram.',
    send:'Partilhar imagem', close:'Fechar', done:'Copiado', manual:'Copie o texto selecionado.'
  }
};

const base = 'https://drlechk.github.io/smartrosary/';
export function shareLinks(lang:Language) {
  const {title,message} = cards[lang];
  const url = base+'wa/'+lang+'/';
  const text = message+'\n'+url;
  const query = (endpoint:string, params:Record<string,string>) =>
    endpoint+'?'+new URLSearchParams(params).toString().replaceAll('+','%20');
  return {
    whatsapp:query('https://wa.me/',{text}),
    facebook:query('https://www.facebook.com/sharer/sharer.php',{u:url}),
    pinterest:query('https://www.pinterest.com/pin/create/button/',{
      url, media:base+'design/share/pin-'+lang+'.jpg', description:message
    }),
    telegram:query('https://t.me/share/url',{url,text:message}),
    linkedin:query('https://www.linkedin.com/sharing/share-offsite/',{url}),
    threads:query('https://www.threads.com/intent/post',{text}),
    bluesky:query('https://bsky.app/intent/compose',{text}),
    x:query('https://x.com/intent/tweet',{url,text:message}),
    reddit:query('https://www.reddit.com/submit',{url,title}),
    email:query('mailto:',{subject:title,body:text})
  };
}

// Keep a stable, crawlable address for each Polish cut.
export const filmEditions = [
  { path:'film/pl/with-quotes/', directPath:'wa/pl/film/z-cytatami/', label:'Z cytatami' },
  { path:'film/pl/without-quotes/', directPath:'wa/pl/film/bez-cytatow/', label:'Bez dodatkowych cytatów' }
] as const;

const filmCopy = {
  pl:['Módlmy się.','Wszędzie.','Obejrzyj film „Módlmy się”','Udostępnij film przez WhatsApp'],
  de:['Lasst uns beten.','Überall.','Film ansehen','Über WhatsApp teilen'],
  en:['Let us pray.','Everywhere.','Watch the film','Share on WhatsApp'],
  fr:['Prions.','Partout.','Voir le film','Partager sur WhatsApp'],
  it:['Preghiamo.','Ovunque.','Guarda il film','Condividi su WhatsApp'],
  es:['Oremos.','En todas partes.','Ver el vídeo','Compartir por WhatsApp'],
  pt:['Oremos.','Em toda a parte.','Ver o filme','Partilhar no WhatsApp'],
} as const;

function showFilms(links:HTMLElement, locale: keyof typeof filmCopy | 'la') {
  links.replaceChildren();
  links.hidden = locale === 'la';
  if (locale === 'la') return;
  links.lang = locale;
  const [title, everywhere, action, share] = filmCopy[locale];
  const heading = document.createElement('h3');
  const secondLine = document.createElement('em');
  secondLine.textContent = everywhere;
  heading.append(title, document.createElement('br'), secondLine);
  links.append(heading);
  const fullTitle = title+' '+everywhere;
  const editions = locale === 'pl' ? filmEditions : [{path:'film/'+locale+'/with-quotes/', label:action}];
  for (const {path,label} of editions) {
    const row = document.createElement('div');
    const play = document.createElement('a');
    play.href = document.location.protocol === 'file:' ? path+'index.html' : path;
    play.setAttribute('aria-label',locale === 'pl' ? 'Obejrzyj film · '+fullTitle+' · '+label : action+' · '+fullTitle);
    play.textContent = label;
    const send = document.createElement('a');
    send.href = 'https://wa.me/?text='+encodeURIComponent(base+path);
    send.target = '_blank';
    send.rel = 'noopener noreferrer';
    send.setAttribute('aria-label',share+' · '+label);
    const icon = document.createElement('img');
    icon.src = 'design/share/whatsapp.svg';
    icon.alt = '';
    icon.width = icon.height = 21;
    send.append(icon,'WhatsApp');
    row.append(play,send);
    links.append(row);
  }
}

export function initSharing() {
  const section = document.querySelector<HTMLElement>('#share');
  if (!section) return;
  const get = <T extends HTMLElement = HTMLElement>(selector:string) => section.querySelector<T>(selector)!;
  const dialog = get<HTMLDialogElement>('#sr-instagram-dialog');
  const native = get<HTMLButtonElement>('#sr-native');
  const send = get<HTMLButtonElement>('#ig-share');
  const status = get('.sr-share-status');
  const igStatus = get('dialog [role=status]');
  const value = get<HTMLInputElement>('#sr-copy-value');
  const caption = get<HTMLTextAreaElement>('textarea');
  const film = document.createElement('div');
  film.className = 'sr-film-links';
  get('.sr-networks').after(film);
  let lang:Language = 'pl';
  let attachment:File | undefined;
  let request = 0;

  async function copy(field:HTMLInputElement|HTMLTextAreaElement, output:HTMLElement) {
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

  async function prepare(format:'post'|'story') {
    const current = ++request;
    attachment = undefined;
    send.hidden = true;
    const path = 'design/share/'+format+'-'+lang+'.jpg';
    const download = get<HTMLAnchorElement>('#ig-save');
    download.href = path;
    download.download = 'SmartRosary-'+lang+'-'+format+'.jpg';
    const preview = get<HTMLImageElement>('dialog img');
    preview.src = path;
    preview.alt = cards[lang].alt;
    dialog.querySelectorAll<HTMLElement>('[data-format]').forEach(button =>
      button.setAttribute('aria-pressed',String(button.dataset.format===format)));
    if (!navigator.share || !navigator.canShare) return;
    try {
      // Load before the share click so the system sheet retains its user activation.
      const res = await fetch(path);
      if (!res.ok) return;
      const data = await res.blob();
      if (current!==request || data.type!=='image/jpeg') return;
      const file = new File([data],download.download,{type:data.type});
      if (navigator.canShare({files:[file]})) {
        attachment = file;
        send.hidden = false;
      }
    } catch { /* The download and caption remain available. */ }
  }

  get('#sr-copy').onclick = () => copy(value,status);
  get('#ig-copy').onclick = () => copy(caption,igStatus);
  get('#sr-instagram').onclick = () => {
    igStatus.textContent = '';
    void prepare('post');
    dialog.showModal();
  };
  get('[data-dismiss]').onclick = () => dialog.close();
  get('[data-format=post]').onclick = () => prepare('post');
  get('[data-format=story]').onclick = () => prepare('story');
  send.onclick = async () => {
    if (!attachment) return;
    try { await navigator.share({files:[attachment]}); }
    catch (error) {
      if ((error as Error).name!=='AbortError') send.hidden=true;
    }
  };
  native.hidden = typeof navigator.share!=='function';
  native.onclick = async () => {
    try { await navigator.share({title:cards[lang].title,text:cards[lang].message,url:value.value}); }
    catch (error) {
      if ((error as Error).name!=='AbortError') {
        value.hidden=false;
        value.select();
        status.textContent=labels[lang].manual;
      }
    }
  };
  translated(locale => {
    lang = locale==='it'||locale==='la'?'en':locale;
    const t = labels[lang];
    const card = cards[lang];
    section.querySelectorAll<HTMLElement>('[data-share-label]').forEach(node => {
      node.textContent=t[node.dataset.shareLabel as keyof typeof t];
    });
    showFilms(film, locale);
    const urls = shareLinks(lang);
    section.querySelectorAll<HTMLAnchorElement>('[data-social]').forEach(a => {
      a.href=urls[a.dataset.social as keyof typeof urls];
    });
    section.querySelectorAll<HTMLElement>('[data-icon-label]').forEach(node => {
      node.title=t[node.dataset.iconLabel as keyof typeof t];
      node.setAttribute('aria-label',node.title);
    });
    get<HTMLAnchorElement>('#sr-card-save').href='wa/'+lang+'/'+card.image;
    get('[data-dismiss]').setAttribute('aria-label',t.close);
    value.setAttribute('aria-label',t.copy);
    caption.setAttribute('aria-label',t.caption);
    value.value=base+'wa/'+lang+'/';
    caption.value=card.message+'\n\n'+value.value;
    status.textContent='';
    value.hidden=true;
    if (dialog.open) dialog.close();
    section.hidden=false;
  });
}
