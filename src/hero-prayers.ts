import { parishName } from './parish';
// Original prayers inspired by the wallpapers, the litanies and the Divine Mercy Chaplet.
export const headings = {
  de: { mysteries: 'Betrachtung der', mary: 'Zeit für', saints: 'Beten mit', jesus: 'Jesus Christus' },
  pl: { mysteries: 'Rozważanie tajemnic', mary: 'Czas na', saints: 'Módl się ze', jesus: 'Jezus Chrystus' },
  en: { mysteries: 'Meditating on the mysteries of the', mary: 'Time for', saints: 'Pray with', jesus: 'Jesus Christ' },
  fr: { mysteries: 'Méditation des mystères du', mary: 'Un temps pour', saints: 'Prier avec', jesus: 'Jésus-Christ' },
  es: { mysteries: 'Meditación de los misterios del', mary: 'Tiempo de', saints: 'Reza con', jesus: 'Jesucristo' },
  pt: { mysteries: 'Meditação dos mistérios do', mary: 'Tempo de', saints: 'Reze com', jesus: 'Jesus Cristo' }
} as const;

export type Language = keyof typeof headings;
type Prayers = Record<Language, [emphasis: string, prayer: string, afterHeading?: ',']>;
export const mysterySets = ['joyful','luminous','sorrowful','glorious'] as const;
export type Motif = { mysterySet?:typeof mysterySets[number], names?:Record<string,string>, image?:string, source?:string, opening?:Partial<Record<Language,string>>, id: string, category: keyof typeof headings.en, place?: string, country?: string, blessed?: boolean, gender?: 'm' | 'f', text: Prayers };
const shrine = (id: string, place: string, country: string, text: Prayers): Motif =>
  ({id, category:'mary', place, country, text});

const regions = new Map<Language, Intl.DisplayNames>();

export function heroPlace(motif: Motif, lang: Language) {
  if (!motif.place || !motif.country) return '';
  let names = regions.get(lang);
  if (!names) {
    names = new Intl.DisplayNames(lang, {type: 'region'});
    regions.set(lang, names);
  }
  const place = motif.id === 'pmkdus' ? parishName[lang] : motif.place;
  return place + ' · ' + names.of(motif.country);
}
const saint = (id: string, gender: 'm' | 'f', text: Prayers, blessed = false): Motif => ({id, category:'saints', gender, text, blessed});
const christ = (id: string, text: Prayers): Motif => ({id, category:'jesus', text});

const mysteryCaptions = {
  de: ['freudenreiches Geheimnis','lichtreiches Geheimnis','schmerzhaftes Geheimnis','glorreiches Geheimnis'],
  pl: ['tajemnica radosna','tajemnica światła','tajemnica bolesna','tajemnica chwalebna'],
  en: ['Joyful Mystery','Luminous Mystery','Sorrowful Mystery','Glorious Mystery'],
  fr: ['mystère joyeux','mystère lumineux','mystère douloureux','mystère glorieux'],
  es: ['misterio gozoso','misterio luminoso','misterio doloroso','misterio glorioso'],
  pt: ['mistério gozoso','mistério luminoso','mistério doloroso','mistério glorioso']
};
const ordinals = {
  de: ['1.','2.','3.','4.','5.'],
  pl: ['I','II','III','IV','V'],
  en: ['First','Second','Third','Fourth','Fifth'],
  fr: ['Premier','Deuxième','Troisième','Quatrième','Cinquième'],
  es: ['Primer','Segundo','Tercer','Cuarto','Quinto'],
  pt: ['Primeiro','Segundo','Terceiro','Quarto','Quinto']
};

export function mysteryCaption(motif: Motif, lang: Language) {
  if (!motif.mysterySet) return '';
  const label = mysteryCaptions[lang][mysterySets.indexOf(motif.mysterySet)];
  // The catalog's localized titles start with a Roman numeral. Do not infer
  // a number from the filename if a future title does not provide one.
  const numeral = /^(I{1,3}|IV|V)\.\s/.exec(motif.names?.[lang] ?? '')?.[1];
  const prefix = numeral && ordinals[lang][ordinals.pl.indexOf(numeral)];
  return [prefix,label].filter(Boolean).join(' ');
}

export function heroTitle(motif: Motif, lang: Language) {
  const opening = headings[lang][motif.category];
  const [name, , afterHeading = ''] = motif.text[lang];
  const custom = motif.opening?.[lang];
  if (custom) return [custom, name] as const;
  if (motif.category !== 'saints') return [opening + afterHeading, name] as const;
  const female = motif.gender === 'f';
  const prefix = motif.blessed ? {
    de: 'sel.', pl: 'bł.', en: 'Bl.', fr: female ? 'Bse' : 'Bx',
    es: female ? 'Bta.' : 'Bto.', pt: 'B.'
  }[lang] : {
    de: 'hl.', pl: 'św.', en: 'St.', fr: female ? 'Ste' : 'St',
    es: female ? 'Sta.' : 'S.', pt: female ? 'Sta.' : 'S.'
  }[lang];
  const article = lang === 'de' ? (female ? ' der' : ' dem') : '';
  if (lang === 'pl' && motif.blessed) return ['Módl się z', prefix + '\u00a0' + name] as const;
  return [opening + article, prefix + '\u00a0' + name] as const;
}

// Frozen offline set. Online additions belong to the wallpaper manifest.
export const motifs = [
  shrine('pmkdus', 'PMK Düsseldorf', 'DE', {
    de: ['Heimat', 'Maria, Königin der Polen im Ausland, lass uns in unserer Pfarrei füreinander da sein.'],
    pl: ['modlitwę za Polonię', 'Maryjo, Królowo Polonii Zagranicznej, pomóż nam tworzyć w naszej parafii dom dla każdego.'],
    en: ['belonging', 'Mary, Queen of Poles abroad, help us make our parish a home for everyone.'],
    fr: ['accueillir', 'Marie, Reine des Polonais à l’étranger, aide-nous à accueillir chacun dans notre paroisse.'],
    es: ['acoger', 'María, Reina de los polacos en el extranjero, ayúdanos a hacer de nuestra parroquia un hogar para todos.'],
    pt: ['acolher', 'Maria, Rainha dos polacos no estrangeiro, ajuda-nos a fazer da nossa paróquia uma casa para todos.']
  }),
  shrine('fatima', 'Fátima', 'PT', {
    de: ['Hoffnung', 'Maria, lass aus jedem Ave Maria eine Bitte um Frieden werden.'],
    pl: ['nadzieję', 'Maryjo, niech każde Zdrowaś Maryjo będzie prośbą o pokój.'],
    en: ['hope', 'Mary, let every Hail Mary become a prayer for peace.'],
    fr: ['espérer', 'Marie, que chaque Je vous salue Marie soit une prière pour la paix.'],
    es: ['esperanza', 'María, que cada avemaría sea una oración por la paz.'],
    pt: ['esperança', 'Maria, que cada ave-maria seja uma oração pela paz.']
  }),
  shrine('guadalupe', 'Guadalupe', 'MX', {
    de: ['Vertrauen', 'Maria, erinnere mich daran, dass ich bei dir geborgen bin.'],
    pl: ['ufność', 'Maryjo, przypomnij mi, że jestem pod Twoją opieką.'],
    en: ['trust', 'Mary, remind me that I am safe in your care.'],
    fr: ['la confiance', 'Marie, rappelle-moi que je suis sous ta protection.'],
    es: ['confianza', 'María, recuérdame que estoy bajo tu amparo.'],
    pt: ['confiança', 'Maria, lembra-me que estou sob a tua proteção.']
  }),
  shrine('lourdes', 'Lourdes', 'FR', {
    de: ['Stille', 'Maria, sei bei denen, die heute auf eine Diagnose warten.'],
    pl: ['ciszę', 'Maryjo, bądź przy tych, którzy dziś czekają na diagnozę.'],
    en: ['stillness', 'Mary, stay with those waiting for a diagnosis today.'],
    fr: ['le silence', 'Marie, reste auprès de ceux qui attendent un diagnostic.'],
    es: ['silencio', 'María, acompaña a quienes hoy esperan un diagnóstico.'],
    pt: ['silêncio', 'Maria, acompanha quem hoje espera um diagnóstico.']
  }),
  shrine('czestochowa', 'Częstochowa', 'PL', {
    de: ['Geborgenheit', 'Schwarze Madonna, nimm meine Familie unter deinen Schutz.'],
    pl: ['bliskość', 'Czarna Madonno, weź moją rodzinę pod swoją opiekę.'],
    en: ['comfort', 'Black Madonna, hold my family close and keep us safe.'],
    fr: ['le réconfort', 'Vierge noire, prends ma famille sous ta protection.'],
    es: ['consuelo', 'Virgen Negra, acoge a mi familia bajo tu protección.'],
    pt: ['consolo', 'Virgem Negra, acolhe a minha família sob a tua proteção.']
  }),
  shrine('mariazell', 'Mariazell', 'AT', {
    de: ['Dankbarkeit', 'Maria, danke für die Menschen, die ein Stück Weg mit mir gehen.'],
    pl: ['wdzięczność', 'Maryjo, dziękuję za ludzi, którzy idą ze mną przez życie.'],
    en: ['gratitude', 'Mary, thank you for the people who walk beside me.'],
    fr: ['dire merci', 'Marie, merci pour ceux qui font un bout de chemin avec moi.'],
    es: ['dar gracias', 'María, gracias por quienes caminan a mi lado.'],
    pt: ['gratidão', 'Maria, agradeço por quem caminha ao meu lado.']
  }),
  shrine('aparecida', 'Aparecida', 'BR', {
    de: ['Zuversicht', 'Maria, steh denen bei, die heute mit leeren Händen heimkehren.'],
    pl: ['otuchę', 'Maryjo, bądź przy tych, którzy dziś wracają z pustymi rękami.'],
    en: ['courage', 'Mary, be with all who come home empty-handed today.'],
    fr: ['le courage', 'Marie, accompagne ceux qui rentrent les mains vides ce soir.'],
    es: ['ánimo', 'María, acompaña a quienes hoy vuelven a casa con las manos vacías.'],
    pt: ['ânimo', 'Maria, acompanha quem hoje volta para casa de mãos vazias.']
  }),
  shrine('knock', 'Knock', 'IE', {
    de: ['Nähe', 'Maria, bleib bei mir, wenn mir die Worte zum Beten fehlen.'],
    pl: ['obecność', 'Maryjo, zostań przy mnie, gdy brakuje mi słów do modlitwy.'],
    en: ['closeness', 'Mary, stay beside me when I cannot find the words to pray.'],
    fr: ['être là', 'Marie, reste près de moi quand les mots me manquent pour prier.'],
    es: ['cercanía', 'María, quédate conmigo cuando me falten palabras para rezar.'],
    pt: ['proximidade', 'Maria, fica comigo quando me faltarem palavras para rezar.']
  }),
  shrine('gietrzwald', 'Gietrzwałd', 'PL', {
    de: ['Gebet', 'Maria, hilf mir, heute eine Perle lang ganz bei Jesus zu sein.'],
    pl: ['modlitwę', 'Maryjo, pomóż mi przy tym paciorku skupić się tylko na Jezusie.'],
    en: ['prayer', 'Mary, help me give Jesus my full attention for this one bead.'],
    fr: ['prier', 'Marie, que je sois tout à Jésus le temps d’un grain du chapelet.'],
    es: ['oración', 'María, ayúdame a pensar solo en Jesús al pasar esta cuenta.'],
    pt: ['oração', 'Maria, ajuda-me a pensar só em Jesus ao passar esta conta do terço.']
  }),
  shrine('loreto', 'Loreto', 'IT', {
    de: ['Familie', 'Maria, lass an unserem Tisch immer Platz für einen Gast sein.'],
    pl: ['dom', 'Maryjo, niech przy naszym stole zawsze będzie miejsce dla gościa.'],
    en: ['home', 'Mary, may there always be room for a guest at our table.'],
    fr: ['accueillir', 'Marie, qu’il y ait toujours une place à notre table pour un invité.'],
    es: ['acoger', 'María, que siempre haya sitio para un invitado en nuestra mesa.'],
    pt: ['acolher', 'Maria, que sempre haja lugar para mais alguém à nossa mesa.']
  }),
  shrine('montserrat', 'Montserrat', 'ES', {
    de: ['Weitblick', 'Maria, lass mich über die Sorgen dieses Tages hinausblicken.'],
    pl: ['refleksję', 'Maryjo, pomóż mi spojrzeć dalej niż dzisiejsze troski.'],
    en: ['perspective', 'Mary, help me see beyond the worries of this day.'],
    fr: ['voir plus loin', 'Marie, aide-moi à voir au-delà des soucis de ce jour.'],
    es: ['mirar lejos', 'María, ayúdame a ver más allá de las preocupaciones de hoy.'],
    pt: ['olhar adiante', 'Maria, ajuda-me a ver além das preocupações de hoje.']
  }),
  shrine('kibeho', 'Kibeho', 'RW', {
    de: ['Versöhnung', 'Maria, gib mir den Mut, um Verzeihung zu bitten.'],
    pl: ['pojednanie', 'Maryjo, dodaj mi odwagi, by poprosić o przebaczenie.'],
    en: ['reconciliation', 'Mary, give me the courage to ask for forgiveness.'],
    fr: ['le pardon', 'Marie, donne-moi le courage de demander pardon.'],
    es: ['reconciliación', 'María, dame la valentía de pedir perdón.'],
    pt: ['reconciliação', 'Maria, dá-me coragem para pedir perdão.']
  }),
  shrine('velankanni', 'Velankanni', 'IN', {
    de: ['Fürsorge', 'Maria, stärke alle, die diese Nacht an einem Krankenbett wachen.'],
    pl: ['troskę', 'Maryjo, umocnij tych, którzy tej nocy czuwają przy chorych.'],
    en: ['care', 'Mary, give strength to those keeping watch at a bedside tonight.'],
    fr: ['prendre soin', 'Marie, soutiens ceux qui veillent cette nuit au chevet d’un malade.'],
    es: ['cuidar', 'María, fortalece a quienes esta noche velan junto a un enfermo.'],
    pt: ['cuidar', 'Maria, fortalece quem passa esta noite à cabeceira de um doente.']
  }),
  shrine('einsiedeln', 'Einsiedeln', 'CH', {
    de: ['Einkehr', 'Maria, hilf mir zu hören, was im Alltag so leicht untergeht.'],
    pl: ['skupienie', 'Maryjo, pomóż mi usłyszeć to, co ginie w codziennym zgiełku.'],
    en: ['reflection', 'Mary, help me hear what the bustle of daily life drowns out.'],
    fr: ['se recueillir', 'Marie, aide-moi à entendre ce que couvre le bruit du quotidien.'],
    es: ['recogimiento', 'María, ayúdame a escuchar lo que el ruido de cada día oculta.'],
    pt: ['recolhimento', 'Maria, ajuda-me a ouvir o que o barulho do dia a dia abafa.']
  }),
  shrine('banneux', 'Banneux', 'BE', {
    de: ['Mitgefühl', 'Maria, zeig mir, wer heute meine Hilfe braucht und nicht darum bittet.'],
    pl: ['współczucie', 'Maryjo, pokaż mi, kto dziś potrzebuje pomocy, choć o nią nie prosi.'],
    en: ['compassion', 'Mary, show me who needs my help today but cannot ask.'],
    fr: ['la compassion', 'Marie, montre-moi qui a besoin de mon aide sans oser la demander.'],
    es: ['compasión', 'María, muéstrame quién necesita mi ayuda y no se atreve a pedirla.'],
    pt: ['compaixão', 'Maria, mostra-me quem precisa de ajuda e não ousa pedir.']
  }),
  shrine('harissa', 'Harissa', 'LB', {
    de: ['Frieden', 'Maria, breite deine Arme über die Familien im Libanon aus.'],
    pl: ['pokój', 'Maryjo, otocz ramionami rodziny w Libanie.'],
    en: ['peace', 'Mary, wrap your arms around the families of Lebanon.'],
    fr: ['la paix', 'Marie, serre dans tes bras les familles du Liban.'],
    es: ['paz', 'María, abraza a las familias del Líbano.'],
    pt: ['paz', 'Maria, abraça as famílias do Líbano.']
  }),
  shrine('lasalette', 'La Salette', 'FR', {
    de: ['Trost', 'Maria, weine mit denen, die ihre Trauer vor anderen verbergen.'],
    pl: ['pocieszenie', 'Maryjo, płacz z tymi, którzy ukrywają swój smutek przed innymi.'],
    en: ['solace', 'Mary, weep with those who hide their grief from others.'],
    fr: ['la consolation', 'Marie, pleure avec ceux qui cachent leur peine aux autres.'],
    es: ['consuelo', 'María, llora con quienes esconden su dolor a los demás.'],
    pt: ['consolo', 'Maria, chora com quem esconde a sua dor dos outros.']
  }),
  shrine('vilnius', 'Vilnius', 'LT', {
    de: ['Erbarmen', 'Maria, lass mich heute milder über andere urteilen.'],
    pl: ['miłosierdzie', 'Maryjo, pomóż mi dziś patrzeć na innych z większą łagodnością.'],
    en: ['mercy', 'Mary, help me judge others less harshly today.'],
    fr: ['la miséricorde', 'Marie, aide-moi à porter un regard plus doux sur les autres.'],
    es: ['misericordia', 'María, ayúdame a mirar a los demás con más ternura.'],
    pt: ['misericórdia', 'Maria, ajuda-me a olhar para os outros com mais ternura.']
  }),
  shrine('lujan', 'Luján', 'AR', {
    de: ['Aufbruch', 'Maria, begleite alle, die heute fern von zu Hause neu anfangen.'],
    pl: ['nowy początek', 'Maryjo, bądź z tymi, którzy dziś zaczynają od nowa daleko od domu.'],
    en: ['a fresh start', 'Mary, walk with those starting over far from home today.'],
    fr: ['repartir', 'Marie, accompagne ceux qui recommencent leur vie loin de chez eux.'],
    es: ['empezar', 'María, acompaña a quienes hoy empiezan de nuevo lejos de casa.'],
    pt: ['recomeçar', 'Maria, acompanha quem hoje recomeça a vida longe de casa.']
  }),
  shrine('medjugorje', 'Međugorje', 'BA', {
    de: ['Umkehr', 'Maria, begleite mich auf dem Weg zurück zu deinem Sohn.'],
    pl: ['nawrócenie', 'Maryjo, prowadź mnie z powrotem do Twojego Syna.'],
    en: ['conversion', 'Mary, walk with me on my way back to your Son.'],
    fr: ['se convertir', 'Marie, accompagne-moi sur le chemin du retour vers ton Fils.'],
    es: ['conversión', 'María, acompáñame de vuelta a tu Hijo.'],
    pt: ['conversão', 'Maria, acompanha-me no caminho de volta ao teu Filho.']
  }),
  shrine('neviges', 'Neviges', 'DE', {
    de: ['Zuflucht', 'Maria, gib allen ein Dach, die heute vor verschlossenen Türen stehen.'],
    pl: ['schronienie', 'Maryjo, daj dach nad głową tym, którzy dziś zastali zamknięte drzwi.'],
    en: ['shelter', 'Mary, shelter those who have found every door closed today.'],
    fr: ['s’abriter', 'Marie, abrite ceux qui trouvent toutes les portes fermées.'],
    es: ['refugio', 'María, cobija a quienes encuentran todas las puertas cerradas.'],
    pt: ['refúgio', 'Maria, abriga quem encontra todas as portas fechadas.']
  }),
  shrine('elcobre', 'El Cobre', 'CU', {
    de: ['Nächstenliebe', 'Maria, lass mich die Not meines Nachbarn sehen und handeln.'],
    pl: ['miłość bliźniego', 'Maryjo, pomóż mi dostrzec potrzebę sąsiada i przyjść z pomocą.'],
    en: ['charity', 'Mary, help me notice when my neighbour needs a hand and offer mine.'],
    fr: ['la charité', 'Marie, aide-moi à voir les besoins de mon prochain et à agir.'],
    es: ['caridad', 'María, ayúdame a ver la necesidad de mi vecino y a tenderle la mano.'],
    pt: ['caridade', 'Maria, ajuda-me a perceber quem precisa de uma mão e a estender a minha.']
  }),
  shrine('lavang', 'La Vang', 'VN', {
    de: ['Schutz', 'Maria, sei den Familien nahe, die auf der Flucht zusammenbleiben wollen.'],
    pl: ['opiekę', 'Maryjo, czuwaj nad rodzinami, które w drodze na uchodźstwo pragną być razem.'],
    en: ['protection', 'Mary, keep families together as they flee danger.'],
    fr: ['se protéger', 'Marie, veille sur les familles qui fuient et veulent rester unies.'],
    es: ['protección', 'María, mantén unidas a las familias que huyen del peligro.'],
    pt: ['proteção', 'Maria, mantém unidas as famílias que fogem do perigo.']
  }),
  shrine('manaoag', 'Manaoag', 'PH', {
    de: ['Zuhören', 'Maria, hilf mir, einen leisen Ruf um Hilfe zu hören.'],
    pl: ['słuchanie', 'Maryjo, pomóż mi usłyszeć ciche wołanie o pomoc.'],
    en: ['listening', 'Mary, help me hear a quiet cry for help.'],
    fr: ['écouter', 'Marie, aide-moi à entendre un appel discret au secours.'],
    es: ['escuchar', 'María, ayúdame a escuchar a quien pide ayuda en voz baja.'],
    pt: ['escutar', 'Maria, ajuda-me a ouvir quem pede socorro em voz baixa.']
  }),
  shrine('algiers', 'Notre-Dame d’Afrique', 'DZ', {
    de: ['Begegnung', 'Maria, öffne mein Herz für Menschen, die anders glauben als ich.'],
    pl: ['spotkanie', 'Maryjo, otwórz moje serce na ludzi innej wiary.'],
    en: ['encounter', 'Mary, open my heart to people whose faith differs from mine.'],
    fr: ['se rencontrer', 'Marie, ouvre mon cœur à ceux qui croient autrement que moi.'],
    es: ['encuentro', 'María, abre mi corazón a quienes tienen otra fe.'],
    pt: ['encontro', 'Maria, abre o meu coração a quem tem outra fé.']
  }),
  shrine('lichen', 'Licheń', 'PL', {
    de: ['Erinnerung', 'Maria, ich nenne dir die Namen derer, die mir heute fehlen.'],
    pl: ['pamięć', 'Maryjo, wymieniam przed Tobą imiona tych, za którymi dziś tęsknię.'],
    en: ['remembrance', 'Mary, I bring you the names of those I miss today.'],
    fr: ['se souvenir', 'Marie, je te confie les noms de ceux qui me manquent aujourd’hui.'],
    es: ['recordar', 'María, te confío los nombres de quienes hoy echo de menos.'],
    pt: ['lembrar', 'Maria, entrego-te os nomes daqueles de quem hoje sinto saudade.']
  }),
  shrine('walsingham', 'Walsingham', 'GB', {
    de: ['Gastfreundschaft', 'Maria, lass sich der Fremde bei uns schon an der Tür willkommen fühlen.'],
    pl: ['gościnność', 'Maryjo, niech nieznajomy już od progu czuje się u nas mile widziany.'],
    en: ['hospitality', 'Mary, may a stranger feel welcome from the moment we open the door.'],
    fr: ['l’hospitalité', 'Marie, que l’étranger se sente accueilli dès le seuil de notre maison.'],
    es: ['hospitalidad', 'María, que el desconocido se sienta bienvenido desde la puerta.'],
    pt: ['hospitalidade', 'Maria, que o desconhecido se sinta bem-vindo desde a porta.']
  }),
  shrine('sydney', 'Sydney', 'AU', {
    de: ['Beistand', 'Maria, schick mir heute jemanden, dem ich eine Last abnehmen kann.'],
    pl: ['wsparcie', 'Maryjo, postaw dziś na mojej drodze kogoś, komu mogę ulżyć.'],
    en: ['support', 'Mary, lead me to someone whose burden I can ease today.'],
    fr: ['s’entraider', 'Marie, conduis-moi vers quelqu’un dont je peux alléger le fardeau.'],
    es: ['acompañar', 'María, guíame hacia alguien cuya carga pueda aliviar hoy.'],
    pt: ['apoiar', 'Maria, guia-me até alguém cujo fardo eu possa aliviar hoje.']
  }),
  shrine('zaragoza', 'Zaragoza', 'ES', {
    de: ['Halt', 'Maria, sei mir eine feste Säule, wenn meine Pläne ins Wanken geraten.'],
    pl: ['oparcie', 'Maryjo, bądź mi oparciem, gdy chwieją się moje plany.'],
    en: ['strength', 'Mary, be my pillar when my plans begin to crumble.'],
    fr: ['tenir bon', 'Marie, sois mon appui quand mes projets vacillent.'],
    es: ['firmeza', 'Virgen del Pilar, sosténme cuando mis planes se tambaleen.'],
    pt: ['firmeza', 'Maria, sustenta-me quando os meus planos vacilarem.']
  }),
  shrine('akita', 'Akita', 'JP', {
    de: ['Fürbitte', 'Maria, ich bete heute für einen Menschen, mit dem ich mich schwertue.'],
    pl: ['wstawiennictwo', 'Maryjo, modlę się dziś za osobę, z którą trudno mi się porozumieć.'],
    en: ['intercession', 'Mary, today I pray for someone I find hard to love.'],
    fr: ['intercéder', 'Marie, je prie aujourd’hui pour une personne que j’ai du mal à aimer.'],
    es: ['interceder', 'María, hoy rezo por alguien a quien me cuesta amar.'],
    pt: ['interceder', 'Maria, hoje rezo por alguém que tenho dificuldade em amar.']
  }),
  shrine('sheshan', 'Sheshan', 'CN', {
    de: ['Einheit', 'Maria, verbinde uns im Gebet mit den Christen in China.'],
    pl: ['jedność', 'Maryjo, złącz nas w modlitwie z chrześcijanami w Chinach.'],
    en: ['unity', 'Mary, unite us in prayer with Christians in China.'],
    fr: ['l’unité', 'Marie, unis-nous dans la prière aux chrétiens de Chine.'],
    es: ['unidad', 'María, únenos en oración a los cristianos de China.'],
    pt: ['unidade', 'Maria, une-nos em oração aos cristãos da China.']
  }),
  shrine('pompeii', 'Pompei', 'IT', {
    de: ['Rosenkranzgebet', 'Maria, nimm jede Bitte an, die ich Perle für Perle vor dich bringe.'],
    pl: ['różaniec', 'Maryjo, przyjmij każdą prośbę, którą przynoszę Ci paciorek po paciorku.'],
    en: ['the Rosary', 'Mary, receive each intention I bring you, bead by bead.'],
    fr: ['le rosaire', 'Marie, accueille chaque intention que je te confie, grain après grain.'],
    es: ['el rosario', 'María, acoge cada intención que te confío, cuenta a cuenta.'],
    pt: ['o terço', 'Maria, acolhe cada intenção que te confio, conta por conta.']
  }),
  shrine('syracuse', 'Siracusa', 'IT', {
    de: ['Tränen', 'Maria, bei dir muss ich meine Tränen nicht zurückhalten.'],
    pl: ['łzy', 'Maryjo, przy Tobie nie muszę powstrzymywać łez.'],
    en: ['tears', 'Mary, with you I need not hold back my tears.'],
    fr: ['les larmes', 'Marie, auprès de toi je peux laisser couler mes larmes.'],
    es: ['lágrimas', 'María, a tu lado puedo dejar que broten mis lágrimas.'],
    pt: ['lágrimas', 'Maria, junto de ti posso deixar correr as lágrimas.']
  }),
  shrine('altoet', 'Altötting', 'DE', {
    de: ['Heimkehr', 'Maria, führe die Menschen sicher heim, auf die wir heute warten.'],
    pl: ['powrót', 'Maryjo, przyprowadź bezpiecznie do domu tych, na których dziś czekamy.'],
    en: ['coming home', 'Mary, bring home safely the people we are waiting for today.'],
    fr: ['le retour', 'Marie, ramène sains et saufs ceux que nous attendons aujourd’hui.'],
    es: ['volver', 'María, trae a salvo a casa a quienes esperamos hoy.'],
    pt: ['voltar', 'Maria, traz de volta em segurança aqueles que esperamos hoje.']
  }),
  shrine('beauraing', 'Beauraing', 'BE', {
    de: ['Herzensgüte', 'Maria mit dem goldenen Herzen, mach mein Herz großzügig.'],
    pl: ['dobroć', 'Maryjo o złotym sercu, uczyń moje serce hojnym.'],
    en: ['kindness', 'Mary of the golden heart, make my heart generous.'],
    fr: ['la bonté', 'Marie au cœur d’or, rends mon cœur généreux.'],
    es: ['bondad', 'María de corazón de oro, haz generoso mi corazón.'],
    pt: ['bondade', 'Maria de coração de ouro, torna generoso o meu coração.']
  }),
  shrine('pontmain', 'Pontmain', 'FR', {
    de: ['Ausdauer', 'Maria, hilf mir weiterzubeten, auch wenn ich noch keine Antwort sehe.'],
    pl: ['wytrwałość', 'Maryjo, pomóż mi trwać w modlitwie, gdy nie widzę jeszcze odpowiedzi.'],
    en: ['perseverance', 'Mary, help me keep praying while I wait for an answer.'],
    fr: ['persévérer', 'Marie, aide-moi à continuer de prier quand la réponse tarde.'],
    es: ['perseverar', 'María, ayúdame a seguir rezando mientras espero una respuesta.'],
    pt: ['perseverar', 'Maria, ajuda-me a continuar a rezar enquanto espero uma resposta.']
  }),
  shrine('paris', 'Rue du Bac · Paris', 'FR', {
    de: ['Gnade', 'Maria, mit offenen Händen bitte ich um die Gnade für diesen Tag.'],
    pl: ['łaskę', 'Maryjo, z otwartymi dłońmi proszę o łaskę na ten dzień.'],
    en: ['grace', 'Mary, with open hands I ask for the grace I need today.'],
    fr: ['la grâce', 'Marie, les mains ouvertes, je demande la grâce de ce jour.'],
    es: ['gracia', 'María, con las manos abiertas pido la gracia que necesito hoy.'],
    pt: ['graça', 'Maria, de mãos abertas, peço a graça de que preciso hoje.']
  }),
  shrine('lepuy', 'Le Puy-en-Velay', 'FR', {
    de: ['Pilgerschaft', 'Maria, segne den ersten Schritt aller, die heute als Pilger aufbrechen.'],
    pl: ['pielgrzymkę', 'Maryjo, pobłogosław pierwszy krok tych, którzy dziś ruszają na pielgrzymkę.'],
    en: ['pilgrimage', 'Mary, bless the first step of every pilgrim setting out today.'],
    fr: ['le pèlerinage', 'Marie, bénis le premier pas des pèlerins qui partent aujourd’hui.'],
    es: ['peregrinar', 'María, bendice el primer paso de quienes hoy salen de peregrinación.'],
    pt: ['peregrinar', 'Maria, abençoa o primeiro passo de quem hoje parte em peregrinação.']
  }),
  shrine('rocamadour', 'Rocamadour', 'FR', {
    de: ['Mut', 'Maria, gib mir Kraft für die nächste Stufe, wenn der Weg steil wird.'],
    pl: ['odwagę', 'Maryjo, daj mi siłę na kolejny stopień, gdy droga staje się stroma.'],
    en: ['courage', 'Mary, give me strength for one more step when the path grows steep.'],
    fr: ['oser', 'Marie, donne-moi la force de gravir encore une marche quand la pente se raidit.'],
    es: ['valor', 'María, dame fuerzas para subir un peldaño más cuando el camino se empine.'],
    pt: ['coragem', 'Maria, dá-me força para subir mais um degrau quando o caminho for íngreme.']
  }),
  shrine('siluva', 'Šiluva', 'LT', {
    de: ['Glauben', 'Maria, wecke neu in mir das Vertrauen, mit dem ich als Kind gebetet habe.'],
    pl: ['wiarę', 'Maryjo, obudź we mnie dziecięcą ufność w modlitwie.'],
    en: ['faith', 'Mary, renew the trust with which I prayed as a child.'],
    fr: ['croire', 'Marie, ravive en moi la confiance de mes prières d’enfant.'],
    es: ['creer', 'María, renueva en mí la confianza de mis oraciones de infancia.'],
    pt: ['crer', 'Maria, renova em mim a confiança das minhas orações de criança.']
  }),
  shrine('mariabist', 'Marija Bistrica', 'HR', {
    de: ['Gemeinschaft', 'Maria, bring uns als Familie wieder zum gemeinsamen Gebet zusammen.'],
    pl: ['wspólnotę', 'Maryjo, zgromadź naszą rodzinę na wspólnej modlitwie.'],
    en: ['fellowship', 'Mary, bring our family together again in prayer.'],
    fr: ['la communion', 'Marie, rassemble à nouveau notre famille pour prier.'],
    es: ['comunidad', 'María, reúne de nuevo a nuestra familia para rezar.'],
    pt: ['comunhão', 'Maria, reúne de novo a nossa família em oração.']
  }),
  shrine('zarvany', 'Zarvanytsia', 'UA', {
    de: ['Frieden', 'Maria, behüte die Kinder der Ukraine und schenke ihnen eine ruhige Nacht.'],
    pl: ['pokój', 'Maryjo, strzeż dzieci Ukrainy i daj im spokojną noc.'],
    en: ['peace', 'Mary, protect the children of Ukraine and grant them a quiet night.'],
    fr: ['la paix', 'Marie, protège les enfants d’Ukraine et donne-leur une nuit paisible.'],
    es: ['paz', 'María, protege a los niños de Ucrania y dales una noche tranquila.'],
    pt: ['paz', 'Maria, protege as crianças da Ucrânia e dá-lhes uma noite tranquila.']
  }),
  shrine('levoca', 'Levoča', 'SK', {
    de: ['Weggefährten', 'Maria, zeige mir, wer auf dem Weg zurückbleibt und mich braucht.'],
    pl: ['towarzyszy', 'Maryjo, pokaż mi, kto zostaje w tyle i potrzebuje mojej pomocy.'],
    en: ['companions', 'Mary, show me who is falling behind and needs a companion.'],
    fr: ['cheminer', 'Marie, montre-moi qui reste en arrière et a besoin de moi.'],
    es: ['caminar juntos', 'María, muéstrame quién se queda atrás y necesita compañía.'],
    pt: ['caminhar juntos', 'Maria, mostra-me quem fica para trás e precisa de companhia.']
  }),
  shrine('kalwaria', 'Kalwaria Zebrzydowska', 'PL', {
    de: ['Beistand', 'Maria, lehre mich, bei einem leidenden Menschen auszuharren.'],
    pl: ['bliskość', 'Maryjo, naucz mnie trwać przy człowieku, który cierpi.'],
    en: ['presence', 'Mary, teach me to stay beside someone who is suffering.'],
    fr: ['être là', 'Marie, apprends-moi à rester auprès de celui qui souffre.'],
    es: ['acompañar', 'María, enséñame a permanecer junto a quien sufre.'],
    pt: ['acompanhar', 'Maria, ensina-me a permanecer ao lado de quem sofre.']
  }),
  shrine('nazareth', 'Nazareth', 'IL', {
    de: ['ein Ja', 'Maria, hilf mir, Gottes Ruf auch im ganz gewöhnlichen Alltag zu hören.'],
    pl: ['zgodę', 'Maryjo, pomóż mi usłyszeć głos Boga w zwykłych sprawach dnia.'],
    en: ['saying yes', 'Mary, help me hear God’s call in the ordinary tasks of today.'],
    fr: ['dire oui', 'Marie, aide-moi à entendre l’appel de Dieu dans les tâches du jour.'],
    es: ['decir sí', 'María, ayúdame a oír la llamada de Dios en las tareas de cada día.'],
    pt: ['dizer sim', 'Maria, ajuda-me a ouvir o chamado de Deus nas tarefas de cada dia.']
  }),
  shrine('carmel', 'Haifa', 'IL', {
    de: ['Sammlung', 'Maria, sammle meine zerstreuten Gedanken zum Gebet.'],
    pl: ['skupienie', 'Maryjo, zbierz moje rozproszone myśli do modlitwy.'],
    en: ['quiet', 'Mary, gather my scattered thoughts into prayer.'],
    fr: ['se recueillir', 'Marie, rassemble mes pensées dispersées pour la prière.'],
    es: ['recogimiento', 'María, recoge mis pensamientos dispersos para la oración.'],
    pt: ['recolhimento', 'Maria, reúne os meus pensamentos dispersos para a oração.']
  }),
  shrine('zeitoun', 'Zeitoun', 'EG', {
    de: ['Licht', 'Maria, zeig mir in dieser Nacht ein Zeichen der Hoffnung.'],
    pl: ['światło', 'Maryjo, ukaż mi tej nocy znak nadziei.'],
    en: ['light', 'Mary, show me a sign of hope in the night.'],
    fr: ['la lumière', 'Marie, montre-moi dans la nuit un signe d’espérance.'],
    es: ['luz', 'María, muéstrame en la noche una señal de esperanza.'],
    pt: ['luz', 'Maria, mostra-me nesta noite um sinal de esperança.']
  }),
  shrine('yama', 'Yamoussoukro', 'CI', {
    de: ['Frieden', 'Maria, segne die Menschen, die zwischen verfeindeten Nachbarn vermitteln.'],
    pl: ['pokój', 'Maryjo, błogosław tym, którzy godzą zwaśnionych sąsiadów.'],
    en: ['peace', 'Mary, bless those who bring feuding neighbours together.'],
    fr: ['la paix', 'Marie, bénis ceux qui rapprochent des voisins en conflit.'],
    es: ['paz', 'María, bendice a quienes ayudan a reconciliar a vecinos enfrentados.'],
    pt: ['paz', 'Maria, abençoa quem ajuda a reconciliar vizinhos em conflito.']
  }),
  shrine('kiwamir', 'Kiwamirembe', 'UG', {
    de: ['Verständigung', 'Maria, bewahre mich vor dem Wort, das den Streit neu entfacht.'],
    pl: ['porozumienie', 'Maryjo, powstrzymaj mnie przed słowem, które na nowo rozpali spór.'],
    en: ['understanding', 'Mary, keep me from saying the word that would rekindle a quarrel.'],
    fr: ['le dialogue', 'Marie, retiens le mot qui rallumerait la dispute.'],
    es: ['entendernos', 'María, ayúdame a callar la palabra que reavivaría la pelea.'],
    pt: ['o diálogo', 'Maria, ajuda-me a calar a palavra que reacenderia a discussão.']
  }),
  shrine('meryemana', 'Meryem Ana Evi', 'TR', {
    de: ['Ruhe', 'Maria, lass mich bei dir wie in einem stillen Haus ausruhen.'],
    pl: ['odpoczynek', 'Maryjo, pozwól mi odpocząć przy Tobie jak w zaciszu domu.'],
    en: ['rest', 'Mary, let me rest with you as in a quiet home.'],
    fr: ['le repos', 'Marie, laisse-moi me reposer près de toi comme dans une maison paisible.'],
    es: ['descanso', 'María, déjame descansar contigo como en un hogar tranquilo.'],
    pt: ['descanso', 'Maria, deixa-me descansar junto de ti como numa casa tranquila.']
  }),
  shrine('chiquin', 'Chiquinquirá', 'CO', {
    de: ['Erneuerung', 'Maria, gib den verblassten Farben meines Glaubens neuen Glanz.'],
    pl: ['odnowę', 'Maryjo, przywróć blask wyblakłym barwom mojej wiary.'],
    en: ['renewal', 'Mary, restore the faded colours of my faith.'],
    fr: ['le renouveau', 'Marie, ravive les couleurs effacées de ma foi.'],
    es: ['renovación', 'María, devuelve el brillo a los colores apagados de mi fe.'],
    pt: ['renovação', 'Maria, devolve o brilho às cores desbotadas da minha fé.']
  }),
  shrine('lajas', 'Las Lajas', 'CO', {
    de: ['Brücken', 'Maria, hilf mir, die Kluft zwischen uns mit einem ersten Wort zu überbrücken.'],
    pl: ['mosty', 'Maryjo, pomóż mi pierwszym słowem przerzucić most nad tym, co nas dzieli.'],
    en: ['bridges', 'Mary, help me bridge the distance between us with a first word.'],
    fr: ['bâtir des ponts', 'Marie, aide-moi à franchir d’un premier mot la distance entre nous.'],
    es: ['tender puentes', 'María, ayúdame a salvar con una palabra la distancia que nos separa.'],
    pt: ['criar pontes', 'Maria, ajuda-me a vencer com uma palavra a distância entre nós.']
  }),
  shrine('copacabana', 'Copacabana', 'BO', {
    de: ['Geleit', 'Maria, begleite alle, die heute auf dem Wasser unterwegs sind.'],
    pl: ['bezpieczną drogę', 'Maryjo, miej w opiece wszystkich, którzy dziś płyną po wodzie.'],
    en: ['safe passage', 'Mary, watch over everyone travelling by water today.'],
    fr: ['traverser', 'Marie, veille sur tous ceux qui naviguent aujourd’hui.'],
    es: ['viajar', 'María, cuida de quienes hoy navegan.'],
    pt: ['viajar', 'Maria, protege todos os que hoje navegam.']
  }),
  shrine('cartago', 'Cartago', 'CR', {
    de: ['Demut', 'Maria, lass mich das Kleine achten, an dem ich sonst vorbeigehe.'],
    pl: ['pokorę', 'Maryjo, naucz mnie cenić to, co małe i tak łatwe do przeoczenia.'],
    en: ['humility', 'Mary, help me cherish the little things I walk past each day.'],
    fr: ['l’humilité', 'Marie, apprends-moi à aimer les petites choses que je néglige.'],
    es: ['humildad', 'María, enséñame a apreciar lo pequeño que suelo pasar por alto.'],
    pt: ['humildade', 'Maria, ensina-me a valorizar as pequenas coisas que costumo ignorar.']
  }),
  shrine('quebec', 'Cap-de-la-Madeleine', 'CA', {
    de: ['Treue', 'Maria, hilf mir, auch morgen wieder zum Rosenkranz zu greifen.'],
    pl: ['wierność', 'Maryjo, pomóż mi jutro znów sięgnąć po różaniec.'],
    en: ['faithfulness', 'Mary, help me pick up my rosary again tomorrow.'],
    fr: ['la fidélité', 'Marie, aide-moi à reprendre mon chapelet demain.'],
    es: ['fidelidad', 'María, ayúdame a volver a tomar el rosario mañana.'],
    pt: ['fidelidade', 'Maria, ajuda-me a pegar no terço de novo amanhã.']
  }),
  shrine('champion', 'Champion · Wisconsin', 'US', {
    de: ['Weitergeben', 'Maria, gib mir einfache Worte, wenn ein Kind nach Gott fragt.'],
    pl: ['dzielenie się', 'Maryjo, daj mi proste słowa, gdy dziecko pyta o Boga.'],
    en: ['sharing', 'Mary, give me simple words when a child asks about God.'],
    fr: ['transmettre', 'Marie, inspire-moi des mots simples quand un enfant m’interroge sur Dieu.'],
    es: ['compartir', 'María, dame palabras sencillas cuando un niño me pregunte por Dios.'],
    pt: ['partilhar', 'Maria, dá-me palavras simples quando uma criança perguntar por Deus.']
  }),
  saint('francis', 'm', {
    de: ['Franziskus', 'Herr, zeig mir, wo ich heute den ersten Schritt zum Frieden tun kann.'],
    pl: ['Franciszkiem', 'Panie, pokaż mi, gdzie dziś mogę zrobić pierwszy krok ku zgodzie.'],
    en: ['Francis', 'Lord, show me where I can take the first step towards peace today.'],
    fr: ['François', 'Seigneur, montre-moi où faire le premier pas vers la paix.'],
    es: ['Francisco', 'Señor, muéstrame dónde puedo dar hoy el primer paso hacia la paz.'],
    pt: ['Francisco', 'Senhor, mostra-me onde posso dar hoje o primeiro passo para a paz.']
  }),
  saint('clare', 'f', {
    de: ['Klara von Assisi', 'Jesus, lass mich in der Stille vor dir zur Ruhe kommen.'],
    pl: ['Klarą z Asyżu', 'Jezu, pozwól mi odpocząć w ciszy przed Tobą.'],
    en: ['Clare of Assisi', 'Jesus, let me rest in the silence of your presence.'],
    fr: ['Claire d’Assise', 'Jésus, donne-moi de goûter le silence en ta présence.'],
    es: ['Clara de Asís', 'Jesús, déjame descansar en silencio ante ti.'],
    pt: ['Clara de Assis', 'Jesus, deixa-me descansar em silêncio na tua presença.']
  }),
  saint('bernadette', 'f', {
    de: ['Bernadette', 'Herr, gib mir den Mut, auch dann die Wahrheit zu sagen, wenn mir keiner glaubt.'],
    pl: ['Bernadetą', 'Panie, daj mi odwagę mówić prawdę, nawet gdy nikt mi nie wierzy.'],
    en: ['Bernadette', 'Lord, give me courage to tell the truth even when no one believes me.'],
    fr: ['Bernadette', 'Seigneur, aide-moi à dire la vérité même si personne ne me croit.'],
    es: ['Bernadette', 'Señor, dame valor para decir la verdad aunque nadie me crea.'],
    pt: ['Bernadete', 'Senhor, dá-me coragem para dizer a verdade mesmo que ninguém acredite em mim.']
  }),
  saint('faustina', 'f', {
    de: ['Faustina', 'Jesus, ich vertraue dir auch das an, was ich mir selbst schwer vergeben kann.'],
    pl: ['Faustyną', 'Jezu, powierzam Ci także to, czego trudno mi sobie wybaczyć.'],
    en: ['Faustina', 'Jesus, I entrust to you even what I find hard to forgive in myself.'],
    fr: ['Faustine', 'Jésus, je te confie même ce que j’ai du mal à me pardonner.'],
    es: ['Faustina', 'Jesús, te confío incluso lo que me cuesta perdonarme.'],
    pt: ['Faustina', 'Jesus, confio a ti até aquilo que me custa perdoar em mim.']
  }),
  saint('joseph', 'm', {
    de: ['Josef', 'Herr, segne die Hände, die Tag für Tag für andere arbeiten.'],
    pl: ['Józefem', 'Panie, błogosław dłoniom, które każdego dnia pracują dla innych.'],
    en: ['Joseph', 'Lord, bless the hands that work for others day after day.'],
    fr: ['Joseph', 'Seigneur, bénis les mains qui travaillent chaque jour pour les autres.'],
    es: ['José', 'Señor, bendice las manos que día a día trabajan por los demás.'],
    pt: ['José', 'Senhor, abençoa as mãos que trabalham pelos outros todos os dias.']
  }),
  saint('therese', 'f', {
    de: ['Thérèse', 'Jesus, zeig mir eine kleine Geste, die heute jemandem guttut.'],
    pl: ['Teresą z Lisieux', 'Jezu, podpowiedz mi drobny gest, który dziś kogoś ucieszy.'],
    en: ['Thérèse', 'Jesus, show me one small kindness I can offer today.'],
    fr: ['Thérèse', 'Jésus, inspire-moi un petit geste qui fera du bien à quelqu’un.'],
    es: ['Teresita', 'Jesús, inspírame un pequeño gesto que hoy alegre a alguien.'],
    pt: ['Teresinha', 'Jesus, inspira-me um pequeno gesto que alegre alguém hoje.']
  }),
  saint('benedict', 'm', {
    de: ['Benedikt', 'Gott, gib meinem Tag einen guten Rhythmus von Arbeit und Gebet.'],
    pl: ['Benedyktem', 'Boże, nadaj mojemu dniu dobry rytm pracy i modlitwy.'],
    en: ['Benedict', 'God, give my day a gentle rhythm of work and prayer.'],
    fr: ['Benoît', 'Seigneur, donne à ma journée un juste rythme de travail et de prière.'],
    es: ['Benito', 'Señor, ayúdame a encontrar tiempo para el trabajo y la oración.'],
    pt: ['Bento', 'Senhor, ajuda-me a encontrar tempo para o trabalho e a oração.']
  }),
  saint('hildegard', 'f', {
    de: ['Hildegard', 'Schöpfer, lass mich im kleinsten Blatt deine Lebenskraft erkennen.'],
    pl: ['Hildegardą', 'Stwórco, daj mi dostrzec Twoją życiodajną moc w najmniejszym liściu.'],
    en: ['Hildegard', 'Creator, let me see your life-giving power in the smallest leaf.'],
    fr: ['Hildegarde', 'Créateur, fais-moi voir ta force de vie dans la plus petite feuille.'],
    es: ['Hildegarda', 'Creador, déjame ver tu fuerza vital en la hoja más pequeña.'],
    pt: ['Hildegarda', 'Criador, deixa-me ver a tua força de vida na menor das folhas.']
  }),
  saint('anthony', 'm', {
    de: ['Antonius', 'Herr, hilf mir, den Menschen wiederzufinden, den ich aus den Augen verloren habe.'],
    pl: ['Antonim', 'Panie, pomóż mi odnowić więź z kimś, kogo od dawna nie widuję.'],
    en: ['Anthony', 'Lord, help me reconnect with someone I have lost touch with.'],
    fr: ['Antoine', 'Seigneur, aide-moi à retrouver une personne perdue de vue.'],
    es: ['Antonio', 'Señor, ayúdame a reencontrarme con alguien de quien me alejé.'],
    pt: ['Antônio', 'Senhor, ajuda-me a reencontrar alguém de quem me afastei.']
  }),
  saint('dominic', 'm', {
    de: ['Dominikus', 'Jesus, lass mich beim Rosenkranz dein Leben mit Marias Augen sehen.'],
    pl: ['Dominikiem', 'Jezu, pozwól mi w różańcu patrzeć na Twoje życie oczami Maryi.'],
    en: ['Dominic', 'Jesus, as I pray the Rosary, let me see your life through Mary’s eyes.'],
    fr: ['Dominique', 'Jésus, au fil du rosaire, fais-moi voir ta vie avec les yeux de Marie.'],
    es: ['Domingo', 'Jesús, al rezar el rosario, déjame ver tu vida con los ojos de María.'],
    pt: ['Domingos', 'Jesus, ao rezar o terço, deixa-me ver a tua vida com os olhos de Maria.']
  }),
  saint('bakhita', 'f', {
    de: ['Bakhita', 'Gott, öffne mir die Augen für Menschen, denen die Freiheit genommen wird.'],
    pl: ['Bakhitą', 'Boże, otwórz mi oczy na ludzi, którym odbiera się wolność.'],
    en: ['Bakhita', 'God, open my eyes to people whose freedom is taken from them.'],
    fr: ['Bakhita', 'Seigneur, ouvre mes yeux sur ceux que l’on prive de liberté.'],
    es: ['Bakhita', 'Dios mío, abre mis ojos a quienes se ven privados de libertad.'],
    pt: ['Bakhita', 'Senhor, abre os meus olhos para quem perdeu a liberdade.']
  }),
  saint('charbel', 'm', {
    de: ['Scharbel', 'Herr, hilf mir, den Lärm des Tages für ein paar Atemzüge loszulassen.'],
    pl: ['Szarbelem', 'Panie, pozwól mi na kilka oddechów zapomnieć o zgiełku dnia.'],
    en: ['Charbel', 'Lord, let the noise of the day fall away for a few quiet breaths.'],
    fr: ['Charbel', 'Seigneur, apaise le bruit du jour le temps de quelques respirations.'],
    es: ['Chárbel', 'Señor, acalla el ruido del día mientras respiro en tu presencia.'],
    pt: ['Charbel', 'Senhor, silencia o ruído do dia enquanto respiro na tua presença.']
  }),
  saint('andrew', 'm', {
    de: ['Andreas', 'Jesus, zeig mir, wen ich heute zu dir führen kann.'],
    pl: ['Andrzejem', 'Jezu, pokaż mi, kogo dziś mogę przyprowadzić do Ciebie.'],
    en: ['Andrew', 'Jesus, show me whom I can bring to you today.'],
    fr: ['André', 'Jésus, montre-moi qui je peux conduire à toi aujourd’hui.'],
    es: ['Andrés', 'Jesús, muéstrame a quién puedo acercar hoy a ti.'],
    pt: ['André', 'Jesus, mostra-me quem posso levar hoje até ti.']
  }),
  saint('james', 'm', {
    de: ['Jakobus dem Älteren', 'Jesus, begleite mich auf dem nächsten Stück meines Weges.'],
    pl: ['Jakubem Starszym', 'Jezu, towarzysz mi na kolejnym odcinku drogi.'],
    en: ['James the Greater', 'Jesus, walk beside me on the next stretch of my journey.'],
    fr: ['Jacques le Majeur', 'Jésus, marche avec moi à la prochaine étape.'],
    es: ['Santiago el Mayor', 'Jesús, acompáñame en la próxima etapa del camino.'],
    pt: ['Tiago Maior', 'Jesus, acompanha-me na próxima etapa do caminho.']
  }),
  saint('john', 'm', {
    de: ['Johannes', 'Jesus, lass mich bei denen bleiben, die unter dem Kreuz stehen.'],
    pl: ['Janem', 'Jezu, pomóż mi zostać przy tych, którzy stoją pod krzyżem.'],
    en: ['John the Apostle', 'Jesus, help me stay with those who stand beneath the cross.'],
    fr: ['Jean apôtre', 'Jésus, aide-moi à rester auprès de ceux qui sont au pied de la croix.'],
    es: ['Juan apóstol', 'Jesús, ayúdame a quedarme con quienes están al pie de la cruz.'],
    pt: ['João Apóstolo', 'Jesus, ajuda-me a ficar com quem está aos pés da cruz.']
  }),
  saint('philip', 'm', {
    de: ['Philippus', 'Jesus, zeig mir in deinem Blick die Güte des Vaters.'],
    pl: ['Filipem', 'Jezu, ukaż mi w swoim spojrzeniu dobroć Ojca.'],
    en: ['Philip', 'Jesus, let me see the Father’s kindness in your eyes.'],
    fr: ['Philippe', 'Jésus, révèle-moi dans ton regard la bonté du Père.'],
    es: ['Felipe', 'Jesús, déjame ver en tu mirada la bondad del Padre.'],
    pt: ['Filipe', 'Jesus, mostra-me no teu olhar a bondade do Pai.']
  }),
  saint('barthol', 'm', {
    de: ['Bartholomäus', 'Jesus, du kennst mich. Hilf mir, ehrlich zu sprechen.'],
    pl: ['Bartłomiejem', 'Jezu, Ty mnie znasz. Naucz mnie mówić szczerze.'],
    en: ['Bartholomew', 'Jesus, you know me. Help me speak honestly.'],
    fr: ['Barthélemy', 'Jésus, tu me connais. Apprends-moi à parler avec sincérité.'],
    es: ['Bartolomé', 'Jesús, tú me conoces. Enséñame a hablar con sinceridad.'],
    pt: ['Bartolomeu', 'Jesus, tu conheces-me. Ensina-me a falar com sinceridade.']
  }),
  saint('thomas', 'm', {
    de: ['Apostel Thomas', 'Mein Herr und mein Gott, bleib mir in meinen Zweifeln nahe.'],
    pl: ['Tomaszem Apostołem', 'Pan mój i Bóg mój, bądź blisko w moich wątpliwościach.'],
    en: ['Thomas the Apostle', 'My Lord and my God, stay close when I doubt.'],
    fr: ['Thomas apôtre', 'Mon Seigneur et mon Dieu, reste près de moi dans le doute.'],
    es: ['Tomás apóstol', 'Señor mío y Dios mío, quédate a mi lado cuando dude.'],
    pt: ['Tomé Apóstolo', 'Meu Senhor e meu Deus, fica perto de mim quando duvido.']
  }),
  saint('matthew', 'm', {
    de: ['Matthäus', 'Jesus, ruf mich mitten in meiner Arbeit zu dir.'],
    pl: ['Mateuszem', 'Jezu, wołaj mnie do siebie pośród pracy.'],
    en: ['Matthew', 'Jesus, call me to you in the middle of my work.'],
    fr: ['Matthieu', 'Jésus, appelle-moi à toi au milieu de mon travail.'],
    es: ['Mateo', 'Jesús, llámame en medio de mi trabajo.'],
    pt: ['Mateus', 'Jesus, chama-me no meio do meu trabalho.']
  }),
  saint('jamesless', 'm', {
    de: ['Jakobus dem Jüngeren', 'Jesus, segne das Gute, das im Verborgenen geschieht.'],
    pl: ['Jakubem Młodszym', 'Jezu, pobłogosław dobro czynione w ukryciu.'],
    en: ['James the Less', 'Jesus, bless the good done in secret.'],
    fr: ['Jacques le Mineur', 'Jésus, bénis le bien accompli en secret.'],
    es: ['Santiago el Menor', 'Jesús, bendice el bien que se hace en secreto.'],
    pt: ['Tiago Menor', 'Jesus, abençoa o bem feito em segredo.']
  }),
  saint('jude', 'm', {
    de: ['Judas Thaddäus', 'Jesus, ich vertraue dir an, was mir aussichtslos erscheint.'],
    pl: ['Judą Tadeuszem', 'Jezu, powierzam Ci sprawę, która wydaje mi się beznadziejna.'],
    en: ['Jude Thaddeus', 'Jesus, I entrust to you what seems hopeless to me.'],
    fr: ['Jude Thaddée', 'Jésus, je te confie ce qui me semble sans issue.'],
    es: ['Judas Tadeo', 'Jesús, te confío lo que me parece imposible.'],
    pt: ['Judas Tadeu', 'Jesus, confio-te aquilo que me parece sem saída.']
  }),
  saint('simon', 'm', {
    de: ['Simon dem Zeloten', 'Jesus, lenke meinen Eifer auf das, was Frieden schafft.'],
    pl: ['Szymonem Gorliwym', 'Jezu, skieruj moją gorliwość ku temu, co służy pokojowi.'],
    en: ['Simon the Zealot', 'Jesus, turn my zeal toward the work of peace.'],
    fr: ['Simon le Zélote', 'Jésus, oriente mon zèle vers ce qui construit la paix.'],
    es: ['Simón el Zelote', 'Jesús, orienta mi entusiasmo hacia lo que construye la paz.'],
    pt: ['Simão, o Zelote', 'Jesus, orienta o meu zelo para aquilo que constrói a paz.']
  }),
  saint('matthias', 'm', {
    de: ['Matthias', 'Jesus, gib mir Mut, wenn mir eine neue Aufgabe zufällt.'],
    pl: ['Maciejem', 'Jezu, dodaj mi odwagi, gdy powierzysz mi nowe zadanie.'],
    en: ['Matthias', 'Jesus, give me courage when a new task falls to me.'],
    fr: ['Matthias', 'Jésus, donne-moi du courage face à une nouvelle mission.'],
    es: ['Matías', 'Jesús, dame valor cuando reciba una nueva tarea.'],
    pt: ['Matias', 'Jesus, dá-me coragem quando receber uma nova missão.']
  }),
  saint('barnabas', 'm', {
    de: ['Barnabas', 'Jesus, schenke mir ein Wort, das einem anderen Mut macht.'],
    pl: ['Barnabą', 'Jezu, daj mi słowo, którym dodam komuś otuchy.'],
    en: ['Barnabas', 'Jesus, give me a word of encouragement for someone today.'],
    fr: ['Barnabé', 'Jésus, donne-moi une parole qui redonne courage.'],
    es: ['Bernabé', 'Jesús, dame una palabra de aliento para quien la necesite.'],
    pt: ['Barnabé', 'Jesus, dá-me uma palavra de ânimo para quem dela precisa.']
  }),
  saint('peter', 'm', {
    de: ['Petrus', 'Jesus, reich mir die Hand, wenn mir der Mut ausgeht.'],
    pl: ['Piotrem', 'Jezu, podaj mi rękę, gdy brakuje mi odwagi.'],
    en: ['Peter', 'Jesus, reach out your hand when my courage fails.'],
    fr: ['Pierre', 'Jésus, tends-moi la main quand le courage me manque.'],
    es: ['Pedro', 'Jesús, tiéndeme la mano cuando me falte valor.'],
    pt: ['Pedro', 'Jesus, estende-me a mão quando me faltar coragem.']
  }),
  saint('paul', 'm', {
    de: ['Paulus', 'Herr, schenke mir ein Wort, das einem anderen Menschen Mut macht.'],
    pl: ['Pawłem', 'Panie, daj mi słowo, którym dodam komuś otuchy.'],
    en: ['Paul', 'Lord, give me words that will lift someone’s spirits.'],
    fr: ['Paul', 'Seigneur, donne-moi un mot qui redonne courage à quelqu’un.'],
    es: ['Pablo', 'Señor, dame una palabra que pueda animar a alguien.'],
    pt: ['Paulo', 'Senhor, dá-me uma palavra que leve ânimo a alguém.']
  }),
  saint('magdalene', 'f', {
    de: ['Maria Magdalena', 'Jesus, lass mich deine Stimme erkennen, wenn du mich beim Namen rufst.'],
    pl: ['Marią Magdaleną', 'Jezu, daj mi rozpoznać Twój głos, gdy wołasz mnie po imieniu.'],
    en: ['Mary Magdalene', 'Jesus, let me know your voice when you call me by name.'],
    fr: ['Marie Madeleine', 'Jésus, fais-moi reconnaître ta voix quand tu m’appelles par mon nom.'],
    es: ['María Magdalena', 'Jesús, ayúdame a reconocer tu voz cuando me llamas por mi nombre.'],
    pt: ['Maria Madalena', 'Jesus, ajuda-me a reconhecer a tua voz quando me chamas pelo nome.']
  }),
  saint('rita', 'f', {
    de: ['Rita', 'Gott, ich lege dir ans Herz, wofür ich selbst keinen Ausweg sehe.'],
    pl: ['Ritą', 'Boże, powierzam Ci sprawę, w której nie widzę wyjścia.'],
    en: ['Rita', 'God, I place in your hands the situation where I see no way forward.'],
    fr: ['Rita', 'Seigneur, je te confie cette situation qui me paraît sans issue.'],
    es: ['Rita', 'Señor, pongo en tus manos esta situación en la que no veo salida.'],
    pt: ['Rita', 'Senhor, entrego-te esta situação em que não vejo saída.']
  }),
  saint('avila', 'f', {
    de: ['Teresa von Ávila', 'Jesus, lass mich mit dir sprechen wie mit einem vertrauten Freund.'],
    pl: ['Teresą z Ávili', 'Jezu, pozwól mi rozmawiać z Tobą jak z bliskim przyjacielem.'],
    en: ['Teresa of Ávila', 'Jesus, let me speak to you as I would to a dear friend.'],
    fr: ['Thérèse d’Avila', 'Jésus, apprends-moi à te parler comme à un ami proche.'],
    es: ['Teresa de Ávila', 'Jesús, enséñame a hablar contigo como con un amigo cercano.'],
    pt: ['Teresa de Ávila', 'Jesus, ensina-me a falar contigo como com um amigo querido.']
  }),
  saint('augustine', 'm', {
    de: ['Augustinus', 'Gott, bei dir darf mein unruhiges Herz ausruhen.'],
    pl: ['Augustynem', 'Boże, przy Tobie moje niespokojne serce może odpocząć.'],
    en: ['Augustine', 'God, let my restless heart find rest in you.'],
    fr: ['Augustin', 'Seigneur, que mon cœur inquiet trouve en toi son repos.'],
    es: ['Agustín', 'Señor, que mi corazón inquieto encuentre descanso en ti.'],
    pt: ['Agostinho', 'Senhor, que o meu coração inquieto encontre descanso em ti.']
  }),
  saint('acutis', 'm', {
    de: ['Carlo Acutis', 'Jesus, erinnere mich beim Blick aufs Handy an die Stille vor dem Tabernakel.'],
    pl: ['Carlem Acutisem', 'Jezu, gdy patrzę na telefon, przypomnij mi ciszę przed tabernakulum.'],
    en: ['Carlo Acutis', 'Jesus, when I look at my phone, remind me of the stillness before the tabernacle.'],
    fr: ['Carlo Acutis', 'Jésus, devant mon écran, rappelle-moi le silence du tabernacle.'],
    es: ['Carlo Acutis', 'Jesús, al mirar el móvil, recuérdame el silencio ante el sagrario.'],
    pt: ['Carlo Acutis', 'Jesus, ao olhar o celular, lembra-me do silêncio diante do sacrário.']
  }),
  saint('jp2', 'm', {
    de: ['Johannes Paul II', 'Christus, hilf mir, dir die Tür zu öffnen, vor der ich noch zögere.'],
    pl: ['Janem Pawłem II', 'Chryste, pomóż mi otworzyć Ci drzwi, przy których jeszcze się waham.'],
    en: ['John Paul II', 'Christ, help me open the door I still hesitate to unlock for you.'],
    fr: ['Jean-Paul II', 'Christ, aide-moi à t’ouvrir la porte que j’hésite encore à déverrouiller.'],
    es: ['Juan Pablo II', 'Cristo, ayúdame a abrirte la puerta que aún temo abrir.'],
    pt: ['João Paulo II', 'Cristo, ajuda-me a abrir a porta que ainda tenho medo de te abrir.']
  }),
  saint('bosco', 'm', {
    de: ['Don Bosco', 'Herr, schenk jedem Jugendlichen einen Menschen, der an ihn glaubt.'],
    pl: ['Janem Bosko', 'Panie, daj każdemu młodemu człowiekowi kogoś, kto w niego wierzy.'],
    en: ['John Bosco', 'Lord, give every young person someone who believes in them.'],
    fr: ['Jean Bosco', 'Seigneur, donne à chaque jeune quelqu’un qui croit en lui.'],
    es: ['Juan Bosco', 'Señor, que cada joven tenga a alguien que crea en él.'],
    pt: ['João Bosco', 'Senhor, dá a cada jovem alguém que acredite nele.']
  }),
  saint('pio', 'm', {
    de: ['Pater Pio', 'Jesus, gib mir den Mut, in der Beichte ehrlich auszusprechen, was mich belastet.'],
    pl: ['Ojcem Pio', 'Jezu, daj mi odwagę szczerze wyznać na spowiedzi to, co mnie obciąża.'],
    en: ['Padre Pio', 'Jesus, help me speak honestly in confession about what weighs on me.'],
    fr: ['Padre Pio', 'Jésus, donne-moi le courage de dire en confession ce qui me pèse.'],
    es: ['Padre Pío', 'Jesús, dame valor para decir en confesión lo que me pesa.'],
    pt: ['Padre Pio', 'Jesus, dá-me coragem para dizer na confissão o que me pesa.']
  }),
  saint('teresa', 'f', {
    de: ['Mutter Teresa', 'Jesus, lass mich dich in dem Menschen erkennen, an dem alle vorbeigehen.'],
    pl: ['Matką Teresą', 'Jezu, pozwól mi rozpoznać Cię w człowieku, którego wszyscy mijają.'],
    en: ['Mother Teresa', 'Jesus, let me recognise you in the person everyone walks past.'],
    fr: ['Mère Teresa', 'Jésus, fais-moi te reconnaître en celui que tous ignorent.'],
    es: ['Madre Teresa', 'Jesús, déjame reconocerte en la persona que todos pasan de largo.'],
    pt: ['Madre Teresa', 'Jesus, faz-me reconhecer-te em quem todos ignoram.']
  }),
  saint('kolbe', 'm', {
    de: ['Maximilian Kolbe', 'Maria, hilf mir, mit dem, was ich schreibe, Hoffnung zu verbreiten.'],
    pl: ['Maksymilianem Kolbem', 'Maryjo, pomóż mi nieść nadzieję przez to, co piszę.'],
    en: ['Maximilian Kolbe', 'Mary, let the words I write carry hope to others.'],
    fr: ['Maximilien Kolbe', 'Marie, que mes écrits portent l’espérance aux autres.'],
    es: ['Maximiliano Kolbe', 'María, que lo que escribo lleve esperanza a los demás.'],
    pt: ['Maximiliano Kolbe', 'Maria, que as minhas palavras escritas levem esperança aos outros.']
  }),
  saint('kolbe41', 'm', {
    de: ['Maximilian Kolbe', 'Gott, im Gedenken an Auschwitz bitten wir um Mut, bedrohten Menschen beizustehen.'],
    pl: ['Maksymilianem Kolbem', 'Boże, pamiętając o Auschwitz, prosimy o odwagę, by bronić zagrożonych.'],
    en: ['Maximilian Kolbe', 'God, as we remember Auschwitz, give us courage to stand by those in danger.'],
    fr: ['Maximilien Kolbe', 'Seigneur, en mémoire d’Auschwitz, donne-nous le courage de défendre les menacés.'],
    es: ['Maximiliano Kolbe', 'Dios, al recordar Auschwitz, danos valor para defender a quienes corren peligro.'],
    pt: ['Maximiliano Kolbe', 'Deus, ao recordar Auschwitz, dá-nos coragem para defender quem corre perigo.']
  }),
  saint('nicholas', 'm', {
    de: ['Nikolaus', 'Herr, zeig mir, wem ich heute im Stillen eine Freude machen kann.'],
    pl: ['Mikołajem', 'Panie, pokaż mi, komu mogę dziś po cichu sprawić radość.'],
    en: ['Nicholas', 'Lord, show me someone I can surprise with a quiet gift today.'],
    fr: ['Nicolas', 'Seigneur, montre-moi à qui faire un cadeau en secret aujourd’hui.'],
    es: ['Nicolás', 'Señor, muéstrame a quién puedo alegrar hoy con un regalo en secreto.'],
    pt: ['Nicolau', 'Senhor, mostra-me a quem posso alegrar hoje com um presente em segredo.']
  }),
  saint('catherine', 'f', {
    de: ['Katharina von Siena', 'Herr, gib mir klare Worte, wenn der Friede eine mutige Stimme braucht.'],
    pl: ['Katarzyną ze Sieny', 'Panie, daj mi jasne słowa, gdy pokój wymaga odważnego głosu.'],
    en: ['Catherine of Siena', 'Lord, give me clear words when peace needs a courageous voice.'],
    fr: ['Catherine de Sienne', 'Seigneur, donne-moi des mots justes quand la paix exige une voix courageuse.'],
    es: ['Catalina de Siena', 'Señor, dame palabras claras cuando la paz necesite una voz valiente.'],
    pt: ['Catarina de Sena', 'Senhor, dá-me palavras claras quando a paz pedir uma voz corajosa.']
  }),
  saint('adalbert', 'm', {
    de: ['Adalbert', 'Jesus, lehre mich, deinen Namen in einer fremden Sprache auszusprechen.'],
    pl: ['Wojciechem', 'Jezu, naucz mnie wypowiadać Twoje imię w obcym języku.'],
    en: ['Adalbert', 'Jesus, teach me to speak your name in a language new to me.'],
    fr: ['Adalbert', 'Jésus, apprends-moi à dire ton nom dans une langue étrangère.'],
    es: ['Adalberto', 'Jesús, enséñame a pronunciar tu nombre en otra lengua.'],
    pt: ['Adalberto', 'Jesus, ensina-me a dizer o teu nome em outra língua.']
  }),
  saint('jadwiga', 'f', {
    de: ['Königin Hedwig', 'Gott, lass mich meine Möglichkeiten nutzen, damit andere lernen können.'],
    pl: ['Królową Jadwigą', 'Boże, pomóż mi dzielić się tym, co mam, by inni mogli się uczyć.'],
    en: ['Queen Jadwiga', 'God, help me use what I have to give others a chance to learn.'],
    fr: ['Hedwige de Pologne', 'Seigneur, que mes ressources permettent à d’autres d’étudier.'],
    es: ['Eduviges de Polonia', 'Dios, ayúdame a usar mis recursos para que otros puedan estudiar.'],
    pt: ['Edviges da Polônia', 'Deus, ajuda-me a usar o que tenho para que outros possam estudar.']
  }),
  saint('stanislaus', 'm', {
    de: ['Stanislaus', 'Herr, lass mich vor den Mächtigen nicht schweigen, wenn Unrecht geschieht.'],
    pl: ['Stanisławem', 'Panie, nie daj mi milczeć wobec możnych, gdy dzieje się krzywda.'],
    en: ['Stanislaus', 'Lord, help me speak up to those in power when I see injustice.'],
    fr: ['Stanislas', 'Seigneur, aide-moi à dénoncer l’injustice devant les puissants.'],
    es: ['Estanislao', 'Señor, que no calle ante los poderosos cuando vea una injusticia.'],
    pt: ['Estanislau', 'Senhor, que eu não me cale diante dos poderosos quando vir uma injustiça.']
  }),
  saint('aquinas', 'm', {
    de: ['Thomas von Aquin', 'Gott, schenk mir beim Lernen Geduld und beim Verstehen Demut.'],
    pl: ['Tomaszem z Akwinu', 'Boże, daj mi cierpliwość w nauce i pokorę, gdy zrozumiem.'],
    en: ['Thomas Aquinas', 'God, give me patience as I study and humility when I understand.'],
    fr: ['Thomas d’Aquin', 'Seigneur, donne-moi la patience d’étudier et l’humilité de comprendre.'],
    es: ['Tomás de Aquino', 'Dios, dame paciencia al estudiar y humildad al comprender.'],
    pt: ['Tomás de Aquino', 'Deus, dá-me paciência ao estudar e humildade ao compreender.']
  }),
  saint('albertus', 'm', {
    de: ['Albert dem Großen', 'Schöpfer, lass mich deine Welt mit Neugier und Ehrfurcht erforschen.'],
    pl: ['Albertem Wielkim', 'Stwórco, daj mi poznawać Twój świat z ciekawością i szacunkiem.'],
    en: ['Albert the Great', 'Creator, let me explore your world with curiosity and reverence.'],
    fr: ['Albert le Grand', 'Créateur, aide-moi à explorer ton monde avec curiosité et respect.'],
    es: ['Alberto Magno', 'Creador, ayúdame a explorar tu mundo con curiosidad y respeto.'],
    pt: ['Alberto Magno', 'Criador, ajuda-me a explorar o teu mundo com curiosidade e respeito.']
  }),
  saint('joan', 'f', {
    de: ['Jeanne d’Arc', 'Herr, gib mir Mut, meinem Gewissen zu folgen, auch wenn ich allein bin.'],
    pl: ['Joanną d’Arc', 'Panie, daj mi odwagę słuchać sumienia, nawet gdy nikt mnie nie wspiera.'],
    en: ['Joan of Arc', 'Lord, give me courage to follow my conscience even when I stand alone.'],
    fr: ['Jeanne d’Arc', 'Seigneur, donne-moi le courage de suivre ma conscience même sans appui.'],
    es: ['Juana de Arco', 'Señor, dame valor para seguir mi conciencia incluso sin apoyo.'],
    pt: ['Joana d’Arc', 'Senhor, dá-me coragem para seguir a minha consciência mesmo sem apoio.']
  }),
  saint('ignatius', 'm', {
    de: ['Ignatius von Loyola', 'Jesus, zeig mir am Abend, wann ich dir heute besonders nahe war.'],
    pl: ['Ignacym Loyolą', 'Jezu, pokaż mi wieczorem, kiedy dziś było mi najbliżej Ciebie.'],
    en: ['Ignatius of Loyola', 'Jesus, show me tonight when I was closest to you today.'],
    fr: ['Ignace de Loyola', 'Jésus, montre-moi ce soir quand je me suis le plus approché de toi.'],
    es: ['Ignacio de Loyola', 'Jesús, muéstrame esta noche cuándo estuve hoy más cerca de ti.'],
    pt: ['Inácio de Loyola', 'Jesus, mostra-me esta noite quando estive mais perto de ti hoje.']
  }),
  saint('vianney', 'm', {
    de: ['Jean-Marie Vianney', 'Jesus, stärke die Priester, die sich Zeit zum Zuhören nehmen.'],
    pl: ['Janem Vianneyem', 'Jezu, umacniaj kapłanów, którzy znajdują czas, by słuchać.'],
    en: ['John Vianney', 'Jesus, strengthen the priests who make time to listen.'],
    fr: ['Jean-Marie Vianney', 'Jésus, soutiens les prêtres qui prennent le temps d’écouter.'],
    es: ['Juan María Vianney', 'Jesús, fortalece a los sacerdotes que dedican tiempo a escuchar.'],
    pt: ['João Maria Vianney', 'Jesus, fortalece os sacerdotes que reservam tempo para escutar.']
  }),
  saint('gemma', 'f', {
    de: ['Gemma Galgani', 'Jesus, in deinem Leiden finde ich Platz für meinen eigenen Schmerz.'],
    pl: ['Gemmą Galgani', 'Jezu, w Twojej męce znajduję miejsce na mój własny ból.'],
    en: ['Gemma Galgani', 'Jesus, in your suffering I find room for my own pain.'],
    fr: ['Gemma Galgani', 'Jésus, dans ta Passion je trouve une place pour ma propre douleur.'],
    es: ['Gema Galgani', 'Jesús, en tu pasión encuentro lugar para mi propio dolor.'],
    pt: ['Gema Galgani', 'Jesus, na tua paixão encontro lugar para a minha dor.']
  }),
  saint('gabriel', 'm', {
    de: ['Gabriel', 'Schmerzensmutter, bleib bei den Eltern, die um ein Kind trauern.'],
    pl: ['Gabrielem', 'Matko Bolesna, bądź przy rodzicach, którzy opłakują dziecko.'],
    en: ['Gabriel', 'Mother of Sorrows, stay with parents mourning a child.'],
    fr: ['Gabriel', 'Mère des douleurs, reste auprès des parents qui pleurent un enfant.'],
    es: ['Gabriel', 'Madre de los Dolores, acompaña a los padres que lloran a un hijo.'],
    pt: ['Gabriel', 'Mãe das Dores, acompanha os pais que choram por um filho.']
  }),
  saint('neumann', 'm', {
    de: ['Johannes Neumann', 'Gott, schenk jedem Kind einen Ort, an dem es ohne Angst lernen kann.'],
    pl: ['Janem Neumannem', 'Boże, daj każdemu dziecku miejsce, gdzie może uczyć się bez lęku.'],
    en: ['John Neumann', 'God, give every child a place to learn without fear.'],
    fr: ['Jean Neumann', 'Seigneur, donne à chaque enfant un lieu où apprendre sans peur.'],
    es: ['Juan Neumann', 'Dios, da a cada niño un lugar donde aprender sin miedo.'],
    pt: ['João Neumann', 'Deus, dá a cada criança um lugar onde aprender sem medo.']
  }),
  saint('cabrini', 'f', {
    de: ['Franziska Cabrini', 'Herr, lass mich jemanden willkommen heißen, der erst gestern hier angekommen ist.'],
    pl: ['Franciszką Cabrini', 'Panie, pomóż mi przyjąć kogoś, kto dopiero wczoraj tu przybył.'],
    en: ['Frances Cabrini', 'Lord, help me welcome someone who only arrived here yesterday.'],
    fr: ['Françoise Cabrini', 'Seigneur, aide-moi à accueillir la personne arrivée ici hier seulement.'],
    es: ['Francisca Cabrini', 'Señor, ayúdame a recibir a quien acaba de llegar a este país.'],
    pt: ['Francisca Cabrini', 'Senhor, ajuda-me a acolher quem acaba de chegar a este país.']
  }),
  saint('seton', 'f', {
    de: ['Elisabeth Seton', 'Gott, stärke alle, die nach einem Verlust ihre Kinder allein großziehen.'],
    pl: ['Elżbietą Seton', 'Boże, wspieraj tych, którzy po stracie współmałżonka sami wychowują dzieci.'],
    en: ['Elizabeth Seton', 'God, strengthen those raising children alone after losing a spouse.'],
    fr: ['Élisabeth Seton', 'Seigneur, soutiens les parents qui élèvent seuls leurs enfants après un deuil.'],
    es: ['Isabel Seton', 'Dios, sostén a quienes crían solos a sus hijos tras perder a su pareja.'],
    pt: ['Isabel Seton', 'Deus, fortalece quem cria os filhos sem companhia após uma perda.']
  }),
  saint('stein', 'f', {
    de: ['Edith Stein', 'Gott, lass mich die Wahrheit auch dort suchen, wo sie mich verändert.'],
    pl: ['Edytą Stein', 'Boże, pomóż mi szukać prawdy, nawet gdy ona mnie zmienia.'],
    en: ['Edith Stein', 'God, help me seek the truth even when it changes me.'],
    fr: ['Édith Stein', 'Seigneur, aide-moi à chercher la vérité même quand elle me transforme.'],
    es: ['Edith Stein', 'Dios, ayúdame a buscar la verdad aun cuando me transforme.'],
    pt: ['Edith Stein', 'Deus, ajuda-me a buscar a verdade mesmo quando ela me transforma.']
  }),
  saint('chmiel', 'm', {
    de: ['Bruder Albert', 'Jesus, lass mich Brot und Zeit mit einem Menschen ohne Wohnung teilen.'],
    pl: ['Bratem Albertem', 'Jezu, pomóż mi dzielić chleb i czas z osobą bez domu.'],
    en: ['Brother Albert', 'Jesus, let me share bread and time with someone who has no home.'],
    fr: ['Frère Albert', 'Jésus, aide-moi à partager mon pain et mon temps avec une personne sans abri.'],
    es: ['Hermano Alberto', 'Jesús, ayúdame a compartir pan y tiempo con quien no tiene hogar.'],
    pt: ['Irmão Alberto', 'Jesus, ajuda-me a partilhar pão e tempo com quem não tem casa.']
  }),
  saint('raphael', 'm', {
    de: ['Rafael Kalinowski', 'Herr, lass im Gebet auch die Jahre fern der Heimat Frucht tragen.'],
    pl: ['Rafałem Kalinowskim', 'Panie, niech w modlitwie owocują nawet lata spędzone z dala od ojczyzny.'],
    en: ['Raphael Kalinowski', 'Lord, let even the years spent far from home bear fruit in prayer.'],
    fr: ['Raphaël Kalinowski', 'Seigneur, que même les années d’exil portent du fruit dans la prière.'],
    es: ['Rafael Kalinowski', 'Señor, que hasta los años de exilio den fruto en la oración.'],
    pt: ['Rafael Kalinowski', 'Senhor, que até os anos de exílio deem fruto na oração.']
  }),
  saint('lwanga', 'm', {
    de: ['Karl Lwanga', 'Gott, gib mir Entschlossenheit, junge Menschen vor Übergriffen zu schützen.'],
    pl: ['Karolem Lwangą', 'Boże, daj mi odwagę chronić młodych ludzi przed krzywdą.'],
    en: ['Charles Lwanga', 'God, give me the resolve to protect young people from abuse.'],
    fr: ['Charles Lwanga', 'Seigneur, donne-moi la force de protéger les jeunes contre les abus.'],
    es: ['Carlos Lwanga', 'Dios, dame firmeza para proteger a los jóvenes del abuso.'],
    pt: ['Carlos Lwanga', 'Deus, dá-me firmeza para proteger os jovens de abusos.']
  }),
  saint('porres', 'm', {
    de: ['Martin de Porres', 'Herr, lass mich auch die Arbeit gern tun, die niemand bemerkt.'],
    pl: ['Marcinem de Porres', 'Panie, pomóż mi z radością wykonać pracę, której nikt nie zauważy.'],
    en: ['Martin de Porres', 'Lord, help me do the unnoticed tasks with joy.'],
    fr: ['Martin de Porrès', 'Seigneur, aide-moi à faire avec joie le travail que personne ne remarque.'],
    es: ['Martín de Porres', 'Señor, ayúdame a hacer con alegría las tareas que nadie nota.'],
    pt: ['Martinho de Porres', 'Senhor, ajuda-me a fazer com alegria o trabalho que ninguém nota.']
  }),
  saint('couderc', 'f', {
    de: ['Thérèse Couderc', 'Jesus, lass mich dir überlassen, was ich selbst nicht in der Hand habe.'],
    pl: ['Teresą Couderc', 'Jezu, pomóż mi oddać Ci to, na co nie mam wpływu.'],
    en: ['Thérèse Couderc', 'Jesus, help me surrender to you what is beyond my control.'],
    fr: ['Thérèse Couderc', 'Jésus, apprends-moi à te confier ce qui échappe à mon pouvoir.'],
    es: ['Teresa Couderc', 'Jesús, ayúdame a entregarte lo que no está en mis manos.'],
    pt: ['Teresa Couderc', 'Jesus, ajuda-me a entregar-te o que não está nas minhas mãos.']
  }),
  saint('eymard', 'm', {
    de: ['Peter Julian Eymard', 'Jesus, ich bleibe einen Augenblick vor dir im Brot der Eucharistie.'],
    pl: ['Piotrem Eymardem', 'Jezu, zatrzymuję się na chwilę przed Tobą w Eucharystii.'],
    en: ['Peter Julian Eymard', 'Jesus, I pause to adore you in the Eucharist.'],
    fr: ['Pierre-Julien Eymard', 'Jésus, je m’arrête un instant pour t’adorer dans l’Eucharistie.'],
    es: ['Pedro Julián Eymard', 'Jesús, me detengo un momento para adorarte en la Eucaristía.'],
    pt: ['Pedro Julião Eymard', 'Jesus, paro um instante para te adorar na Eucaristia.']
  }),
  saint('goretti', 'f', {
    de: ['Maria Goretti', 'Gott, beschütze Kinder vor Gewalt und gib ihnen Menschen, die ihnen glauben.'],
    pl: ['Marią Goretti', 'Boże, chroń dzieci przed przemocą i daj im ludzi, którzy im uwierzą.'],
    en: ['Maria Goretti', 'God, protect children from violence and give them people who believe them.'],
    fr: ['Maria Goretti', 'Seigneur, protège les enfants de la violence et donne-leur des adultes qui les croient.'],
    es: ['María Goretti', 'Dios, protege a los niños de la violencia y dales personas que les crean.'],
    pt: ['Maria Goretti', 'Deus, protege as crianças da violência e dá-lhes pessoas que acreditem nelas.']
  }),
  saint('mazzarello', 'f', {
    de: ['Maria Mazzarello', 'Gott, lass jedes Mädchen entdecken, was in ihm steckt.'],
    pl: ['Marią Mazzarello', 'Boże, pomóż każdej dziewczynie odkryć jej talenty.'],
    en: ['Mary Mazzarello', 'God, help every girl discover her gifts.'],
    fr: ['Marie Mazzarello', 'Seigneur, aide chaque fille à découvrir ses talents.'],
    es: ['María Mazzarello', 'Dios, ayuda a cada niña a descubrir sus dones.'],
    pt: ['Maria Mazzarello', 'Deus, ajuda cada menina a descobrir os seus dons.']
  }),
  saint('savio', 'm', {
    de: ['Dominikus Savio', 'Jesus, zeig mir auf dem Schulhof, wer noch einen Freund sucht.'],
    pl: ['Dominikiem Savio', 'Jezu, pokaż mi na szkolnym podwórku, kto potrzebuje przyjaciela.'],
    en: ['Dominic Savio', 'Jesus, help me notice who needs a friend in the schoolyard.'],
    fr: ['Dominique Savio', 'Jésus, montre-moi qui cherche un ami dans la cour de récréation.'],
    es: ['Domingo Savio', 'Jesús, muéstrame quién necesita un amigo en el patio del colegio.'],
    pt: ['Domingos Sávio', 'Jesus, mostra-me quem precisa de um amigo no pátio da escola.']
  }),
  saint('piusx', 'm', {
    de: ['Pius X', 'Jesus, begleite die Kinder, die dich zum ersten Mal in der Kommunion empfangen.'],
    pl: ['Piusem X', 'Jezu, bądź z dziećmi, które przyjmą Cię w Pierwszej Komunii Świętej.'],
    en: ['Pius X', 'Jesus, be close to the children receiving you in their First Communion.'],
    fr: ['Pie X', 'Jésus, accompagne les enfants qui te reçoivent pour la première fois à la communion.'],
    es: ['Pío X', 'Jesús, acompaña a los niños que te reciben en su primera comunión.'],
    pt: ['Pio X', 'Jesus, acompanha as crianças que te recebem na primeira comunhão.']
  }),
  saint('claret', 'm', {
    de: ['Antonius Claret', 'Herr, lass ein Wort aus dem Evangelium heute durch mich weiterklingen.'],
    pl: ['Antonim Claretem', 'Panie, niech dziś przeze mnie zabrzmi słowo Ewangelii.'],
    en: ['Anthony Claret', 'Lord, let a word of the Gospel echo through me today.'],
    fr: ['Antoine Claret', 'Seigneur, fais résonner par moi une parole de l’Évangile aujourd’hui.'],
    es: ['Antonio Claret', 'Señor, que hoy resuene en mí y en mis palabras tu Evangelio.'],
    pt: ['Antônio Claret', 'Senhor, que hoje uma palavra do Evangelho ecoe através de mim.']
  }),
  saint('pallotti', 'm', {
    de: ['Vinzenz Pallotti', 'Jesus, zeig mir, welche Gabe ich in unserer Gemeinde einbringen kann.'],
    pl: ['Wincentym Pallottim', 'Jezu, pokaż mi, jakim darem mogę służyć w naszej parafii.'],
    en: ['Vincent Pallotti', 'Jesus, show me which gift I can share with my parish.'],
    fr: ['Vincent Pallotti', 'Jésus, montre-moi quel don mettre au service de ma paroisse.'],
    es: ['Vicente Pallotti', 'Jesús, muéstrame qué don puedo ofrecer a mi parroquia.'],
    pt: ['Vicente Pallotti', 'Jesus, mostra-me que dom posso oferecer à minha paróquia.']
  }),
  saint('bobola', 'm', {
    de: ['Andreas Bobola', 'Christus, führe getrennte Christen im Gebet zusammen.'],
    pl: ['Andrzejem Bobolą', 'Chryste, zjednocz w modlitwie podzielonych chrześcijan.'],
    en: ['Andrew Bobola', 'Christ, bring divided Christians together in prayer.'],
    fr: ['André Bobola', 'Christ, rassemble dans la prière les chrétiens divisés.'],
    es: ['Andrés Bobola', 'Cristo, reúne en oración a los cristianos divididos.'],
    pt: ['André Bobola', 'Cristo, reúne em oração os cristãos divididos.']
  }),
  saint('kinga', 'f', {
    de: ['Kinga', 'Gott, behüte die Menschen, die tief unter der Erde arbeiten.'],
    pl: ['Kingą', 'Boże, strzeż ludzi, którzy pracują głęboko pod ziemią.'],
    en: ['Kinga', 'God, watch over those who work deep underground.'],
    fr: ['Kinga', 'Seigneur, veille sur ceux qui travaillent au fond des mines.'],
    es: ['Kinga', 'Dios, cuida de quienes trabajan en las profundidades de la tierra.'],
    pt: ['Kinga', 'Deus, protege quem trabalha nas profundezas da terra.']
  }),
  saint('frassati', 'm', {
    de: ['Pier Giorgio Frassati', 'Jesus, lass mich auf dem Weg zum Gipfel den Langsamsten nicht vergessen.'],
    pl: ['Piotrem Jerzym Frassatim', 'Jezu, w drodze na szczyt pomóż mi pamiętać o tych, którzy idą najwolniej.'],
    en: ['Pier Giorgio Frassati', 'Jesus, on the way to the summit, keep me mindful of the slowest walker.'],
    fr: ['Pier Giorgio Frassati', 'Jésus, en montant au sommet, aide-moi à attendre ceux qui avancent moins vite.'],
    es: ['Pier Giorgio Frassati', 'Jesús, camino de la cumbre, ayúdame a esperar a quien va más despacio.'],
    pt: ['Pier Giorgio Frassati', 'Jesus, a caminho do cume, ajuda-me a esperar por quem anda mais devagar.']
  }),
  saint('chiara', 'f', {
    de: ['Chiara Luce Badano', 'Jesus, lass meine Freude auch im Krankenzimmer Platz finden.'],
    pl: ['Chiarą Luce Badano', 'Jezu, daj mi radość także w szpitalnej sali.'],
    en: ['Chiara Luce Badano', 'Jesus, let joy find room even in my hospital bed.'],
    fr: ['Chiara Luce Badano', 'Jésus, laisse la joie entrer jusque dans ma chambre d’hôpital.'],
    es: ['Chiara Luce Badano', 'Jesús, que la alegría entre también en mi habitación del hospital.'],
    pt: ['Chiara Luce Badano', 'Jesus, que a alegria entre também no meu quarto de hospital.']
  }, true),
  saint('popiel', 'm', {
    de: ['Jerzy Popiełuszko', 'Jesus, hilf mir, das Böse durch das Gute zu überwinden.'],
    pl: ['ks. Jerzym Popiełuszką', 'Jezu, pomóż mi zło dobrem zwyciężać.'],
    en: ['Jerzy Popiełuszko', 'Jesus, help me overcome evil with good.'],
    fr: ['Jerzy Popiełuszko', 'Jésus, aide-moi à vaincre le mal par le bien.'],
    es: ['Jerzy Popiełuszko', 'Jesús, ayúdame a vencer el mal con el bien.'],
    pt: ['Jerzy Popiełuszko', 'Jesus, ajuda-me a vencer o mal com o bem.']
  }, true),
  saint('sopocko', 'm', {
    de: ['Michał Sopoćko', 'Jesus, lass mich in der Beichte deiner Barmherzigkeit vertrauen.'],
    pl: ['ks. Michałem Sopoćką', 'Jezu, pomóż mi w spowiedzi zaufać Twojemu miłosierdziu.'],
    en: ['Michał Sopoćko', 'Jesus, help me trust in your mercy in confession.'],
    fr: ['Michał Sopoćko', 'Jésus, aide-moi à me confier à ta miséricorde dans la confession.'],
    es: ['Michał Sopoćko', 'Jesús, ayúdame a confiar en tu misericordia al confesarme.'],
    pt: ['Michał Sopoćko', 'Jesus, ajuda-me a confiar na tua misericórdia na confissão.']
  }, true),
  saint('gianna', 'f', {
    de: ['Gianna Beretta Molla', 'Jesus, behüte die Mütter und die Kinder, die sie erwarten.'],
    pl: ['Joanną Berettą Mollą', 'Jezu, strzeż matek i dzieci, których oczekują.'],
    en: ['Gianna Beretta Molla', 'Jesus, watch over mothers and the children they carry.'],
    fr: ['Gianna Beretta Molla', 'Jésus, veille sur les mères et les enfants qu’elles portent.'],
    es: ['Gianna Beretta Molla', 'Jesús, cuida a las madres y a los hijos que esperan.'],
    pt: ['Gianna Beretta Molla', 'Jesus, guarda as mães e os filhos que esperam.']
  }),
  saint('joselito', 'm', {
    de: ['José Sánchez del Río', 'Jesus, gib jungen Menschen Mut, zu dir zu stehen.'],
    pl: ['José Sánchezem del Río', 'Jezu, daj młodym odwagę przyznawać się do Ciebie.'],
    en: ['José Sánchez del Río', 'Jesus, give young people courage to stand by you.'],
    fr: ['José Sánchez del Río', 'Jésus, donne aux jeunes le courage de rester à tes côtés.'],
    es: ['José Sánchez del Río', 'Jesús, da a los jóvenes valor para seguir a tu lado.'],
    pt: ['José Sánchez del Río', 'Jesus, dá aos jovens coragem para ficarem ao teu lado.']
  }),
  saint('john23', 'm', {
    de: ['Johannes XXIII.', 'Jesus, öffne meine Tür für ein Gespräch, das Frieden stiftet.'],
    pl: ['Janem XXIII', 'Jezu, otwórz moje drzwi na rozmowę, która przynosi pokój.'],
    en: ['John XXIII', 'Jesus, open my door to a conversation that brings peace.'],
    fr: ['Jean XXIII', 'Jésus, ouvre ma porte à un dialogue qui apporte la paix.'],
    es: ['Juan XXIII', 'Jesús, abre mi puerta a un diálogo que traiga paz.'],
    pt: ['João XXIII', 'Jesus, abre a minha porta a uma conversa que traga paz.']
  }),
  saint('paul6', 'm', {
    de: ['Paul VI.', 'Jesus, schenke mir Worte, die dein Evangelium verständlich machen.'],
    pl: ['Pawłem VI', 'Jezu, daj mi słowa, które pomogą innym zrozumieć Ewangelię.'],
    en: ['Paul VI', 'Jesus, give me words that help others understand your Gospel.'],
    fr: ['Paul VI', 'Jésus, donne-moi les mots pour faire comprendre ton Évangile.'],
    es: ['Pablo VI', 'Jesús, dame palabras que ayuden a comprender tu Evangelio.'],
    pt: ['Paulo VI', 'Jesus, dá-me palavras que ajudem a compreender o teu Evangelho.']
  }),
  saint('romero', 'm', {
    de: ['Óscar Romero', 'Jesus, lass mich für die sprechen, die niemand anhört.'],
    pl: ['Óscarem Romerem', 'Jezu, pomóż mi przemówić w imieniu tych, których nikt nie słucha.'],
    en: ['Óscar Romero', 'Jesus, help me speak for those no one hears.'],
    fr: ['Óscar Romero', 'Jésus, aide-moi à parler pour ceux que personne n’écoute.'],
    es: ['Óscar Romero', 'Jesús, ayúdame a hablar por quienes nadie escucha.'],
    pt: ['Óscar Romero', 'Jesus, ajuda-me a falar por quem ninguém escuta.']
  }),
  saint('jacinta', 'f', {
    de: ['Jacinta Marto', 'Maria, ich bete heute mit dir für die Menschen, die leiden.'],
    pl: ['Hiacyntą Marto', 'Maryjo, modlę się dziś z Tobą za cierpiących.'],
    en: ['Jacinta Marto', 'Mary, today I pray with you for all who suffer.'],
    fr: ['Jacinta Marto', 'Marie, aujourd’hui je prie avec toi pour ceux qui souffrent.'],
    es: ['Jacinta Marto', 'María, hoy rezo contigo por quienes sufren.'],
    pt: ['Jacinta Marto', 'Maria, hoje rezo contigo por quem sofre.']
  }),
  saint('francisco', 'm', {
    de: ['Francisco Marto', 'Jesus, ich bleibe einen Augenblick still bei dir.'],
    pl: ['Franciszkiem Marto', 'Jezu, zostanę chwilę przy Tobie w ciszy.'],
    en: ['Francisco Marto', 'Jesus, let me stay a moment in silence with you.'],
    fr: ['Francisco Marto', 'Jésus, je reste un instant en silence auprès de toi.'],
    es: ['Francisco Marto', 'Jesús, me quedo un momento en silencio contigo.'],
    pt: ['Francisco Marto', 'Jesus, fico um momento em silêncio contigo.']
  }),
  saint('escriva', 'm', {
    de: ['Josemaría Escrivá', 'Jesus, sei mir bei der unscheinbarsten Arbeit nahe.'],
    pl: ['Josemaríą Escrivą', 'Jezu, bądź przy mnie w najzwyklejszej pracy.'],
    en: ['Josemaría Escrivá', 'Jesus, be close to me in the most ordinary task.'],
    fr: ['Josemaría Escrivá', 'Jésus, sois près de moi dans la tâche la plus ordinaire.'],
    es: ['Josemaría Escrivá', 'Jesús, acompáñame en la tarea más sencilla.'],
    pt: ['Josemaría Escrivá', 'Jesus, acompanha-me na tarefa mais simples.']
  }),
  saint('foucauld', 'm', {
    de: ['Charles de Foucauld', 'Jesus, lass mich im Fremden einen Bruder sehen.'],
    pl: ['Karolem de Foucauld', 'Jezu, naucz mnie dostrzegać brata w nieznajomym.'],
    en: ['Charles de Foucauld', 'Jesus, teach me to see a brother in a stranger.'],
    fr: ['Charles de Foucauld', 'Jésus, apprends-moi à voir un frère dans l’étranger.'],
    es: ['Carlos de Foucauld', 'Jesús, enséñame a ver un hermano en el desconocido.'],
    pt: ['Carlos de Foucauld', 'Jesus, ensina-me a ver um irmão no desconhecido.']
  }),
  saint('brandsma', 'm', {
    de: ['Titus Brandsma', 'Jesus, schütze die Menschen, die unter Gefahr die Wahrheit schreiben.'],
    pl: ['Tytusem Brandsmą', 'Jezu, chroń tych, którzy ryzykują życie, pisząc prawdę.'],
    en: ['Titus Brandsma', 'Jesus, protect those who risk their lives to report the truth.'],
    fr: ['Titus Brandsma', 'Jésus, protège ceux qui risquent leur vie pour écrire la vérité.'],
    es: ['Tito Brandsma', 'Jesús, protege a quienes arriesgan la vida por escribir la verdad.'],
    pt: ['Tito Brandsma', 'Jesus, protege quem arrisca a vida para escrever a verdade.']
  }),
  saint('mandic', 'm', {
    de: ['Leopold Mandić', 'Jesus, nimm mir die Angst vor der Beichte.'],
    pl: ['Leopoldem Mandiciem', 'Jezu, uwolnij mnie od lęku przed spowiedzią.'],
    en: ['Leopold Mandić', 'Jesus, ease my fear of going to confession.'],
    fr: ['Léopold Mandić', 'Jésus, apaise ma peur de me confesser.'],
    es: ['Leopoldo Mandić', 'Jesús, quítame el miedo a confesarme.'],
    pt: ['Leopoldo Mandić', 'Jesus, tira-me o medo de me confessar.']
  }),
  saint('bessette', 'm', {
    de: ['André Bessette', 'Jesus, lass mich den Menschen vor meiner Tür freundlich empfangen.'],
    pl: ['Andrzejem Bessette’em', 'Jezu, pomóż mi serdecznie przyjąć tego, kto puka do drzwi.'],
    en: ['André Bessette', 'Jesus, help me welcome whoever knocks at my door.'],
    fr: ['André Bessette', 'Jésus, aide-moi à bien accueillir celui qui frappe à ma porte.'],
    es: ['André Bessette', 'Jesús, ayúdame a acoger a quien llama a mi puerta.'],
    pt: ['André Bessette', 'Jesus, ajuda-me a acolher quem bate à minha porta.']
  }),
  saint('drexel', 'f', {
    de: ['Katharine Drexel', 'Jesus, öffne jedem Kind die Tür zu einer guten Schule.'],
    pl: ['Katarzyną Drexel', 'Jezu, otwórz każdemu dziecku drzwi dobrej szkoły.'],
    en: ['Katharine Drexel', 'Jesus, open the door of a good school to every child.'],
    fr: ['Katharine Drexel', 'Jésus, ouvre à chaque enfant la porte d’une bonne école.'],
    es: ['Katharine Drexel', 'Jesús, abre a cada niño las puertas de una buena escuela.'],
    pt: ['Katharine Drexel', 'Jesus, abre a cada criança as portas de uma boa escola.']
  }),
  saint('cope', 'f', {
    de: ['Marianne Cope', 'Jesus, hilf mir, einen Kranken zu besuchen, der selten Besuch bekommt.'],
    pl: ['Marianną Cope', 'Jezu, pomóż mi odwiedzić chorego, do którego rzadko ktoś przychodzi.'],
    en: ['Marianne Cope', 'Jesus, lead me to someone who is ill and rarely has a visitor.'],
    fr: ['Marianne Cope', 'Jésus, conduis-moi auprès d’un malade qui reçoit peu de visites.'],
    es: ['Marianne Cope', 'Jesús, llévame a visitar a un enfermo al que pocos acompañan.'],
    pt: ['Marianne Cope', 'Jesus, leva-me a visitar um doente que poucas visitas recebe.']
  }),
  saint('urszula', 'f', {
    de: ['Urszula Ledóchowska', 'Jesus, gib mir Geduld mit denen, die mir anvertraut sind.'],
    pl: ['Urszulą Ledóchowską', 'Jezu, daj mi cierpliwość do tych, których mi powierzono.'],
    en: ['Urszula Ledóchowska', 'Jesus, give me patience with those in my care.'],
    fr: ['Urszula Ledóchowska', 'Jésus, donne-moi la patience avec ceux qui me sont confiés.'],
    es: ['Urszula Ledóchowska', 'Jesús, dame paciencia con quienes están a mi cuidado.'],
    pt: ['Urszula Ledóchowska', 'Jesus, dá-me paciência com quem me foi confiado.']
  }),
  saint('pelczar', 'm', {
    de: ['Józef Sebastian Pelczar', 'Jesus, forme mein Herz nach deinem Herzen.'],
    pl: ['Józefem Sebastianem Pelczarem', 'Jezu, ukształtuj moje serce na wzór Twojego Serca.'],
    en: ['Józef Sebastian Pelczar', 'Jesus, shape my heart after your own.'],
    fr: ['Józef Sebastian Pelczar', 'Jésus, façonne mon cœur à l’image du tien.'],
    es: ['Józef Sebastian Pelczar', 'Jesús, modela mi corazón a imagen del tuyo.'],
    pt: ['Józef Sebastian Pelczar', 'Jesus, molda o meu coração à imagem do teu.']
  }),
  saint('gorazd', 'm', {
    de: ['Zygmunt Gorazdowski', 'Jesus, zeig mir, mit wem ich heute mein Brot teilen kann.'],
    pl: ['Zygmuntem Gorazdowskim', 'Jezu, pokaż mi, z kim mogę dziś podzielić się chlebem.'],
    en: ['Zygmunt Gorazdowski', 'Jesus, show me who needs a share of my bread today.'],
    fr: ['Zygmunt Gorazdowski', 'Jésus, montre-moi avec qui partager mon pain aujourd’hui.'],
    es: ['Zygmunt Gorazdowski', 'Jesús, muéstrame con quién compartir hoy mi pan.'],
    pt: ['Zygmunt Gorazdowski', 'Jesus, mostra-me com quem repartir hoje o meu pão.']
  }),
  saint('hurtado', 'm', {
    de: ['Alberto Hurtado', 'Jesus, schenke jedem Menschen ein sicheres Dach für die Nacht.'],
    pl: ['Albertem Hurtado', 'Jezu, daj każdemu bezpieczny dach nad głową na tę noc.'],
    en: ['Alberto Hurtado', 'Jesus, give everyone a safe place to sleep tonight.'],
    fr: ['Alberto Hurtado', 'Jésus, donne à chacun un lieu sûr pour dormir cette nuit.'],
    es: ['Alberto Hurtado', 'Jesús, da a todos un lugar seguro donde dormir esta noche.'],
    pt: ['Alberto Hurtado', 'Jesus, dá a todos um lugar seguro para dormir esta noite.']
  }),
  saint('andes', 'f', {
    de: ['Teresa von den Anden', 'Jesus, lass mich deine Nähe in der Stille der Berge spüren.'],
    pl: ['Teresą z Andów', 'Jezu, daj mi odczuć Twoją bliskość w ciszy gór.'],
    en: ['Teresa of the Andes', 'Jesus, let me feel you near in the stillness of the mountains.'],
    fr: ['Thérèse des Andes', 'Jésus, fais-moi sentir ta présence dans le silence des montagnes.'],
    es: ['Teresa de los Andes', 'Jesús, déjame sentir tu cercanía en el silencio de las montañas.'],
    pt: ['Teresa dos Andes', 'Jesus, deixa-me sentir a tua presença no silêncio das montanhas.']
  }),
  saint('dulce', 'f', {
    de: ['Dulce der Armen', 'Jesus, zeig mir, was ich einem Menschen in Not heute geben kann.'],
    pl: ['Dulce od Ubogich', 'Jezu, pokaż mi, co mogę dziś dać człowiekowi w potrzebie.'],
    en: ['Dulce of the Poor', 'Jesus, show me what I can give someone in need today.'],
    fr: ['Dulce des Pauvres', 'Jésus, montre-moi ce que je peux offrir aujourd’hui à une personne dans le besoin.'],
    es: ['Dulce de los Pobres', 'Jesús, muéstrame qué puedo dar hoy a quien lo necesita.'],
    pt: ['Dulce dos Pobres', 'Jesus, mostra-me o que posso dar hoje a quem precisa.']
  }),
  saint('alphonsa', 'f', {
    de: ['Alphonsa von Indien', 'Jesus, bleib bei mir, wenn der Schmerz mich wach hält.'],
    pl: ['Alfonsą z Indii', 'Jezu, zostań przy mnie, gdy ból nie daje mi zasnąć.'],
    en: ['Alphonsa of India', 'Jesus, stay with me when pain keeps me awake.'],
    fr: ['Alphonsa de l’Inde', 'Jésus, reste auprès de moi quand la douleur me tient éveillé.'],
    es: ['Alfonsa de la India', 'Jesús, quédate conmigo cuando el dolor me impida dormir.'],
    pt: ['Alfonsa da Índia', 'Jesus, fica comigo quando a dor me tira o sono.']
  }),
  saint('thresia', 'f', {
    de: ['Mariam Thresia', 'Jesus, schenk den Familien nach einem Streit den ersten guten Satz.'],
    pl: ['Mariam Thresią', 'Jezu, pomóż rodzinom znaleźć pierwsze dobre słowo po kłótni.'],
    en: ['Mariam Thresia', 'Jesus, give families the first kind word after a quarrel.'],
    fr: ['Mariam Thresia', 'Jésus, inspire aux familles le premier mot doux après une dispute.'],
    es: ['Mariam Thresia', 'Jesús, da a las familias la primera palabra amable tras una discusión.'],
    pt: ['Mariam Thresia', 'Jesus, dá às famílias a primeira palavra de carinho depois de uma discussão.']
  }),
  saint('euphrasia', 'f', {
    de: ['Euphrasia Eluvathingal', 'Jesus, dir vertraue ich die Bitten an, die man mir anvertraut hat.'],
    pl: ['Eufrazją Eluvathingal', 'Jezu, oddaję Ci sprawy tych, którzy prosili mnie o modlitwę.'],
    en: ['Euphrasia Eluvathingal', 'Jesus, I bring you the needs of those who asked for my prayers.'],
    fr: ['Euphrasia Eluvathingal', 'Jésus, je te confie les intentions de ceux qui m’ont demandé de prier.'],
    es: ['Euphrasia Eluvathingal', 'Jesús, te confío las intenciones de quienes me pidieron oración.'],
    pt: ['Euphrasia Eluvathingal', 'Jesus, confio-te as intenções de quem me pediu uma oração.']
  }),
  saint('toribio', 'm', {
    de: ['Toribio Romo', 'Jesus, begleite alle, die fern der Heimat Arbeit suchen.'],
    pl: ['Toribiem Romo', 'Jezu, bądź z tymi, którzy szukają pracy daleko od domu.'],
    en: ['Toribio Romo', 'Jesus, travel with those seeking work far from home.'],
    fr: ['Toribio Romo', 'Jésus, accompagne ceux qui cherchent du travail loin de chez eux.'],
    es: ['Toribio Romo', 'Jesús, acompaña a quienes buscan trabajo lejos de casa.'],
    pt: ['Toribio Romo', 'Jesus, acompanha quem procura trabalho longe de casa.']
  }),
  saint('magallanes', 'm', {
    de: ['Cristóbal Magallanes', 'Jesus, gib denen Kraft, die ihren Glauben nur heimlich leben können.'],
    pl: ['Cristóbalem Magallanesem', 'Jezu, umocnij tych, którzy mogą wyznawać wiarę tylko w ukryciu.'],
    en: ['Cristóbal Magallanes', 'Jesus, strengthen those who can only practise their faith in secret.'],
    fr: ['Cristóbal Magallanes', 'Jésus, fortifie ceux qui ne peuvent vivre leur foi qu’en secret.'],
    es: ['Cristóbal Magallanes', 'Jesús, fortalece a quienes solo pueden vivir su fe en secreto.'],
    pt: ['Cristóbal Magallanes', 'Jesus, fortalece quem só pode viver a fé em segredo.']
  }),
  saint('hernandez', 'm', {
    de: ['José Gregorio Hernández', 'Jesus, gib den Ärzten Zeit, ihren Patienten zuzuhören.'],
    pl: ['José Gregoriem Hernándezem', 'Jezu, daj lekarzom czas, by wysłuchać pacjentów.'],
    en: ['José Gregorio Hernández', 'Jesus, give doctors time to listen to their patients.'],
    fr: ['José Gregorio Hernández', 'Jésus, donne aux médecins le temps d’écouter leurs patients.'],
    es: ['José Gregorio Hernández', 'Jesús, da a los médicos tiempo para escuchar a sus pacientes.'],
    pt: ['José Gregorio Hernández', 'Jesus, dá aos médicos tempo para ouvirem os seus doentes.']
  }),
  saint('peterrot', 'm', {
    de: ['Peter To Rot', 'Jesus, segne alle, die Kindern das Beten beibringen.'],
    pl: ['Piotrem To Rotem', 'Jezu, błogosław tym, którzy uczą dzieci modlitwy.'],
    en: ['Peter To Rot', 'Jesus, bless everyone who teaches children to pray.'],
    fr: ['Pierre To Rot', 'Jésus, bénis ceux qui apprennent aux enfants à prier.'],
    es: ['Pedro To Rot', 'Jesús, bendice a quienes enseñan a los niños a rezar.'],
    pt: ['Pedro To Rot', 'Jesus, abençoa quem ensina as crianças a rezar.']
  }),
  saint('longo', 'm', {
    de: ['Bartolo Longo', 'Maria, führe mich mit jeder Perle näher zu Jesus.'],
    pl: ['Bartolem Longiem', 'Maryjo, z każdym paciorkiem prowadź mnie bliżej Jezusa.'],
    en: ['Bartolo Longo', 'Mary, draw me closer to Jesus with every bead.'],
    fr: ['Bartolo Longo', 'Marie, à chaque grain du chapelet, rapproche-moi de Jésus.'],
    es: ['Bartolo Longo', 'María, con cada cuenta del rosario acércame más a Jesús.'],
    pt: ['Bartolo Longo', 'Maria, aproxima-me de Jesus a cada conta do rosário.']
  }),
  saint('maloyan', 'm', {
    de: ['Ignatius Maloyan', 'Jesus, bewahre die Gemeinden, die um ihre Zukunft bangen.'],
    pl: ['Ignacym Maloyanem', 'Jezu, strzeż wspólnot, które boją się o swoją przyszłość.'],
    en: ['Ignatius Maloyan', 'Jesus, protect communities that fear for their future.'],
    fr: ['Ignace Maloyan', 'Jésus, protège les communautés qui craignent pour leur avenir.'],
    es: ['Ignacio Maloyan', 'Jesús, protege a las comunidades que temen por su futuro.'],
    pt: ['Inácio Maloyan', 'Jesus, protege as comunidades que temem pelo seu futuro.']
  }),
  saint('elisabeth', 'f', {
    de: ['Elisabeth von der Dreifaltigkeit', 'Heilige Dreifaltigkeit, lass mein Herz ein Ort deiner Ruhe sein.'],
    pl: ['Elżbietą od Trójcy Przenajświętszej', 'Trójco Święta, niech moje serce będzie miejscem Twego odpoczynku.'],
    en: ['Elizabeth of the Trinity', 'Holy Trinity, let my heart be a place of rest for you.'],
    fr: ['Élisabeth de la Trinité', 'Trinité sainte, fais de mon cœur un lieu de repos pour toi.'],
    es: ['Isabel de la Trinidad', 'Trinidad Santa, que mi corazón sea tu lugar de descanso.'],
    pt: ['Isabel da Trindade', 'Trindade Santa, faz do meu coração um lugar de repouso para ti.']
  }),
  saint('mackillop', 'f', {
    de: ['Mary MacKillop', 'Jesus, stärke die Lehrer, die heute ein Kind ermutigen.'],
    pl: ['Marią MacKillop', 'Jezu, dodaj sił nauczycielom, którzy dziś dodają otuchy dzieciom.'],
    en: ['Mary MacKillop', 'Jesus, strengthen the teachers who encourage a child today.'],
    fr: ['Mary MacKillop', 'Jésus, soutiens les enseignants qui encouragent un enfant aujourd’hui.'],
    es: ['Mary MacKillop', 'Jesús, fortalece a los maestros que hoy animan a un niño.'],
    pt: ['Mary MacKillop', 'Jesus, fortalece os professores que hoje encorajam uma criança.']
  }),
  saint('troncatti', 'f', {
    de: ['Maria Troncatti', 'Jesus, beschütze alle, die weite Wege zu Kranken zurücklegen.'],
    pl: ['Marią Troncatti', 'Jezu, strzeż tych, którzy pokonują długą drogę do chorych.'],
    en: ['Maria Troncatti', 'Jesus, protect those who travel far to care for the sick.'],
    fr: ['Maria Troncatti', 'Jésus, veille sur ceux qui font un long chemin pour soigner les malades.'],
    es: ['Maria Troncatti', 'Jesús, protege a quienes recorren largas distancias para cuidar a los enfermos.'],
    pt: ['Maria Troncatti', 'Jesus, protege quem percorre longos caminhos para cuidar dos doentes.']
  }),
  saint('orione', 'm', {
    de: ['Luigi Orione', 'Jesus, schenke Kindern ohne Eltern ein liebevolles Zuhause.'],
    pl: ['Alojzym Orione', 'Jezu, daj osieroconym dzieciom dom pełen miłości.'],
    en: ['Luigi Orione', 'Jesus, give children without parents a loving home.'],
    fr: ['Luigi Orione', 'Jésus, donne aux enfants sans parents un foyer plein d’amour.'],
    es: ['Luis Orione', 'Jesús, da un hogar lleno de amor a los niños sin padres.'],
    pt: ['Luigi Orione', 'Jesus, dá um lar cheio de amor às crianças sem pais.']
  }),
  saint('guanella', 'm', {
    de: ['Luigi Guanella', 'Jesus, hilf mir, einen alten Menschen in Ruhe erzählen zu lassen.'],
    pl: ['Alojzym Guanellą', 'Jezu, pomóż mi cierpliwie wysłuchać opowieści starszej osoby.'],
    en: ['Luigi Guanella', 'Jesus, help me give an older person time to tell their story.'],
    fr: ['Luigi Guanella', 'Jésus, aide-moi à laisser à une personne âgée le temps de se raconter.'],
    es: ['Luis Guanella', 'Jesús, ayúdame a dar a una persona mayor tiempo para contar su historia.'],
    pt: ['Luigi Guanella', 'Jesus, ajuda-me a dar a uma pessoa idosa tempo para contar a sua história.']
  }),
  saint('moscati', 'm', {
    de: ['Giuseppe Moscati', 'Jesus, segne die Hände, die heute Wunden versorgen.'],
    pl: ['Józefem Moscatim', 'Jezu, błogosław dłonie, które dziś opatrują rany.'],
    en: ['Giuseppe Moscati', 'Jesus, bless the hands that dress wounds today.'],
    fr: ['Giuseppe Moscati', 'Jésus, bénis les mains qui pansent les blessures aujourd’hui.'],
    es: ['Giuseppe Moscati', 'Jesús, bendice las manos que hoy curan heridas.'],
    pt: ['Giuseppe Moscati', 'Jesus, abençoa as mãos que hoje tratam feridas.']
  }),
  christ('jezus', {
    de: ['der Barmherzige', 'Jesus, durch dein Leiden erbarme dich unser und der ganzen Welt.', ','],
    pl: ['Miłosierny', 'Jezu, przez swoją mękę okaż miłosierdzie nam i całemu światu.'],
    en: ['the Merciful One', 'Jesus, through your Passion, have mercy on us and on the whole world.', ','],
    fr: ['le Miséricordieux', 'Jésus, par ta Passion, prends pitié de nous et du monde entier.', ','],
    es: ['misericordioso', 'Jesús, por tu pasión, ten misericordia de nosotros y del mundo entero.'],
    pt: ['misericordioso', 'Jesus, pela tua paixão, tem misericórdia de nós e do mundo inteiro.']
  }),
  christ('sacred', {
    de: ['mit dem heiligsten Herzen', 'Herz Jesu, entzünde in mir Liebe, wo ich gleichgültig geworden bin.'],
    pl: ['o Najświętszym Sercu', 'Serce Jezusa, rozpal we mnie miłość tam, gdzie pojawiła się obojętność.'],
    en: ['with His Sacred Heart', 'Heart of Jesus, kindle love in me where I have grown indifferent.'],
    fr: ['au Sacré-Cœur', 'Cœur de Jésus, ranime en moi l’amour là où je suis devenu indifférent.'],
    es: ['con su Sagrado Corazón', 'Corazón de Jesús, enciende tu amor donde ha crecido mi indiferencia.'],
    pt: ['com o seu Sagrado Coração', 'Coração de Jesus, acende o amor onde cresceu a minha indiferença.']
  }),
  christ('blood', {
    de: ['der sein Blut für uns gab', 'Jesus, durch dein vergossenes Blut befreie uns von der Last der Schuld.', ','],
    pl: ['który przelał za nas Krew', 'Jezu, przez przelaną Krew uwolnij nas od ciężaru winy.', ','],
    en: ['who shed His blood for us', 'Jesus, by the blood you shed, free us from the burden of guilt.', ','],
    fr: ['qui a versé son sang', 'Jésus, par ton sang versé, délivre-nous du poids de nos fautes.', ','],
    es: ['que derramó su sangre', 'Jesús, por tu sangre derramada, líbranos del peso de la culpa.', ','],
    pt: ['que derramou o seu sangue', 'Jesus, pelo sangue que derramaste, livra-nos do peso da culpa.', ',']
  }),
  christ('holyname', {
    de: ['dessen Name uns rettet', 'Jesus, dein Name sei mein Gebet, wenn mir jedes andere Wort fehlt.', ','],
    pl: ['którego Imię nas zbawia', 'Jezu, niech Twoje imię będzie moją modlitwą, gdy zabraknie innych słów.', ','],
    en: ['whose name saves us', 'Jesus, let your name be my prayer when no other words come.', ','],
    fr: ['dont le nom nous sauve', 'Jésus, que ton nom soit ma prière quand les mots me manquent.', ','],
    es: ['cuyo nombre nos salva', 'Jesús, que tu nombre sea mi oración cuando me falten las palabras.', ','],
    pt: ['cujo nome nos salva', 'Jesus, que teu nome seja minha oração quando me faltarem palavras.', ',']
  }),
  christ('king', {
    de: ['unser König', 'Jesus, regiere in meinem Herzen und lehre mich zu dienen.', ','],
    pl: ['Król', 'Jezu, króluj w moim sercu i ucz mnie służyć.'],
    en: ['our King', 'Jesus, reign in my heart and teach me to serve.', ','],
    fr: ['notre Roi', 'Jésus, règne dans mon cœur et apprends-moi à servir.', ','],
    es: ['nuestro Rey', 'Jesús, reina en mi corazón y enséñame a servir.', ','],
    pt: ['nosso Rei', 'Jesus, reina no meu coração e ensina-me a servir.', ',']
  }),
  christ('peace', {
    de: ['der Friedensfürst', 'Jesus, schenke den Menschen Frieden, die heute mit Angst einschlafen.', ','],
    pl: ['Książę Pokoju', 'Jezu, daj pokój tym, którzy dziś zasypiają w lęku.'],
    en: ['the Prince of Peace', 'Jesus, give peace to those who fall asleep afraid tonight.', ','],
    fr: ['le Prince de la paix', 'Jésus, donne la paix à ceux qui s’endorment dans la peur ce soir.', ','],
    es: ['el Príncipe de la Paz', 'Jesús, da paz a quienes esta noche se duermen con miedo.', ','],
    pt: ['o Príncipe da Paz', 'Jesus, dá paz aos que adormecem com medo esta noite.', ',']
  }),
  christ('shepherd', {
    de: ['der gute Hirte', 'Jesus, geh dem einen nach, den wir aus dem Blick verloren haben.', ','],
    pl: ['Dobry Pasterz', 'Jezu, odszukaj tego, kogo straciliśmy z oczu.'],
    en: ['the Good Shepherd', 'Jesus, seek out the one we have lost sight of.', ','],
    fr: ['le Bon Pasteur', 'Jésus, pars à la recherche de celui que nous avons perdu de vue.', ','],
    es: ['el Buen Pastor', 'Jesús, busca a quien hemos perdido de vista.', ','],
    pt: ['o Bom Pastor', 'Jesus, procura aquele que perdemos de vista.', ',']
  }),
  christ('gethsemane', {
    de: ['betet am Ölberg', 'Jesus, lass mich bei dir wachen, wenn Angst und Einsamkeit schwer auf mir liegen.'],
    pl: ['modlący się w Ogrójcu', 'Jezu, pozwól mi czuwać z Tobą, gdy ciąży mi lęk i samotność.'],
    en: ['praying in Gethsemane', 'Jesus, let me keep watch with you when fear and loneliness weigh on me.'],
    fr: ['en prière à Gethsémani', 'Jésus, laisse-moi veiller avec toi quand la peur et la solitude me pèsent.'],
    es: ['orando en Getsemaní', 'Jesús, déjame velar contigo cuando me pesen el miedo y la soledad.'],
    pt: ['em oração no Getsémani', 'Jesus, deixa-me vigiar contigo quando o medo e a solidão pesarem sobre mim.']
  }),
  christ('eccehomo', {
    de: ['mit Dornen gekrönt', 'Jesus, du hast Spott ertragen. Lass mich die Würde der Gedemütigten schützen.', ','],
    pl: ['cierniem ukoronowany', 'Jezu wyśmiany, naucz mnie bronić godności poniżanych.'],
    en: ['crowned with thorns', 'Jesus, you endured mockery. Help me defend the dignity of those humiliated.', ','],
    fr: ['couronné d’épines', 'Jésus humilié, apprends-moi à défendre la dignité de ceux que l’on méprise.', ','],
    es: ['coronado de espinas', 'Jesús, sufriste burlas. Ayúdame a defender la dignidad de los humillados.', ','],
    pt: ['coroado de espinhos', 'Jesus, sofreste zombarias. Ajuda-me a defender a dignidade dos humilhados.', ',']
  }),
  christ('cross', {
    de: ['trägt das Kreuz', 'Jesus, zeig mir, wessen Kreuz ich heute ein Stück mittragen kann.'],
    pl: ['niosący krzyż', 'Jezu, pokaż mi, komu mogę dziś pomóc nieść krzyż.'],
    en: ['carrying His cross', 'Jesus, show me whose cross I can help carry today.'],
    fr: ['portant sa croix', 'Jésus, montre-moi qui je peux aider à porter sa croix aujourd’hui.'],
    es: ['cargando con la cruz', 'Jesús, muéstrame a quién puedo ayudar hoy a llevar su cruz.'],
    pt: ['com a cruz às costas', 'Jesus, mostra-me quem posso ajudar hoje a carregar a sua cruz.']
  }),
  christ('risen', {
    de: ['der Auferstandene', 'Auferstandener Herr, lass mich auch am Grab eines geliebten Menschen hoffen.', ','],
    pl: ['Zmartwychwstały', 'Zmartwychwstały Panie, daj mi nadzieję także przy grobie bliskiej osoby.'],
    en: ['the Risen Lord', 'Risen Lord, sustain my hope even at the grave of someone I love.', ','],
    fr: ['ressuscité', 'Seigneur ressuscité, garde mon espérance devant la tombe d’un être aimé.'],
    es: ['resucitado', 'Señor resucitado, sostén mi esperanza ante la tumba de un ser querido.'],
    pt: ['ressuscitado', 'Senhor ressuscitado, sustenta a minha esperança junto ao túmulo de quem amo.']
  }),
  christ('ascension', {
    de: ['aufgefahren in den Himmel', 'Jesus, richte meinen Blick zum Himmel und meine Schritte zum Nächsten.', ','],
    pl: ['wstępujący do nieba', 'Jezu, skieruj mój wzrok ku niebu, a moje kroki ku bliźniemu.'],
    en: ['ascending into heaven', 'Jesus, turn my eyes towards heaven and my steps towards my neighbour.'],
    fr: ['monté au ciel', 'Jésus, tourne mes yeux vers le ciel et mes pas vers mon prochain.'],
    es: ['subiendo al cielo', 'Jesús, dirige mi mirada al cielo y mis pasos al prójimo.'],
    pt: ['a subir ao Céu', 'Jesus, dirige o meu olhar para o céu e os meus passos para o próximo.']
  }),
  christ('bread', {
    de: ['das Brot des Lebens', 'Jesus, stille meinen Hunger nach dir und lass mich mein Brot teilen.', ','],
    pl: ['Chleb życia', 'Jezu, nasyć mój głód Ciebie i naucz mnie dzielić się chlebem.'],
    en: ['the Bread of Life', 'Jesus, satisfy my hunger for you and teach me to share my bread.', ','],
    fr: ['le Pain de vie', 'Jésus, comble ma faim de toi et apprends-moi à partager mon pain.', ','],
    es: ['el Pan de vida', 'Jesús, sacia mi hambre de ti y enséñame a compartir el pan.', ','],
    pt: ['o Pão da vida', 'Jesus, sacia a minha fome de ti e ensina-me a partilhar o pão.', ',']
  }),
  christ('light', {
    de: ['das Licht der Welt', 'Jesus, schenke mir genug Licht für den nächsten Schritt.', ','],
    pl: ['Światłość świata', 'Jezu, daj mi tyle światła, ile trzeba na następny krok.'],
    en: ['the Light of the World', 'Jesus, give me enough light for the next step.', ','],
    fr: ['la Lumière du monde', 'Jésus, donne-moi assez de lumière pour le prochain pas.', ','],
    es: ['la Luz del mundo', 'Jesús, dame luz suficiente para el siguiente paso.', ','],
    pt: ['a Luz do mundo', 'Jesus, dá-me luz suficiente para o próximo passo.', ',']
  }),
  christ('teacher', {
    de: ['unser Lehrer', 'Jesus, lass mich ein Wort aus deiner Lehre heute in die Tat umsetzen.', ','],
    pl: ['Nauczyciel', 'Jezu, pomóż mi dziś wprowadzić w życie jedno z Twoich słów.'],
    en: ['our Teacher', 'Jesus, help me put one thing you taught into practice today.', ','],
    fr: ['notre Maître', 'Jésus, aide-moi à mettre en pratique une de tes paroles aujourd’hui.', ','],
    es: ['nuestro Maestro', 'Jesús, ayúdame a poner hoy en práctica una de tus enseñanzas.', ','],
    pt: ['nosso Mestre', 'Jesus, ajuda-me a pôr em prática hoje um dos teus ensinamentos.', ',']
  }),
  christ('healer', {
    de: ['unser Heiland', 'Jesus, berühre in mir die Wunde, von der ich nur schwer sprechen kann.', ','],
    pl: ['Uzdrowiciel', 'Jezu, dotknij we mnie rany, o której tak trudno mi mówić.'],
    en: ['our Healer', 'Jesus, touch the wound I find hard to speak about.', ','],
    fr: ['qui nous guérit', 'Jésus, touche en moi la blessure dont j’ai du mal à parler.', ','],
    es: ['que nos sana', 'Jesús, toca en mí la herida de la que me cuesta hablar.', ','],
    pt: ['que nos cura', 'Jesus, toca em mim a ferida de que me custa falar.', ',']
  }),
  christ('nativity', {
    de: ['geboren in Betlehem', 'Jesus, als Kind hast du dich uns anvertraut. Lehre uns, die Kleinsten zu schützen.', ','],
    pl: ['narodzony w Betlejem', 'Jezu, jako dziecko zaufałeś ludziom. Naucz nas chronić najmniejszych.'],
    en: ['born in Bethlehem', 'Jesus, you came to us as a child. Teach us to protect the little ones.', ','],
    fr: ['né à Bethléem', 'Jésus, tu es venu enfant parmi nous. Apprends-nous à protéger les petits.', ','],
    es: ['nacido en Belén', 'Jesús, viniste como niño. Enséñanos a cuidar de los más pequeños.', ','],
    pt: ['nascido em Belém', 'Jesus, vieste como criança. Ensina-nos a proteger os pequeninos.', ',']
  }),
  christ('carpenter', {
    de: ['der Zimmermann aus Nazaret', 'Jesus, segne das Werk meiner Hände und die Menschen, denen es dient.', ','],
    pl: ['Cieśla z Nazaretu', 'Jezu, pobłogosław pracę moich rąk i tych, którym ona służy.'],
    en: ['the Carpenter of Nazareth', 'Jesus, bless the work of my hands and the people it serves.', ','],
    fr: ['le charpentier de Nazareth', 'Jésus, bénis le travail de mes mains et ceux à qui il profite.', ','],
    es: ['el carpintero de Nazaret', 'Jesús, bendice el trabajo de mis manos y a quienes sirve.', ','],
    pt: ['o carpinteiro de Nazaré', 'Jesus, abençoa o trabalho das minhas mãos e aqueles a quem serve.', ',']
  }),
  christ('baptism', {
    de: ['im Jordan getauft', 'Jesus, erinnere mich an die Taufe und daran, dass ich Gottes geliebtes Kind bin.', ','],
    pl: ['ochrzczony w Jordanie', 'Jezu, przypomnij mi mój chrzest i to, że jestem ukochanym dzieckiem Boga.'],
    en: ['baptized in the Jordan', 'Jesus, remind me of my baptism and that I am God’s beloved child.', ','],
    fr: ['baptisé dans le Jourdain', 'Jésus, rappelle-moi mon baptême et que je suis l’enfant bien-aimé de Dieu.', ','],
    es: ['bautizado en el Jordán', 'Jesús, recuérdame mi bautismo y el amor que Dios me tiene como hijo suyo.', ','],
    pt: ['batizado no Jordão', 'Jesus, recorda-me o meu batismo e o amor de Deus por mim.', ',']
  }),
  christ('priest', {
    de: ['der ewige Hohepriester', 'Jesus, trage unser Gebet vor den Vater, auch das unausgesprochene.', ','],
    pl: ['Wieczny Kapłan', 'Jezu, zanieś Ojcu naszą modlitwę, także tę niewypowiedzianą.'],
    en: ['the Eternal High Priest', 'Jesus, bring our prayers before the Father, even those we cannot voice.', ','],
    fr: ['le Grand Prêtre éternel', 'Jésus, porte au Père nos prières, même celles que nous ne savons pas dire.', ','],
    es: ['el Sumo y Eterno Sacerdote', 'Jesús, lleva al Padre nuestras oraciones, incluso las que no sabemos expresar.', ','],
    pt: ['o Sumo e Eterno Sacerdote', 'Jesus, leva ao Pai as nossas orações, mesmo as que não sabemos dizer.', ',']
  }),
  christ('eucharist', {
    de: ['in der Eucharistie', 'Jesus, du schenkst dich uns am Altar. Mach uns zu einer Gemeinschaft.'],
    pl: ['obecny w Eucharystii', 'Jezu, dajesz nam siebie przy ołtarzu. Uczyń nas jedną wspólnotą.'],
    en: ['in the Eucharist', 'Jesus, you give yourself to us at the altar. Make us one community.'],
    fr: ['présent dans l’Eucharistie', 'Jésus, tu te donnes à nous à l’autel. Fais de nous une seule communauté.'],
    es: ['presente en la Eucaristía', 'Jesús, te entregas en el altar. Haz de nosotros una sola comunidad.'],
    pt: ['presente na Eucaristia', 'Jesus, tu te dás a nós no altar. Faz de nós uma só comunidade.']
  }),
  christ('vine', {
    de: ['der wahre Weinstock', 'Jesus, lass mich mit dir verbunden bleiben und Frucht bringen für andere.', ','],
    pl: ['Prawdziwy Krzew Winny', 'Jezu, pomóż mi trwać w Tobie i wydawać owoce dla innych.'],
    en: ['the True Vine', 'Jesus, keep me joined to you so my life bears fruit for others.', ','],
    fr: ['la vraie Vigne', 'Jésus, que je demeure en toi et porte du fruit pour les autres.', ','],
    es: ['la Vid verdadera', 'Jesús, que permanezca unido a ti y dé fruto para los demás.', ','],
    pt: ['a Videira verdadeira', 'Jesus, que eu permaneça em ti e dê fruto para os outros.', ',']
  }),
  christ('comfort', {
    de: ['unser Tröster', 'Jesus, setz dich zu mir in meiner Trauer, bis ich wieder aufatmen kann.', ','],
    pl: ['Pocieszyciel strapionych', 'Jezu, usiądź przy mnie w smutku, aż znów odetchnę z ulgą.'],
    en: ['our Comforter', 'Jesus, sit with me in my grief until I can breathe freely again.', ','],
    fr: ['qui console les affligés', 'Jésus, reste auprès de moi dans mon deuil jusqu’à ce que je retrouve mon souffle.', ','],
    es: ['que consuela al afligido', 'Jesús, quédate conmigo en mi dolor hasta que pueda volver a respirar en paz.', ','],
    pt: ['consolador dos aflitos', 'Jesus, fica comigo na tristeza até que eu possa respirar em paz.', ',']
  }),
  christ('well', {
    de: ['die Quelle des Lebens', 'Jesus, lass aus deiner Barmherzigkeit neues Leben in mir wachsen.', ','],
    pl: ['Źródło życia', 'Jezu, niech z Twojego miłosierdzia zrodzi się we mnie nowe życie.'],
    en: ['the Fountain of Life', 'Jesus, let your mercy be the spring of new life in me.', ','],
    fr: ['la Source de vie', 'Jésus, que ta miséricorde soit en moi source de vie nouvelle.', ','],
    es: ['la Fuente de vida', 'Jesús, que tu misericordia sea en mí fuente de vida nueva.', ','],
    pt: ['a Fonte da vida', 'Jesus, que a tua misericórdia seja em mim fonte de vida nova.', ',']
  }),
  christ('pantocrat', {
    de: ['der Herr der Welt', 'Christus, in deine Hände lege ich die Welt und alles, was mir Sorgen macht.', ','],
    pl: ['Pantokrator', 'Chryste, w Twoje ręce składam świat i wszystkie moje troski.'],
    en: ['Lord of all', 'Christ, into your hands I place the world and all that troubles me.', ','],
    fr: ['le Maître de l’univers', 'Christ, je dépose entre tes mains le monde et tout ce qui m’inquiète.', ','],
    es: ['el Señor del universo', 'Cristo, pongo en tus manos el mundo y todo lo que me inquieta.', ','],
    pt: ['o Senhor do Universo', 'Cristo, entrego nas tuas mãos o mundo e tudo o que me inquieta.', ',']
  })
];
