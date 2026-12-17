import { headings, mysterySets, motifs, type Language, type Motif } from './hero-prayers';
import { repository, type Entry } from './gallery';

const local = new Map(motifs.map(m => [m.id, m]));
const languages = Object.keys(headings) as Language[];
const remembrance = {
  de:'In Erinnerung an', pl:'Wspominamy', en:'In memory of', fr:'En mémoire de', es:'En memoria de', pt:'Em memória de'
};
const generic = {
  de:['Im Gebet','Jesus, lass mich heute in deiner Liebe bleiben.','Maria, begleite mich heute auf meinem Weg.','Gott, stärke meinen Glauben durch das Beispiel derer, die dir gefolgt sind.'],
  pl:['Modlitwa','Jezu, pozwól mi dziś trwać w Twojej miłości.','Maryjo, towarzysz mi dzisiaj w drodze.','Boże, umocnij moją wiarę przykładem tych, którzy poszli za Tobą.'],
  en:['In prayer','Jesus, help me remain in your love today.','Mary, walk beside me today.','God, strengthen my faith through the example of those who followed you.'],
  fr:['En prière','Jésus, aide-moi à demeurer dans ton amour aujourd’hui.','Marie, accompagne-moi sur mon chemin aujourd’hui.','Seigneur, affermis ma foi par l’exemple de ceux qui t’ont suivi.'],
  es:['En oración','Jesús, ayúdame a permanecer hoy en tu amor.','María, acompáñame hoy en mi camino.','Señor, fortalece mi fe con el ejemplo de quienes te siguieron.'],
  pt:['Em oração','Jesus, ajuda-me a permanecer hoje no teu amor.','Maria, acompanha-me hoje no meu caminho.','Senhor, fortalece a minha fé pelo exemplo de quem te seguiu.']
} as const;

// Only the repository can opt in a dedicated header crop. All ordinary
// device image URLs have already been checked when joining gallery sizes.
export function catalogMotifs(entries:Entry[]):Motif[] {
  const subjects = new Map<string,Entry>();
  for (const entry of entries) {
    const id = entry.id.replace(/-graphic$/, '');
    if (entry.id===id || !subjects.has(id)) subjects.set(id,entry);
  }
  const result:Motif[]=[];
  for(const [id,entry] of subjects){
    const category=id==='pmkdus'?'mary':
      entry.category==='mysteries' && entry.hero ? 'mysteries':
      entry.category==='mary'||entry.category==='jesus'?entry.category:
      ['saints','martyrs','apostles'].includes(entry.category??'')?'saints':undefined;
    if(!category || entry.hero===false) continue;
    const fallback=local.get(id);
    const meta=entry.hero;
    const source=entry.sources['466']??entry.sources['240']??entry.sources['368x448']??entry.sources['448x368'];
    if(!source)continue;
    const image=typeof meta?.image==='string' && /^hero\/[\w-]+\.webp(?:\?v=[a-f0-9]+)?$/.test(meta.image)
      ?repository+meta.image:source;
    const text={} as Motif['text'];
    const opening:Partial<Record<Language,string>>={};
    const gender=meta?.gender==='f'||meta?.gender==='m'?meta.gender:undefined;
    for(const lang of languages){
      const reflection=category==='mysteries' ? meta?.reflections?.[lang] : undefined;
      if (Array.isArray(reflection) && reflection.length===3 &&
          reflection.every(value=>typeof value==='string' && value.trim())) {
        opening[lang]=reflection[0];
        text[lang]=[reflection[1],reflection[2]];
        continue;
      }
      const parts=meta?.text?.[lang];
      if(Array.isArray(parts) && typeof parts[0]==='string' && parts[0].trim() &&
          typeof parts[1]==='string' && parts[1].trim()){
        text[lang]=parts[2]===','?[parts[0],parts[1],',']:[parts[0],parts[1]];
        if(meta?.memorial===true)opening[lang]=remembrance[lang];
        else if(category==='saints' && !gender)opening[lang]=generic[lang][0];
      } else if(category==='mysteries') {
        text[lang]=[entry.names?.[lang] || entry.name || entry.label, generic[lang][0]];
      } else if(!meta && fallback) {
        text[lang]=fallback.text[lang];
      } else {
        const name=[entry.names?.[lang],lang==='pl'?entry.label:entry.name,entry.label,id]
          .find(x=>typeof x==='string' && x.trim())!;
        opening[lang]=generic[lang][0];
        text[lang]=[name,generic[lang][category==='jesus'?1:category==='mary'?2:3]];
      }
    }
    const place=typeof meta?.place==='string'?meta.place:fallback?.place;
    const country=typeof meta?.country==='string' && /^[A-Z]{2}$/.test(meta.country)?meta.country:fallback?.country;
    const mysterySet=category==='mysteries' ? mysterySets.find(set=>set===meta?.mysterySet) : undefined;
    result.push({id,category,image,source,opening,text,place,country,mysterySet,names:entry.names,
      gender:meta?gender:fallback?.gender,blessed:meta?meta.blessed===true:fallback?.blessed});
  }
  return result;
}
