// Original prayers, not quotations. Each group visits three shrines, then three saints.
// The zoom keeps crowns and halos inside the circular or arched frame.
export const headings = {
  de: ['Zeit für', 'Beten mit'],
  pl: ['Czas na', 'Módl się'],
  en: ['Time for', 'Pray with'],
  fr: ['Un temps pour', 'Prier avec'],
  es: ['Tiempo de', 'Reza con'],
  pt: ['Tempo de', 'Reze com']
} as const;

export type Language = keyof typeof headings;
type Prayers = Record<Language, [emphasis: string, prayer: string]>;
export type Motif = { id: string, zoom: number, place?: string, text: Prayers };
const shrine = (id: string, zoom: number, place: string, text: Prayers): Motif => ({id, zoom, place, text});
const saint = (id: string, zoom: number, text: Prayers): Motif => ({id, zoom, text});

export const journeys = [
  [
    shrine('fatima', 135, 'Fátima', {
      de: ['Hoffnung', 'Maria, lass aus jedem Ave Maria eine Bitte um Frieden werden.'],
      pl: ['nadzieję', 'Maryjo, niech każde Zdrowaś Maryjo będzie prośbą o pokój.'],
      en: ['hope', 'Mary, let every Hail Mary become a prayer for peace.'],
      fr: ['espérer', 'Marie, que chaque Je vous salue Marie soit une prière pour la paix.'],
      es: ['esperanza', 'María, que cada avemaría sea una oración por la paz.'],
      pt: ['esperança', 'Maria, que cada ave-maria seja uma oração pela paz.']
    }),
    shrine('guadalupe', 142, 'Guadalupe', {
      de: ['Vertrauen', 'Maria, erinnere mich daran, dass ich bei dir geborgen bin.'],
      pl: ['ufność', 'Maryjo, przypomnij mi, że jestem pod Twoją opieką.'],
      en: ['trust', 'Mary, remind me that I am safe in your care.'],
      fr: ['la confiance', 'Marie, rappelle-moi que je suis sous ta protection.'],
      es: ['confianza', 'María, recuérdame que estoy bajo tu amparo.'],
      pt: ['confiança', 'Maria, lembra-me que estou sob a tua proteção.']
    }),
    shrine('lourdes', 162, 'Lourdes', {
      de: ['Stille', 'Maria, sei bei denen, die heute auf eine Diagnose warten.'],
      pl: ['ciszę', 'Maryjo, bądź przy tych, którzy dziś czekają na diagnozę.'],
      en: ['stillness', 'Mary, stay with those waiting for a diagnosis today.'],
      fr: ['le silence', 'Marie, reste auprès de ceux qui attendent un diagnostic.'],
      es: ['silencio', 'María, acompaña a quienes hoy esperan un diagnóstico.'],
      pt: ['silêncio', 'Maria, acompanha quem hoje espera um diagnóstico.']
    }),
    saint('francis', 219, {
      de: ['Franziskus', 'Herr, zeig mir, wo ich heute den ersten Schritt zum Frieden tun kann.'],
      pl: ['z Franciszkiem', 'Panie, pokaż mi, gdzie dziś mogę zrobić pierwszy krok ku zgodzie.'],
      en: ['Francis', 'Lord, show me where I can take the first step towards peace today.'],
      fr: ['François', 'Seigneur, montre-moi où faire le premier pas vers la paix.'],
      es: ['Francisco', 'Señor, muéstrame dónde puedo dar hoy el primer paso hacia la paz.'],
      pt: ['Francisco', 'Senhor, mostra-me onde posso dar hoje o primeiro passo para a paz.']
    }),
    saint('clare', 218, {
      de: ['Klara von Assisi', 'Jesus, lass mich in der Stille vor dir zur Ruhe kommen.'],
      pl: ['z Klarą z Asyżu', 'Jezu, pozwól mi odpocząć w ciszy przed Tobą.'],
      en: ['Clare of Assisi', 'Jesus, let me rest in the silence of your presence.'],
      fr: ['Claire d’Assise', 'Jésus, donne-moi de goûter le silence en ta présence.'],
      es: ['Clara de Asís', 'Jesús, déjame descansar en silencio ante ti.'],
      pt: ['Clara de Assis', 'Jesus, deixa-me descansar em silêncio na tua presença.']
    }),
    saint('bernadette', 230, {
      de: ['Bernadette', 'Herr, gib mir den Mut, auch dann die Wahrheit zu sagen, wenn mir keiner glaubt.'],
      pl: ['z Bernadetą', 'Panie, daj mi odwagę mówić prawdę, nawet gdy nikt mi nie wierzy.'],
      en: ['Bernadette', 'Lord, give me courage to tell the truth even when no one believes me.'],
      fr: ['Bernadette', 'Seigneur, aide-moi à dire la vérité même si personne ne me croit.'],
      es: ['Bernadette', 'Señor, dame valor para decir la verdad aunque nadie me crea.'],
      pt: ['Bernadete', 'Senhor, dá-me coragem para dizer a verdade mesmo que ninguém acredite em mim.']
    })
  ],
  [
    shrine('czestochowa', 136, 'Częstochowa', {
      de: ['Geborgenheit', 'Schwarze Madonna, nimm meine Familie unter deinen Schutz.'],
      pl: ['bliskość', 'Czarna Madonno, weź moją rodzinę pod swoją opiekę.'],
      en: ['comfort', 'Black Madonna, hold my family close and keep us safe.'],
      fr: ['le réconfort', 'Vierge noire, prends ma famille sous ta protection.'],
      es: ['consuelo', 'Virgen Negra, acoge a mi familia bajo tu protección.'],
      pt: ['consolo', 'Virgem Negra, acolhe a minha família sob a tua proteção.']
    }),
    shrine('mariazell', 126, 'Mariazell', {
      de: ['Dankbarkeit', 'Maria, danke für die Menschen, die ein Stück Weg mit mir gehen.'],
      pl: ['wdzięczność', 'Maryjo, dziękuję za ludzi, którzy idą ze mną przez życie.'],
      en: ['gratitude', 'Mary, thank you for the people who walk beside me.'],
      fr: ['dire merci', 'Marie, merci pour ceux qui font un bout de chemin avec moi.'],
      es: ['dar gracias', 'María, gracias por quienes caminan a mi lado.'],
      pt: ['gratidão', 'Maria, agradeço por quem caminha ao meu lado.']
    }),
    shrine('aparecida', 119, 'Aparecida', {
      de: ['Zuversicht', 'Maria, steh denen bei, die heute mit leeren Händen heimkehren.'],
      pl: ['otuchę', 'Maryjo, bądź przy tych, którzy dziś wracają z pustymi rękami.'],
      en: ['courage', 'Mary, be with all who come home empty-handed today.'],
      fr: ['le courage', 'Marie, accompagne ceux qui rentrent les mains vides ce soir.'],
      es: ['ánimo', 'María, acompaña a quienes hoy vuelven a casa con las manos vacías.'],
      pt: ['ânimo', 'Maria, acompanha quem hoje volta para casa de mãos vazias.']
    }),
    saint('faustina', 213, {
      de: ['Faustina', 'Jesus, ich vertraue dir auch das an, was ich mir selbst schwer vergeben kann.'],
      pl: ['z Faustyną', 'Jezu, powierzam Ci także to, czego trudno mi sobie wybaczyć.'],
      en: ['Faustina', 'Jesus, I entrust to you even what I find hard to forgive in myself.'],
      fr: ['Faustine', 'Jésus, je te confie même ce que j’ai du mal à me pardonner.'],
      es: ['Faustina', 'Jesús, te confío incluso lo que me cuesta perdonarme.'],
      pt: ['Faustina', 'Jesus, confio a ti até aquilo que me custa perdoar em mim.']
    }),
    saint('joseph', 219, {
      de: ['Josef', 'Herr, segne die Hände, die Tag für Tag für andere arbeiten.'],
      pl: ['z Józefem', 'Panie, błogosław dłoniom, które każdego dnia pracują dla innych.'],
      en: ['Joseph', 'Lord, bless the hands that work for others day after day.'],
      fr: ['Joseph', 'Seigneur, bénis les mains qui travaillent chaque jour pour les autres.'],
      es: ['José', 'Señor, bendice las manos que día a día trabajan por los demás.'],
      pt: ['José', 'Senhor, abençoa as mãos que trabalham pelos outros todos os dias.']
    }),
    saint('therese', 222, {
      de: ['Thérèse', 'Jesus, zeig mir eine kleine Geste, die heute jemandem guttut.'],
      pl: ['z Teresą z Lisieux', 'Jezu, podpowiedz mi drobny gest, który dziś kogoś ucieszy.'],
      en: ['Thérèse', 'Jesus, show me one small kindness I can offer today.'],
      fr: ['Thérèse', 'Jésus, inspire-moi un petit geste qui fera du bien à quelqu’un.'],
      es: ['Teresita', 'Jesús, inspírame un pequeño gesto que hoy alegre a alguien.'],
      pt: ['Teresinha', 'Jesus, inspira-me um pequeno gesto que alegre alguém hoje.']
    })
  ],
  [
    shrine('knock', 122, 'Knock', {
      de: ['Nähe', 'Maria, bleib bei mir, wenn mir die Worte zum Beten fehlen.'],
      pl: ['obecność', 'Maryjo, zostań przy mnie, gdy brakuje mi słów do modlitwy.'],
      en: ['closeness', 'Mary, stay beside me when I cannot find the words to pray.'],
      fr: ['être là', 'Marie, reste près de moi quand les mots me manquent pour prier.'],
      es: ['cercanía', 'María, quédate conmigo cuando me falten palabras para rezar.'],
      pt: ['proximidade', 'Maria, fica comigo quando me faltarem palavras para rezar.']
    }),
    shrine('gietrzwald', 133, 'Gietrzwałd', {
      de: ['Gebet', 'Maria, hilf mir, heute eine Perle lang ganz bei Jesus zu sein.'],
      pl: ['modlitwę', 'Maryjo, pomóż mi przy tym paciorku skupić się tylko na Jezusie.'],
      en: ['prayer', 'Mary, help me give Jesus my full attention for this one bead.'],
      fr: ['prier', 'Marie, que je sois tout à Jésus le temps d’un grain du chapelet.'],
      es: ['oración', 'María, ayúdame a pensar solo en Jesús al pasar esta cuenta.'],
      pt: ['oração', 'Maria, ajuda-me a pensar só em Jesus ao passar esta conta do terço.']
    }),
    shrine('loreto', 123, 'Loreto', {
      de: ['Familie', 'Maria, lass an unserem Tisch immer Platz für einen Gast sein.'],
      pl: ['dom', 'Maryjo, niech przy naszym stole zawsze będzie miejsce dla gościa.'],
      en: ['home', 'Mary, may there always be room for a guest at our table.'],
      fr: ['accueillir', 'Marie, qu’il y ait toujours une place à notre table pour un invité.'],
      es: ['acoger', 'María, que siempre haya sitio para un invitado en nuestra mesa.'],
      pt: ['acolher', 'Maria, que sempre haja lugar para mais alguém à nossa mesa.']
    }),
    saint('benedict', 212, {
      de: ['Benedikt', 'Gott, gib meinem Tag einen guten Rhythmus von Arbeit und Gebet.'],
      pl: ['z Benedyktem', 'Boże, nadaj mojemu dniu dobry rytm pracy i modlitwy.'],
      en: ['Benedict', 'God, give my day a gentle rhythm of work and prayer.'],
      fr: ['Benoît', 'Seigneur, donne à ma journée un juste rythme de travail et de prière.'],
      es: ['Benito', 'Señor, ayúdame a encontrar tiempo para el trabajo y la oración.'],
      pt: ['Bento', 'Senhor, ajuda-me a encontrar tempo para o trabalho e a oração.']
    }),
    saint('hildegard', 221, {
      de: ['Hildegard', 'Schöpfer, lass mich im kleinsten Blatt deine Lebenskraft erkennen.'],
      pl: ['z Hildegardą', 'Stwórco, daj mi dostrzec Twoją życiodajną moc w najmniejszym liściu.'],
      en: ['Hildegard', 'Creator, let me see your life-giving power in the smallest leaf.'],
      fr: ['Hildegarde', 'Créateur, fais-moi voir ta force de vie dans la plus petite feuille.'],
      es: ['Hildegarda', 'Creador, déjame ver tu fuerza vital en la hoja más pequeña.'],
      pt: ['Hildegarda', 'Criador, deixa-me ver a tua força de vida na menor das folhas.']
    }),
    saint('anthony', 224, {
      de: ['Antonius', 'Herr, hilf mir, den Menschen wiederzufinden, den ich aus den Augen verloren habe.'],
      pl: ['z Antonim', 'Panie, pomóż mi odnowić więź z kimś, kogo od dawna nie widuję.'],
      en: ['Anthony', 'Lord, help me reconnect with someone I have lost touch with.'],
      fr: ['Antoine', 'Seigneur, aide-moi à retrouver une personne perdue de vue.'],
      es: ['Antonio', 'Señor, ayúdame a reencontrarme con alguien de quien me alejé.'],
      pt: ['Antônio', 'Senhor, ajuda-me a reencontrar alguém de quem me afastei.']
    })
  ],
  [
    shrine('montserrat', 124, 'Montserrat', {
      de: ['Weitblick', 'Maria, lass mich über die Sorgen dieses Tages hinausblicken.'],
      pl: ['refleksję', 'Maryjo, pomóż mi spojrzeć dalej niż dzisiejsze troski.'],
      en: ['perspective', 'Mary, help me see beyond the worries of this day.'],
      fr: ['voir plus loin', 'Marie, aide-moi à voir au-delà des soucis de ce jour.'],
      es: ['mirar lejos', 'María, ayúdame a ver más allá de las preocupaciones de hoy.'],
      pt: ['olhar adiante', 'Maria, ajuda-me a ver além das preocupações de hoje.']
    }),
    shrine('kibeho', 145, 'Kibeho', {
      de: ['Versöhnung', 'Maria, gib mir den Mut, um Verzeihung zu bitten.'],
      pl: ['pojednanie', 'Maryjo, dodaj mi odwagi, by poprosić o przebaczenie.'],
      en: ['reconciliation', 'Mary, give me the courage to ask for forgiveness.'],
      fr: ['le pardon', 'Marie, donne-moi le courage de demander pardon.'],
      es: ['reconciliación', 'María, dame la valentía de pedir perdón.'],
      pt: ['reconciliação', 'Maria, dá-me coragem para pedir perdão.']
    }),
    shrine('velankanni', 118, 'Velankanni', {
      de: ['Fürsorge', 'Maria, stärke alle, die diese Nacht an einem Krankenbett wachen.'],
      pl: ['troskę', 'Maryjo, umocnij tych, którzy tej nocy czuwają przy chorych.'],
      en: ['care', 'Mary, give strength to those keeping watch at a bedside tonight.'],
      fr: ['prendre soin', 'Marie, soutiens ceux qui veillent cette nuit au chevet d’un malade.'],
      es: ['cuidar', 'María, fortalece a quienes esta noche velan junto a un enfermo.'],
      pt: ['cuidar', 'Maria, fortalece quem passa esta noite à cabeceira de um doente.']
    }),
    saint('dominic', 217, {
      de: ['Dominikus', 'Jesus, lass mich beim Rosenkranz dein Leben mit Marias Augen sehen.'],
      pl: ['z Dominikiem', 'Jezu, pozwól mi w różańcu patrzeć na Twoje życie oczami Maryi.'],
      en: ['Dominic', 'Jesus, as I pray the Rosary, let me see your life through Mary’s eyes.'],
      fr: ['Dominique', 'Jésus, au fil du rosaire, fais-moi voir ta vie avec les yeux de Marie.'],
      es: ['Domingo', 'Jesús, al rezar el rosario, déjame ver tu vida con los ojos de María.'],
      pt: ['Domingos', 'Jesus, ao rezar o terço, deixa-me ver a tua vida com os olhos de Maria.']
    }),
    saint('bakhita', 225, {
      de: ['Bakhita', 'Gott, öffne mir die Augen für Menschen, denen die Freiheit genommen wird.'],
      pl: ['z Bakhitą', 'Boże, otwórz mi oczy na ludzi, którym odbiera się wolność.'],
      en: ['Bakhita', 'God, open my eyes to people whose freedom is taken from them.'],
      fr: ['Bakhita', 'Seigneur, ouvre mes yeux sur ceux que l’on prive de liberté.'],
      es: ['Bakhita', 'Dios mío, abre mis ojos a quienes se ven privados de libertad.'],
      pt: ['Bakhita', 'Senhor, abre os meus olhos para quem perdeu a liberdade.']
    }),
    saint('charbel', 208, {
      de: ['Scharbel', 'Herr, hilf mir, den Lärm des Tages für ein paar Atemzüge loszulassen.'],
      pl: ['z Szarbelem', 'Panie, pozwól mi na kilka oddechów zapomnieć o zgiełku dnia.'],
      en: ['Charbel', 'Lord, let the noise of the day fall away for a few quiet breaths.'],
      fr: ['Charbel', 'Seigneur, apaise le bruit du jour le temps de quelques respirations.'],
      es: ['Chárbel', 'Señor, acalla el ruido del día mientras respiro en tu presencia.'],
      pt: ['Charbel', 'Senhor, silencia o ruído do dia enquanto respiro na tua presença.']
    })
  ],
  [
    shrine('einsiedeln', 120, 'Einsiedeln', {
      de: ['Einkehr', 'Maria, hilf mir zu hören, was im Alltag so leicht untergeht.'],
      pl: ['skupienie', 'Maryjo, pomóż mi usłyszeć to, co ginie w codziennym zgiełku.'],
      en: ['reflection', 'Mary, help me hear what the bustle of daily life drowns out.'],
      fr: ['se recueillir', 'Marie, aide-moi à entendre ce que couvre le bruit du quotidien.'],
      es: ['recogimiento', 'María, ayúdame a escuchar lo que el ruido de cada día oculta.'],
      pt: ['recolhimento', 'Maria, ajuda-me a ouvir o que o barulho do dia a dia abafa.']
    }),
    shrine('banneux', 150, 'Banneux', {
      de: ['Mitgefühl', 'Maria, zeig mir, wer heute meine Hilfe braucht und nicht darum bittet.'],
      pl: ['współczucie', 'Maryjo, pokaż mi, kto dziś potrzebuje pomocy, choć o nią nie prosi.'],
      en: ['compassion', 'Mary, show me who needs my help today but cannot ask.'],
      fr: ['la compassion', 'Marie, montre-moi qui a besoin de mon aide sans oser la demander.'],
      es: ['compasión', 'María, muéstrame quién necesita mi ayuda y no se atreve a pedirla.'],
      pt: ['compaixão', 'Maria, mostra-me quem precisa de ajuda e não ousa pedir.']
    }),
    shrine('harissa', 143, 'Harissa', {
      de: ['Frieden', 'Maria, breite deine Arme über die Familien im Libanon aus.'],
      pl: ['pokój', 'Maryjo, otocz ramionami rodziny w Libanie.'],
      en: ['peace', 'Mary, wrap your arms around the families of Lebanon.'],
      fr: ['la paix', 'Marie, serre dans tes bras les familles du Liban.'],
      es: ['paz', 'María, abraza a las familias del Líbano.'],
      pt: ['paz', 'Maria, abraça as famílias do Líbano.']
    }),
    saint('peter', 225, {
      de: ['Petrus', 'Jesus, reich mir die Hand, wenn mir der Mut ausgeht.'],
      pl: ['z Piotrem', 'Jezu, podaj mi rękę, gdy brakuje mi odwagi.'],
      en: ['Peter', 'Jesus, reach out your hand when my courage fails.'],
      fr: ['Pierre', 'Jésus, tends-moi la main quand le courage me manque.'],
      es: ['Pedro', 'Jesús, tiéndeme la mano cuando me falte valor.'],
      pt: ['Pedro', 'Jesus, estende-me a mão quando me faltar coragem.']
    }),
    saint('paul', 219, {
      de: ['Paulus', 'Herr, schenke mir ein Wort, das einem anderen Menschen Mut macht.'],
      pl: ['z Pawłem', 'Panie, daj mi słowo, którym dodam komuś otuchy.'],
      en: ['Paul', 'Lord, give me words that will lift someone’s spirits.'],
      fr: ['Paul', 'Seigneur, donne-moi un mot qui redonne courage à quelqu’un.'],
      es: ['Pablo', 'Señor, dame una palabra que pueda animar a alguien.'],
      pt: ['Paulo', 'Senhor, dá-me uma palavra que leve ânimo a alguém.']
    }),
    saint('magdalene', 215, {
      de: ['Maria Magdalena', 'Jesus, lass mich deine Stimme erkennen, wenn du mich beim Namen rufst.'],
      pl: ['z Marią Magdaleną', 'Jezu, daj mi rozpoznać Twój głos, gdy wołasz mnie po imieniu.'],
      en: ['Mary Magdalene', 'Jesus, let me know your voice when you call me by name.'],
      fr: ['Marie Madeleine', 'Jésus, fais-moi reconnaître ta voix quand tu m’appelles par mon nom.'],
      es: ['María Magdalena', 'Jesús, ayúdame a reconocer tu voz cuando me llamas por mi nombre.'],
      pt: ['Maria Madalena', 'Jesus, ajuda-me a reconhecer a tua voz quando me chamas pelo nome.']
    })
  ],
  [
    shrine('lasalette', 157, 'La Salette', {
      de: ['Trost', 'Maria, weine mit denen, die ihre Trauer vor anderen verbergen.'],
      pl: ['pocieszenie', 'Maryjo, płacz z tymi, którzy ukrywają swój smutek przed innymi.'],
      en: ['solace', 'Mary, weep with those who hide their grief from others.'],
      fr: ['la consolation', 'Marie, pleure avec ceux qui cachent leur peine aux autres.'],
      es: ['consuelo', 'María, llora con quienes esconden su dolor a los demás.'],
      pt: ['consolo', 'Maria, chora com quem esconde a sua dor dos outros.']
    }),
    shrine('vilnius', 119, 'Vilnius', {
      de: ['Erbarmen', 'Maria, lass mich heute milder über andere urteilen.'],
      pl: ['miłosierdzie', 'Maryjo, pomóż mi dziś patrzeć na innych z większą łagodnością.'],
      en: ['mercy', 'Mary, help me judge others less harshly today.'],
      fr: ['la miséricorde', 'Marie, aide-moi à porter un regard plus doux sur les autres.'],
      es: ['misericordia', 'María, ayúdame a mirar a los demás con más ternura.'],
      pt: ['misericórdia', 'Maria, ajuda-me a olhar para os outros com mais ternura.']
    }),
    shrine('lujan', 119, 'Luján', {
      de: ['Aufbruch', 'Maria, begleite alle, die heute fern von zu Hause neu anfangen.'],
      pl: ['nowy początek', 'Maryjo, bądź z tymi, którzy dziś zaczynają od nowa daleko od domu.'],
      en: ['a fresh start', 'Mary, walk with those starting over far from home today.'],
      fr: ['repartir', 'Marie, accompagne ceux qui recommencent leur vie loin de chez eux.'],
      es: ['empezar', 'María, acompaña a quienes hoy empiezan de nuevo lejos de casa.'],
      pt: ['recomeçar', 'Maria, acompanha quem hoje recomeça a vida longe de casa.']
    }),
    saint('rita', 214, {
      de: ['Rita', 'Gott, ich lege dir ans Herz, wofür ich selbst keinen Ausweg sehe.'],
      pl: ['z Ritą', 'Boże, powierzam Ci sprawę, w której nie widzę wyjścia.'],
      en: ['Rita', 'God, I place in your hands the situation where I see no way forward.'],
      fr: ['Rita', 'Seigneur, je te confie cette situation qui me paraît sans issue.'],
      es: ['Rita', 'Señor, pongo en tus manos esta situación en la que no veo salida.'],
      pt: ['Rita', 'Senhor, entrego-te esta situação em que não vejo saída.']
    }),
    saint('avila', 221, {
      de: ['Teresa von Ávila', 'Jesus, lass mich mit dir sprechen wie mit einem vertrauten Freund.'],
      pl: ['z Teresą z Ávili', 'Jezu, pozwól mi rozmawiać z Tobą jak z bliskim przyjacielem.'],
      en: ['Teresa of Ávila', 'Jesus, let me speak to you as I would to a dear friend.'],
      fr: ['Thérèse d’Avila', 'Jésus, apprends-moi à te parler comme à un ami proche.'],
      es: ['Teresa de Ávila', 'Jesús, enséñame a hablar contigo como con un amigo cercano.'],
      pt: ['Teresa de Ávila', 'Jesus, ensina-me a falar contigo como com um amigo querido.']
    }),
    saint('augustine', 221, {
      de: ['Augustinus', 'Gott, bei dir darf mein unruhiges Herz ausruhen.'],
      pl: ['z Augustynem', 'Boże, przy Tobie moje niespokojne serce może odpocząć.'],
      en: ['Augustine', 'God, let my restless heart find rest in you.'],
      fr: ['Augustin', 'Seigneur, que mon cœur inquiet trouve en toi son repos.'],
      es: ['Agustín', 'Señor, que mi corazón inquieto encuentre descanso en ti.'],
      pt: ['Agostinho', 'Senhor, que o meu coração inquieto encontre descanso em ti.']
    })
  ]
];
