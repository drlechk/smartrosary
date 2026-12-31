// Run from the landing repository. Requires Playwright Chromium, qrencode and Poppler.
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {execFileSync:exec}=require('node:child_process');
const {chromium}=require('playwright');
const root=process.cwd(),project=path.resolve(root,'..');
const temp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'smart-guide-'));
const out=path.resolve(process.env.GUIDE_OUT||'design/guides');
fs.mkdirSync(out,{recursive:true});
const design=pathToFileURL(path.resolve('design')).href;
// The SVG grain filter rasterizes the full page at printer resolution.
for (const name of ['sky','night']){
 const svg=fs.readFileSync('design/'+name+'.svg','utf8').replace(/<path filter="url\(#grain\)"[^>]*\/>/g,'');
 fs.writeFileSync(path.join(temp,name+'.svg'),svg);
}
const css=fs.readFileSync(path.join(__dirname,'guide.css'),'utf8').replaceAll('DESIGN/sky',pathToFileURL(temp+'/sky').href).replaceAll('DESIGN/night',pathToFileURL(temp+'/night').href).replaceAll('DESIGN',design);
const lines=fs.readFileSync(path.join(__dirname,'texts.txt'),'utf8').trim().split(/\r?\n/);
const brand=pathToFileURL(path.resolve('pages/favicon.svg')).href;
const models=path.resolve(project,'smartrosary-howto/howto/screens');
const flags={de:'Deutsch',en:'English',pl:'Polski',fr:'Français',es:'Español',pt:'Português',it:'Italiano',la:'Latina'};
const glyph=angle=>'<svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="17" fill="#e1efff"/><path transform="rotate('+angle+' 17 17)" d="M17 25V9m-7 7 7-7 7 7" fill="none" stroke="#0068ba" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// Reuse the home emblem verbatim, including the four mystery symbols and five beads per arc.
const home = fs.readFileSync('pages/index.html','utf8');
const halo = home.match(/<svg class="halo ring3".*?<\/svg>/s)?.[0];
if (!halo) throw Error('Missing Smart Rosary emblem');
(async()=>{
const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
try {
while(lines.length){
const lang=lines.shift();
const entries=fs.readFileSync(path.join(project,'smartrosary-language/fixtures',lang+'.js'),'utf8');
const words=Object.fromEntries(JSON.parse(entries.slice(entries.indexOf('{'),entries.lastIndexOf('}')+1)).state.entries.map(e=>[e.key,e.value.split('\n')]));
const m=words.l102,s=words.l103;
const [title,swipe,steps,tip,menu,config,back,chart,qr,settings,storage,pray]=lines.splice(0,12).map(l=>l.replaceAll('{start}',words.l099[0]).replaceAll('{pray}',words.l105[14]).replaceAll('{sound}',s[1]).replaceAll('{settings}',m[2]).replaceAll('{formats}',s[5])
 .replaceAll('{voice}',words.l105[4]).replaceAll('{play}',words.l105[5]).split('|'));
const shot=name=>'<img alt="" class="shot" src="'+pathToFileURL(path.resolve(models,lang,'portrait',name+'.webp')).href+'">';
const header='<header><div class="brand"><img alt="" src="'+brand+'">Smart Rosary</div><div class="page">AMOLED 1.8″ V2<b>'+flags[lang].toUpperCase()+'</b></div></header>';
const footer=n=>'<footer><a href="https://drlechk.github.io/smartrosary/">drlechk.github.io/smartrosary</a><span>0'+n+' / 04</span></footer>';
const heading=t=>'<h2 class="h">'+t+'</h2>';
const route=(a,b)=>'<span class="route">'+a+'<i></i>'+b+'</span>';
const url='https://drlechk.github.io/smartrosary-howto/howto/guide-'+lang+'.html?device=esp32-s3-touch-amoled-1-8-portrait';
const code=exec('qrencode',['-o','-','-s','9','-m','4',url]).toString('base64');
const tile=(name,caption)=>'<figure><div>'+shot(name)+'</div><figcaption>'+caption+'</figcaption></figure>';
const pair=(label,body,first,second)=>'<section class="pair"><div class="examples">'+first+second+'</div><div><h3>'+label+'</h3><p>'+body+'</p></div></section>';
const html='<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><title>Smart Rosary · '+title[0]+'</title><style>'+css+'</style><body>'+
'<article><div class="hero">'+header+'<div class="lead"><h1>'+title[0]+'</h1><p>'+title[1]+'</p></div><div class="dial">'+halo+'<img alt="" src="'+brand+'"></div></div>'+
heading(swipe[0])+'<div class="pad">'+[m[0],...swipe.slice(5)].map((t,i)=>'<div class="gesture">'+glyph([0,90,-90,180][i])+'<span>'+swipe[i+1]+'</span><b>'+t+'</b></div>').join('')+'</div>'+
heading(steps[0])+'<section class="steps">'+['mysteries','parts1','praying4'].map((key,i)=>'<div class="step"><div class="figure"><b>'+(i+1)+'</b>'+shot(key)+'</div><h3>'+steps[1+i*2]+'</h3><p>'+steps[2+i*2]+'</p></div>').join('')+'</section>'+
'<aside class="tip"><h3>'+tip[0]+'</h3><p>'+tip[1]+'</p></aside>'+footer(1)+'</article>'+
'<article class="p2">'+header+'<h1>'+menu[0]+'</h1><p>'+menu[1]+'</p>'+
'<section class="menu">'+shot('menu')+'<div>'+route(m[0],m[2])+[0,2,3].map((n,i)=>'<div class="item" style="--c:'+['#be8725','#2a937a','#1784d3'][i]+'"><h3>'+s[n]+'</h3><p>'+config[i]+'</p></div>').join('')+'</div></section>'+
'<section class="model"><h3>'+back[0]+'</h3><p>'+back[1]+'</p></section>'+
'<section class="chart"><div>'+route(m[1],words.l104[0])+'<p>'+chart[0]+'</p><div class="periods">'+[45,46,47,48].map(n=>'<b>'+words['l0'+n][0]+'</b>').join('')+'</div></div>'+'<div class="examples">'+shot('menuStats')+shot('statsHistory')+'</div>'+'</section>'+
'<a class="strip" href="'+url+'"><img alt="QR" src="data:image/png;base64,'+code+'"><div><h3>'+qr[0]+'</h3><p>'+qr[1]+'</p><small>drlechk.github.io/smartrosary-howto</small></div></a>'+footer(2)+'</article>'+
'<article class="p2 settings">'+header+'<h1>'+m[2]+'</h1><p>'+settings[0]+'</p>'+
pair(route(m[0],m[2]),settings[1],shot('menuSettings'),shot('menuSettingsMid'))+
'<section class="tiles">'+tile('menuDisplay',s[0])+tile('menuSound',s[1])+tile('menuPower',s[2])+tile('clockFormat',s[5])+'</section>'+
heading(settings[2])+pair(m[3]+' · '+m[4],storage[0],shot('wifiOff'),shot('sd'))+footer(3)+'</article>'+
'<article class="p2 prayers">'+header+'<h1>'+pray[0]+'</h1>'+
pair(swipe[6],pray[1],shot('intentionsList'),shot('intentions'))+
pair(pray[4],pray[2],shot('more'),shot('mercy'))+
pair(s[1],pray[3],shot('audioOn'),shot('auto'))+footer(4)+'</article></body></html>';
const name='smart-rosary-'+lang;
const file=path.join(temp,name+'.html');
fs.writeFileSync(file,html);
const page=await browser.newPage();
await page.goto(pathToFileURL(file).href);
const check=await page.evaluate(async()=>{
 await document.fonts.ready;
 await Promise.all([...document.images].map(img=>img.decode()));
 const box=q=>document.querySelector(q).getBoundingClientRect();
 const gaps=[['.lead','.hero + .h'],['.settings .pair:last-of-type','.settings footer'],['.prayers .pair:last-of-type','.prayers footer'],['.steps','.tip'],['.chart','.strip']].map(([a,b])=>Math.round(box(b).top-box(a).bottom));
 const overflow=[...document.querySelectorAll('p,h1,h2,h3,b,span')].filter(el=>el.scrollWidth>el.clientWidth+2&&el.clientWidth>0).map(e=>e.textContent);
 const screens=[...document.querySelectorAll('.shot')];
 if (screens.length!==20 || screens.some(img=>img.naturalWidth!==368 || img.naturalHeight!==448 || !img.src.includes('/portrait/'))) throw Error('Expected 20 portrait screens');
 const arcs=[...document.querySelectorAll('.dial svg > g[transform^="rotate"]')];
 if (arcs.length!==4 || arcs.some(arc=>arc.querySelectorAll('circle[r="2.85"]').length!==5)
     || document.querySelectorAll('.dial svg > g[transform^="translate"]').length!==4) throw Error('Incomplete emblem');
 if (overflow.length || Math.min(...gaps)<5) throw Error(JSON.stringify({gaps,overflow}));
 return {gaps,overflow};
});
const pdf=path.join(out,name+'.pdf');
await page.pdf({path:pdf,preferCSSPageSize:true,printBackground:true,tagged:true});
await page.close();
const text=exec('pdftotext',['-layout',pdf,'-']).toString();
if(!text.replace(/\s+/g,' ').includes(title[0])||text.split('\f').length!==5||text.includes('�')||!text.includes('04 / 04'))throw Error(lang+' text');
exec('pdftoppm',['-scale-to','1080','-png',pdf,path.join(temp,lang)]);
exec('pdftoppm',['-f','1','-l','1','-singlefile','-scale-to','610','-png',pdf,path.join(out,name)]);
console.log(lang,JSON.stringify(check));
}
console.log(temp);
} finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
