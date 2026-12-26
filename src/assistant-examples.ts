import {translated, type Locale} from './theme';

type Example = [question:string, title:string, answer:string, caption:string];
type Collection = {responsibility:string; draftCaption:string; slides:Example[]};
const examples: Partial<Record<Locale,Collection>> = {
  "de": {
    "responsibility": "Nutze KI gewissenhaft",
    "draftCaption": "Entwurf im Chat. Prüfe den Text und speichere das Anliegen selbst im Dashboard.",
    "slides": [
      [
        "Welche Geheimnisse habe ich in diesem Jahr bisher am seltensten gebetet?",
        "Die lichtreichen Geheimnisse",
        "Dein Verlauf zeigt 14 lichtreiche Gesätze. Bei den freudenreichen sind es 21, bei den schmerzensreichen 24 und bei den glorreichen 27.",
        "WebMCP vergleicht die vier Gruppen vom Jahresbeginn bis heute. Es zählt die Gesätze im gespeicherten Verlauf."
      ],
      [
        "Ich habe heute Zeit für ein Gesätz. Welches habe ich dieses Jahr am wenigsten gebetet?",
        "Die Hochzeit zu Kana",
        "Das zweite lichtreiche Geheimnis kommt in deinem Verlauf erst zweimal vor. Wie wäre es heute mit diesem Gesätz?",
        "Die KI vergleicht alle 20 Geheimnisse und schlägt eines für dein nächstes Gebet vor."
      ],
      [
        "Wie viele Rosenkränze fehlen mir noch bis zum hundertsten?",
        "Noch acht Rosenkränze",
        "Dein Zähler steht bei 92. Wenn du jeden Tag einen Rosenkranz betest, erreichst du dein Ziel in acht Tagen.",
        "Die KI nutzt den Gesamtzähler und rechnet aus, wie weit du von deinem persönlichen Ziel entfernt bist."
      ],
      [
        "Ich möchte den Rosenkranz mitnehmen. Wie voll ist der Akku und ist die SD-Karte bereit?",
        "78 % Akku · SD-Karte bereit",
        "Dein Smart Rosary meldet 78 % Ladung. Die SD-Karte ist einsatzbereit.",
        "WebMCP liest die letzte Statusmeldung des verbundenen Geräts. Dateien auf der Karte bleiben privat."
      ],
      [
        "Installiere die offiziellen Gebetsanliegen des Papstes für 2027, falls das Paket verfügbar ist.",
        "Erst das Paket prüfen",
        "Ich prüfe die Sprache und frage nach, bevor ich die zwölf Anliegen hinzufüge. Soll ich auch die Termine für die einzelnen Monate 2027 übernehmen?",
        "Pakete werden angehängt. Vorhandene Anliegen und Termine bleiben erhalten."
      ],
      [
        "Plane „Frieden“, Eintrag 2, vom 1. bis 31. Dezember 2026 für das zweite lichtreiche Geheimnis.",
        "Die Hochzeit zu Kana",
        "Eintrag 2 · 1.–31. Dezember 2026 · Lichtreiche II. Soll ich das so speichern?",
        "WebMCP prüft den Titel und ändert nach deiner Bestätigung nur diesen Eintrag."
      ]
    ]
  },
  "en": {
    "responsibility": "Use AI responsibly",
    "draftCaption": "This is a chat draft. Review the text and save the intention yourself in the Dashboard.",
    "slides": [
      [
        "Which mysteries have I prayed least often so far this year?",
        "The Luminous Mysteries",
        "Your history shows 14 Luminous decades, 21 Joyful, 24 Sorrowful and 27 Glorious.",
        "WebMCP compares all four groups using the decades recorded since the start of the year."
      ],
      [
        "I have time for one decade today. Which mystery have I prayed least this year?",
        "The Wedding at Cana",
        "The second Luminous Mystery appears just twice in your history. How about praying that decade today?",
        "The assistant compares all 20 mysteries and suggests one for your next prayer."
      ],
      [
        "How many more rosaries do I need to reach 100?",
        "Eight more rosaries",
        "Your total is 92. At one rosary a day, you will reach your goal in eight days.",
        "The assistant uses your lifetime count to calculate how close you are to your goal."
      ],
      [
        "I’m heading out. How much battery is left and is the SD card ready?",
        "78% battery · SD card ready",
        "Your Smart Rosary reports a 78% charge. The SD card is ready to use.",
        "WebMCP reads the connected device’s latest status. Files on the card stay private."
      ],
      [
        "Install the Pope’s official prayer intentions for 2027 if the package is available.",
        "Check the package first",
        "I’ll check the language and ask before adding the twelve intentions. Would you like the dates for each month of 2027 too?",
        "Packages are appended. Existing intentions and dates stay in place."
      ],
      [
        "For “Peace”, entry 2, set 1–31 December 2026 and the second Luminous Mystery.",
        "The Wedding at Cana",
        "Entry 2 · 1–31 December 2026 · Luminous II. Shall I save this schedule?",
        "WebMCP verifies the title and updates just this entry after you confirm."
      ]
    ]
  },
  "pl": {
    "responsibility": "Korzystaj ze sztucznej inteligencji odpowiedzialnie",
    "draftCaption": "To szkic z czatu. Sprawdź tekst i samodzielnie zapisz intencję w panelu.",
    "slides": [
      [
        "Które tajemnice zdarzało mi się odmawiać najrzadziej od początku roku?",
        "Tajemnice światła",
        "W historii jest 14 dziesiątek tajemnic światła, 21 radosnych, 24 bolesne i 27 chwalebnych.",
        "WebMCP porównuje cztery części różańca, licząc dziesiątki zapisane od początku roku."
      ],
      [
        "Mam dziś czas na jedną dziesiątkę. Którą tajemnicę od początku roku zdarzało mi się rozważać najrzadziej?",
        "Wesele w Kanie Galilejskiej",
        "Druga tajemnica światła pojawia się w historii tylko dwa razy. Może dziś warto ją rozważyć?",
        "Asystent porównuje wszystkie 20 tajemnic i proponuje jedną do następnej modlitwy."
      ],
      [
        "Ile różańców brakuje mi do stu?",
        "Jeszcze osiem różańców",
        "Licznik wskazuje 92. Jeśli codziennie odmówisz jeden różaniec, osiągniesz cel za osiem dni.",
        "Asystent korzysta z łącznego licznika i oblicza, ile brakuje do wybranego celu."
      ],
      [
        "Wychodzę z domu. Ile jest baterii i czy karta SD jest gotowa?",
        "Bateria 78% · Karta SD gotowa",
        "Smart Rosary pokazuje poziom naładowania 78%. Karta SD jest gotowa do użycia.",
        "WebMCP odczytuje ostatni stan połączonego urządzenia. Pliki na karcie pozostają prywatne."
      ],
      [
        "Zainstaluj oficjalne papieskie intencje modlitewne na rok 2027, jeśli pakiet jest dostępny.",
        "Najpierw sprawdź pakiet",
        "Sprawdzę język i poproszę o zgodę na dodanie dwunastu intencji. Czy ustawić też daty na kolejne miesiące 2027 roku?",
        "Pakiety są dodawane na końcu. Dotychczasowe intencje i daty pozostają bez zmian."
      ],
      [
        "Dla intencji „Pokój”, numer 2, ustaw okres od 1 do 31 grudnia 2026 i drugą tajemnicę światła.",
        "Wesele w Kanie Galilejskiej",
        "Wpis 2 · 1–31 grudnia 2026 · Druga tajemnica światła. Zapisać?",
        "WebMCP sprawdza tytuł i po potwierdzeniu zmienia tylko ten wpis."
      ]
    ]
  },
  "fr": {
    "responsibility": "Utilisez l’IA de manière responsable",
    "draftCaption": "Il s’agit d’un brouillon. Relisez le texte et enregistrez vous-même l’intention dans le tableau de bord.",
    "slides": [
      [
        "Quels mystères ai-je le moins priés depuis le début de l’année ?",
        "Les mystères lumineux",
        "Votre historique indique 14 dizaines pour les mystères lumineux, 21 pour les joyeux, 24 pour les douloureux et 27 pour les glorieux.",
        "WebMCP compare les quatre groupes à partir des dizaines enregistrées depuis le début de l’année."
      ],
      [
        "J’ai le temps de dire une dizaine. Quel mystère ai-je le moins prié cette année ?",
        "Les noces de Cana",
        "Le deuxième mystère lumineux apparaît seulement deux fois dans votre historique. Pourquoi ne pas le méditer aujourd’hui ?",
        "L’assistant compare les 20 mystères et en propose un pour votre prochaine prière."
      ],
      [
        "Combien de chapelets me reste-t-il à réciter pour arriver à cent ?",
        "Encore huit chapelets",
        "Votre compteur indique 92. À raison d’un chapelet par jour, vous atteindrez votre objectif dans huit jours.",
        "L’assistant utilise le compteur total pour calculer ce qui vous reste à faire."
      ],
      [
        "Je vais sortir. Quel est le niveau de la batterie et la carte SD est-elle prête ?",
        "Batterie à 78 % · Carte SD prête",
        "Votre Smart Rosary indique une charge de 78 %. La carte SD est prête à l’emploi.",
        "WebMCP lit le dernier état de l’appareil connecté. Les fichiers de la carte restent privés."
      ],
      [
        "Installe les intentions de prière officielles du pape pour 2027 si le pack est disponible.",
        "Vérification du pack",
        "Je vérifie la langue et demande confirmation avant d’ajouter les douze intentions. Voulez-vous aussi les dates de chaque mois de 2027 ?",
        "Les packs sont ajoutés à la suite. Vos intentions et dates sont conservées."
      ],
      [
        "Pour « Paix », entrée 2, choisis la période du 1er au 31 décembre 2026 et le deuxième mystère lumineux.",
        "Les noces de Cana",
        "Entrée 2 · 1er–31 décembre 2026 · Deuxième mystère lumineux. Enregistrer ?",
        "WebMCP vérifie le titre et modifie uniquement cette entrée après confirmation."
      ]
    ]
  },
  "es": {
    "responsibility": "Usa la IA de forma responsable",
    "draftCaption": "Es un borrador del chat. Revisa el texto y guarda la intención en el panel.",
    "slides": [
      [
        "¿Qué misterios he rezado menos en lo que va de año?",
        "Los misterios luminosos",
        "Tu historial muestra 14 decenas de los luminosos, 21 de los gozosos, 24 de los dolorosos y 27 de los gloriosos.",
        "WebMCP compara los cuatro grupos a partir de las decenas registradas desde principios de año."
      ],
      [
        "Hoy tengo tiempo para una decena. ¿Qué misterio he rezado menos este año?",
        "Las bodas de Caná",
        "El segundo misterio luminoso solo aparece dos veces en tu historial. ¿Qué tal si lo meditas hoy?",
        "El asistente compara los 20 misterios y propone uno para tu próxima oración."
      ],
      [
        "¿Cuántos rosarios me faltan para llegar a cien?",
        "Ocho rosarios más",
        "El contador marca 92. Si rezas un rosario al día, alcanzarás tu meta en ocho días.",
        "El asistente usa el contador total para calcular cuánto te falta para alcanzar tu meta."
      ],
      [
        "Voy a salir. ¿Cuánta batería queda y está lista la tarjeta SD?",
        "Batería al 78 % · Tarjeta SD lista",
        "Tu Smart Rosary indica un 78 % de carga. La tarjeta SD está lista para usar.",
        "WebMCP lee el último estado del dispositivo conectado. Los archivos de la tarjeta siguen siendo privados."
      ],
      [
        "Instala las intenciones de oración oficiales del papa para 2027 si está disponible el paquete.",
        "Primero se comprueba el paquete",
        "Comprobaré el idioma y pediré confirmación para añadir las doce intenciones. ¿Quieres las fechas de cada mes de 2027?",
        "Los paquetes se añaden al final. Se conservan las intenciones y fechas anteriores."
      ],
      [
        "Asigna a «Paz», entrada 2, el segundo misterio luminoso del 1 al 31 de diciembre de 2026.",
        "Las bodas de Caná",
        "Entrada 2 · 1–31 de diciembre de 2026 · Segundo misterio luminoso. ¿Lo guardo?",
        "WebMCP comprueba el título y solo cambia esta entrada cuando confirmas."
      ]
    ]
  },
  "pt": {
    "responsibility": "Use a IA de forma responsável",
    "draftCaption": "É um rascunho da conversa. Reveja o texto e guarde a intenção no painel.",
    "slides": [
      [
        "Que mistérios rezei menos desde o início do ano?",
        "Os mistérios luminosos",
        "O histórico mostra 14 dezenas dos luminosos, 21 dos gozosos, 24 dos dolorosos e 27 dos gloriosos.",
        "O WebMCP compara os quatro grupos a partir das dezenas registadas desde o início do ano."
      ],
      [
        "Hoje tenho tempo para uma dezena. Qual foi o mistério que menos rezei este ano?",
        "As bodas de Caná",
        "O segundo mistério luminoso aparece apenas duas vezes no seu histórico. Que tal meditá-lo hoje?",
        "O assistente compara os 20 mistérios e sugere um para a sua próxima oração."
      ],
      [
        "Quantos terços me faltam para chegar aos cem?",
        "Mais oito terços",
        "O contador marca 92. Se rezar um terço por dia, alcançará o objetivo em oito dias.",
        "O assistente usa o contador total para calcular quanto falta para atingir o objetivo."
      ],
      [
        "Vou sair. Quanta bateria resta e o cartão SD está pronto?",
        "Bateria a 78% · Cartão SD pronto",
        "O Smart Rosary indica 78% de carga. O cartão SD está pronto a usar.",
        "O WebMCP lê o último estado do dispositivo ligado. Os ficheiros do cartão permanecem privados."
      ],
      [
        "Instala as intenções oficiais de oração do Papa para 2027 se o pacote estiver disponível.",
        "Primeiro, verificar o pacote",
        "Vou verificar o idioma e pedir confirmação para adicionar as doze intenções. Quer as datas de cada mês de 2027?",
        "Os pacotes são adicionados no fim. As intenções e datas existentes são mantidas."
      ],
      [
        "Para «Paz», entrada 2, escolhe o segundo mistério luminoso de 1 a 31 de dezembro de 2026.",
        "As bodas de Caná",
        "Entrada 2 · 1–31 de dezembro de 2026 · Segundo mistério luminoso. Guardar?",
        "O WebMCP verifica o título e altera apenas esta entrada após a confirmação."
      ]
    ]
  }
};

export type AssistantLabels = Record<'heading'|'intro'|'access'|'preview'|'illustration'|'list'|'chat'|'claude'|'gemini'|'download'|'link'|'example'|'question'|'title'|'answer'|'part'|'period',string>;
type ChatCopy = {assistant:AssistantLabels; controls:[string,string,string,string]};

function carousel(tour: HTMLElement, stack: HTMLElement, initial: ChatCopy['controls']) {
  const play = tour.querySelector<HTMLButtonElement>('[data-play]')!;
  const back = tour.querySelector<HTMLButtonElement>('[data-back]')!;
  const next = tour.querySelector<HTMLButtonElement>('[data-next]')!;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let paused = !!reduced?.matches;
  let visible = false;
  let index = 0;
  let timer: number | undefined;
  let labels = initial;
  function schedule() {
    window.clearTimeout(timer);
    if (!paused && visible && !document.hidden && !document.querySelector('dialog[open]')) {
      timer = window.setTimeout(()=>show(index + 1), 14000);
    }
  }
  function show(position:number) {
    const slides = Array.from(stack.children) as HTMLElement[];
    index = (position + slides.length) % slides.length;
    slides.forEach((card,i) => {
      const offset = (i - index + slides.length) % slides.length;
      const slot = offset === 0 ? 'center' : offset === 1 ? 'right' :
        offset === slides.length - 1 ? 'left' : 'back';
      if (slot === 'back') card.dataset.wing = offset <= slides.length / 2 ? 'right' : 'left';
      card.dataset.slot = slot;
      // Only announce the current conversation. The flanking cards are visual previews.
      card.setAttribute('aria-hidden',String(slot !== 'center'));
      card.inert = slot === 'back';
    });
    tour.querySelector('output')!.textContent = (index+1)+' / '+slides.length;
    play.textContent = paused ? '▶' : 'Ⅱ';
    play.title = paused ? labels[3] : labels[2];
    play.setAttribute('aria-label',play.title);
    stack.setAttribute('aria-live',paused?'polite':'off');
    schedule();
  }
  function step(delta:number) {
    paused = true;
    show(index+delta);
  }
  stack.addEventListener('click', event=>{
    const slot = (event.target as Element).closest<HTMLElement>('.sr-chat-slide')?.dataset.slot;
    if(slot==='left' || slot==='right')step(slot==='right'?1:-1);
  });
  back.onclick = ()=>step(-1);
  next.onclick = ()=>step(1);
  play.onclick = ()=>{paused=!paused; show(index);};
  tour.onkeydown = event=>{
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    step(event.key==='ArrowRight'?1:-1);
  };
  let start:Touch|undefined;
  stack.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:undefined;},{passive:true});
  stack.addEventListener('touchcancel',()=>{start=undefined;});
  stack.addEventListener('touchend',e=>{
    const end=e.changedTouches[0];
    if(start && end) {
      const dx=end.clientX-start.clientX;
      if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.5)step(dx<0?1:-1);
    }
    start=undefined;
  },{passive:true});
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>{visible=!!entry?.isIntersecting; schedule();},{threshold:.25}).observe(tour);
  }
  document.addEventListener('visibilitychange',schedule);
  document.addEventListener('close',schedule,true);
  reduced?.addEventListener?.('change',()=>{paused=!!reduced.matches;show(index);});
  return (controls: ChatCopy['controls'])=>{
    labels=controls;
    back.title=labels[0];
    next.title=labels[1];
    for(const button of [back,next])button.setAttribute('aria-label',button.title);
    show(index);
  };
}

export function assistantExamples(copy:Partial<Record<Locale,ChatCopy>>) {
  const section = document.querySelector<HTMLElement>('#smart-assistant');
  if (!section) return;
  const tour = section.querySelector<HTMLElement>('#assistant-tour')!;
  const stack = tour.querySelector<HTMLElement>('.sr-chat-slides')!;
  const template = stack.querySelector('.sr-chat-slide:not(.sr-skill-slide)')!.cloneNode(true) as HTMLElement;
  const previews=section.querySelector<HTMLElement>('#skill-tour')!;
  const images=previews.querySelector<HTMLElement>('.sr-chat-slides')!;
  const updateChat=carousel(tour,stack,copy.en!.controls);
  const updatePreviews=carousel(previews,images,copy.en!.controls);
  translated(value=>{
    const lang=examples[value] && copy[value]?value:'en';
    const group=examples[lang]!;
    const t=copy[lang]!.assistant;
    const guide=section.querySelector<HTMLAnchorElement>('[data-assistant=link]')!;
    guide.href='https://drlechk.github.io/smartrosary-howto/howto/dashboard-'+lang+'.html#webmcp-skill';
    const responsibility=section.querySelector<HTMLAnchorElement>('[data-ai-responsibility]');
    if(responsibility){
      responsibility.textContent=group.responsibility;
      responsibility.href='about-'+lang+'.html#ki';
    }
    for(const key of ['heading','intro','access','download','link'] as const) {
      section.querySelector('[data-assistant='+key+']')!.textContent=t[key];
    }
    const views=(['list','chat','claude','gemini'] as const).map(view=>{
      const card=template.cloneNode(true) as HTMLElement;
      card.classList.add('sr-skill-slide');
      const figure=card.querySelector('figure')!;
      const title=figure.querySelector('figcaption')!;
      title.querySelector('[data-assistant=example]')!.textContent=t.preview.replace('ChatGPT',
        view==='claude'?'Claude':view==='gemini'?'Google Gemini':'ChatGPT');
      const note=document.createElement('small');
      note.textContent=t.illustration;
      const pictures=['light','dark'].map(mode=>{
        const img=document.createElement('img');
        img.dataset.skillView=view;
        img.dataset.mode=mode;
        img.width=960;
        img.height=432;
        img.src='design/skill/'+lang+'-'+view+'-'+mode+'.png';
        img.alt='';
        return img;
      });
      figure.replaceChildren(title,...pictures,note);
      card.querySelector('[data-assistant=caption]')!.textContent=t[view];
      return card;
    });
    tour.setAttribute('aria-label',t.example);
    const slides:Example[]=[...group.slides,[t.question,t.title,t.answer,group.draftCaption]];
    previews.setAttribute('aria-label',t.heading);
    images.replaceChildren(...views);
    stack.replaceChildren(...slides.map(([question,title,answer,caption],i)=>{
      const card=template.cloneNode(true) as HTMLElement;
      const draft=i===slides.length-1;
      const data={example:t.example,question,title,answer,caption,part:draft?t.part:'',period:draft?t.period:''};
      for(const [key,text] of Object.entries(data))card.querySelector('[data-assistant='+key+']')!.textContent=text;
      card.querySelector<HTMLElement>('.sr-dialogue-dates')!.hidden=!draft;
      return card;
    }));
    updateChat(copy[lang]!.controls);
    updatePreviews(copy[lang]!.controls);
  });
}
