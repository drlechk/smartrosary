// Illustrative skill examples only. No account data or network requests.
// Run with the same Playwright installation as scripts/quick-guide/render.cjs.
const fs=require('node:fs');
const {chromium}=require('playwright');
const mark='data:image/svg+xml;base64,'+fs.readFileSync('pages/favicon.svg').toString('base64');
const labels={
  ...(process.env.INSTALLER_PREVIEWS ? {it:['Installati','Attivo','Pianifica intenzioni e consulta le statistiche di preghiera','']} : {}),
  de:['Installiert','Aktiv','Anliegen planen und Gebetsstatistiken ansehen','Wie viel Akku hat mein Rosenkranz noch?'],
  en:['Installed','On','Plan intentions and check prayer counts','How much battery does my Rosary have left?'],
  pl:['Zainstalowane','Włączony','Planuj intencje i sprawdzaj statystyki modlitwy','Ile baterii zostało w moim różańcu?'],
  fr:['Installés','Activé','Planifier des intentions et consulter les statistiques','Quel est le niveau de batterie de mon chapelet ?'],
  es:['Instalados','Activo','Planifica intenciones y consulta tus estadísticas','¿Cuánta batería le queda a mi rosario?'],
  pt:['Instalados','Ativo','Planeia intenções e consulta as estatísticas','Quanta bateria resta no meu terço?']
};
const css=`
  *{box-sizing:border-box}
  .claude{background:light-dark(#faf8f3,#282622)}
  .claude header{font:600 23px Georgia,serif}
  .claude header:before{content:"✳";border:none;color:#cd704c;height:auto;width:auto;font:32px Georgia}
  .claude aside:before{background:radial-gradient(circle at 28px 50%,white 8px,transparent 9px),#b45737}
  .gemini header:before{content:"✦";border:none;color:#4886ef;height:auto;width:auto;font:32px Georgia}
  .gemini article{background:light-dark(#f0f4fc,#303340);border:none}
  .gemini b{color:light-dark(#17439c,#b3ccff);background:light-dark(#d5e4ff,#19386a)}
  body{margin:0;font:16px/1.35 Arial,sans-serif;color:light-dark(#191919,#f5f5f5);background:light-dark(#fff,#212121);
    --muted:light-dark(#626262,#bababa);--border:light-dark(#dedede,#484848);--fill:light-dark(#f3f3f3,#303030);padding:19px 24px}
  header,.row,footer,small,b,aside{display:flex;align-items:center;gap:10px}
  header{font-size:19px;font-weight:600;height:30px}
  header:before{content:"";width:17px;height:7px;border-top:2px solid;border-bottom:2px solid;margin-right:5px}
  header span{font-size:19px;color:var(--muted);font-weight:400}
  header i{margin-left:auto;font-style:normal;letter-spacing:2px;font-size:15px}
  small{height:42px;border-bottom:1px solid var(--border);font-weight:600;color:var(--muted)}
  .row{margin-top:20px;gap:14px}
  strong{font-size:18px}
  p{margin:4px 0 0;font-size:14px;color:var(--muted);text-wrap:balance}
  aside{margin-left:auto;flex-direction:column;gap:4px;color:var(--muted);font-size:12px}
  aside:before{content:"";display:block;width:40px;height:23px;border-radius:20px;background:radial-gradient(circle at 28px 50%,white 8px,transparent 9px),#0877d7}
  article{margin-top:12px;border:1px solid var(--border);border-radius:24px;padding:12px 15px;box-shadow:0 2px 6px #0001}
  b{width:fit-content;border-radius:18px;font-size:14px;padding:4px 11px 4px 5px;background:var(--fill);gap:6px}
  b span{margin-left:4px;color:var(--muted)}
  main{margin:10px 0;font-size:16px}
  footer{justify-content:space-between;font-size:22px;height:28px}
  footer span{color:light-dark(white,#181818);background:light-dark(#181818,white);border-radius:50%;width:30px;text-align:center;line-height:30px}
`;
(async()=>{
  fs.mkdirSync('design/skill',{recursive:true});
  const browser=await chromium.launch();
  try{
    const page=await browser.newPage({viewport:{width:480,height:216},deviceScaleFactor:2});
    for(const [lang,[installed,on,summary,question]] of Object.entries(labels)){
      const panels={
        list:`<header>ChatGPT <span>›</span> Skills <i>•••</i></header><small>✓ &nbsp;${installed}</small>
          <div class="row"><img width="52" src="${mark}"><div><strong>Smart Rosary</strong><p>${summary}</p></div><aside>${on}</aside></div>`,
        chat:`<header>ChatGPT <i>•••</i></header>
          <article><b><img width="22" src="${mark}">Smart Rosary <span>×</span></b><main>${question}</main><footer>＋ <span>↑</span></footer></article>`
      };
      panels.claude=panels.list.replace('ChatGPT','Claude');
      panels.gemini=panels.chat.replace('ChatGPT','Gemini');
      for(const [kind,body] of Object.entries(panels)) for(const mode of ['light','dark']){
        if(process.env.INSTALLER_PREVIEWS && kind!=='list')continue;
        await page.setContent(`<!doctype html><html lang="${lang}" style="color-scheme:${mode}"><meta charset="utf-8"><style>${css}</style><body class="${kind}">${body}</body></html>`);
        if(await page.evaluate(()=>document.body.lastElementChild.getBoundingClientRect().bottom>innerHeight-5 || document.body.scrollWidth>innerWidth)) throw Error(lang+' '+kind);
        await page.screenshot({path:`${process.env.INSTALLER_PREVIEWS||'design/skill'}/${lang}-${kind}-${mode}.png`});
      }
    }
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
