import { readFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';

const [manifest = '../smartrosary-web-installer/manifest.json',
  manual = '../smartrosary-howto/howto/screens'] = process.argv.slice(2);
const { version } = JSON.parse(await readFile(manifest, 'utf8'));
if (!/^v[1-9]\d*\.\d{2}$/.test(version)) throw Error('Invalid installer version');
const bundle = await build({entryPoints:['src/rosary-tour.ts'],bundle:true,write:false,format:'esm'});
const { rosaryScreens, rosaryCopy } = await import('data:text/javascript;base64,' +
  Buffer.from(bundle.outputFiles[0].contents).toString('base64'));

// Check the entire set before changing any part of the offline snapshot.
const files = new Map();
for (const lang of Object.keys(rosaryCopy)) {
  for (const view of rosaryScreens) {
    const source = manual+'/'+lang+'/portrait/'+view+'.webp';
    const image = await readFile(source);
    if (image.toString('ascii', 0, 4) !== 'RIFF' || image.toString('ascii', 8, 12) !== 'WEBP'
        || image.readUInt32LE(4) + 8 !== image.length) throw Error('Invalid image: '+source);
    files.set('design/rosary/'+lang+'-'+view+'.webp', image);
  }
}
const template = await readFile('pages/index.html','utf8');
const selector = /(<span id="rosary-version">)[^<]*(<\/span>)/;
if (!selector.test(template)) throw Error('Missing firmware label');
for (const [file, image] of files) await writeFile(file, image);
await writeFile('pages/index.html', template.replace(selector,(_,before,after)=>before+version.slice(1)+after));
console.log('Smart Rosary',version,files.size,'screens');
