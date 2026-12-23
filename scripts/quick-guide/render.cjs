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
const halo='<svg viewBox="0 0 240 240"><circle cx="120" cy="120" r="115" fill="none" stroke="#b48b45" stroke-width=".85"/>'+Array.from({length:48},(_,i)=>'<circle transform="rotate('+i*7.5+' 120 120)" cx="120" cy="5" r="'+(i%12===0?4.6:i%3===0?2.45:1.55)+'" fill="'+(i%12===0?'#0068ba':'#b48b45')+'"/>').join('')+'</svg>';
(async()=>{
const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
try {
while(lines.length){
const lang=lines.shift();
const entries=fs.readFileSync(path.join(project,'smartrosary-language/fixtures',lang+'.js'),'utf8');
const words=Object.fromEntries(JSON.parse(entries.slice(entries.indexOf('{'),entries.lastIndexOf('}')+1)).state.entries.map(e=>[e.key,e.value.split('\n')]));
const m=words.l102,s=words.l103;
const [title,swipe,steps,tip,menu,config,model,chart,qr]=lines.splice(0,9).map(l=>l.replaceAll('{start}',words.l099[0]).replaceAll('{pray}',words.l105[14]).split('|'));
const shot=(name,dir='portrait')=>'<img alt="" class="shot" src="'+pathToFileURL(path.resolve(models,lang,dir,name+'.webp')).href+'">';
const header='<header><div class="brand"><img alt="" src="'+brand+'">Smart Rosary</div><div class="page">2.10<b>'+flags[lang].toUpperCase()+'</b></div></header>';
const footer=n=>'<footer><a href="https://drlechk.github.io/smartrosary/">drlechk.github.io/smartrosary</a><span>0'+n+' / 02</span></footer>';
const heading=t=>'<h2 class="h">'+t+'</h2>';
const route=(a,b)=>'<div class="route">'+a+'<i></i>'+b+'</div>';
const url='https://drlechk.github.io/smartrosary-howto/howto/guide-'+lang+'.html';
const code=exec('qrencode',['-o','-','-s','9','-m','4',url]).toString('base64');
const html='<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><title>Smart Rosary · '+title[0]+'</title><style>'+css+'</style><body>'+
'<article><div class="hero">'+header+'<div class="lead"><h1>'+title[0]+'</h1><p>'+title[1]+'</p></div><div class="dial">'+halo+'<img alt="" src="'+design+'/rosary.webp"></div></div>'+
heading(swipe[0])+'<div class="pad">'+[m[0],...swipe.slice(5)].map((t,i)=>'<div class="gesture">'+glyph([0,90,-90,180][i])+'<span>'+swipe[i+1]+'</span><b>'+t+'</b></div>').join('')+'</div>'+
heading(steps[0])+'<section class="steps">'+['mysteries','parts1','praying4'].map((key,i)=>'<div class="step"><div class="figure"><b>'+(i+1)+'</b>'+shot(key)+'</div><h3>'+steps[1+i*2]+'</h3><p>'+steps[2+i*2]+'</p></div>').join('')+'</section>'+
'<aside class="tip"><h3>'+tip[0]+'</h3><p>'+tip[1]+'</p></aside>'+footer(1)+'</article>'+
'<article class="p2">'+header+'<h1>'+menu[0]+'</h1><p>'+menu[1]+'</p>'+
'<section class="menu">'+shot('menu')+'<div>'+route(m[0],m[2])+[0,2,3].map((n,i)=>'<div class="item" style="--c:'+['#be8725','#2a937a','#1784d3'][i]+'"><h3>'+s[n]+'</h3><p>'+config[i]+'</p></div>').join('')+'</div></section>'+
'<section class="model"><h3>'+model[0]+'</h3><p>'+model[1]+'</p></section>'+
'<section class="chart"><div>'+route(m[1],words.l104[0])+'<p>'+chart[0]+'</p><div class="periods">'+[45,46,47,48].map(n=>'<b>'+words['l0'+n][0]+'</b>').join('')+'</div></div>'+shot('statsHistory','landscape')+'</section>'+
'<a class="strip" href="'+url+'"><img alt="QR" src="data:image/png;base64,'+code+'"><div><h3>'+qr[0]+'</h3><p>'+qr[1]+'</p><small>drlechk.github.io/smartrosary-howto</small></div></a>'+footer(2)+'</article></body></html>';
const name='smart-rosary-'+lang;
const file=path.join(temp,name+'.html');
fs.writeFileSync(file,html);
const page=await browser.newPage();
await page.goto(pathToFileURL(file).href);
const check=await page.evaluate(async()=>{
 await document.fonts.ready;
 await Promise.all([...document.images].map(img=>img.decode()));
 const box=q=>document.querySelector(q).getBoundingClientRect();
 const gaps=[['.lead','.pad'],['.steps','.tip'],['.chart','.strip']].map(([a,b])=>Math.round(box(b).top-box(a).bottom));
 const overflow=[...document.querySelectorAll('p,h1,h2,h3,b,span')].filter(el=>el.scrollWidth>el.clientWidth+2&&el.clientWidth>0).map(e=>e.textContent);
 return {gaps,overflow};
});
const pdf=path.join(out,name+'.pdf');
await page.pdf({path:pdf,preferCSSPageSize:true,printBackground:true,tagged:true});
await page.close();
const text=exec('pdftotext',['-layout',pdf,'-']).toString();
if(!text.includes(title[0])||text.split('\f').length!==3||text.includes('�')||!text.includes('02 / 02'))throw Error(lang+' text');
exec('pdftoppm',['-scale-to','1080','-png',pdf,path.join(temp,lang)]);
exec('pdftoppm',['-f','1','-l','1','-singlefile','-scale-to','610','-png',pdf,path.join(out,name)]);
console.log(lang,JSON.stringify(check));
}
console.log(temp);
} finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
