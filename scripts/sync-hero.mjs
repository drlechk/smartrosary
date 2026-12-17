// Run from the landing page root with a local checkout of smartrosary-wallpaper.
import { readFileSync, copyFileSync, mkdirSync, accessSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { build } from 'esbuild';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const repo = process.argv.slice(2).find(arg=>!arg.startsWith('--')) || '../smartrosary-wallpaper';
let catalog = JSON.parse(readFileSync(join(repo,'manifest.json'),'utf8'))['466']
  .filter(entry=>(entry.id==='pmkdus' || ['mary','saints','jesus'].includes(entry.category)) && !entry.id.endsWith('-graphic'))
  // The parish keeps its own gallery filter and joins the Marian prayer rotation.
  .map(entry=>entry.id==='pmkdus' ? {...entry,category:'mary'} : entry);
const output = 'design/hero';
const originals = JSON.parse(readFileSync(join(repo,'Originals/index.json'),'utf8'));
{
  const result = await build({entryPoints:['src/hero-prayers.ts'],bundle:true,format:'iife',globalName:'prayers',write:false});
  const motifs = runInNewContext(result.outputFiles[0].text+'\nprayers.motifs');
  // This script maintains only the frozen offline collection. New online
  // subjects do not require a local illustration or a landing page change.
  const snapshot = new Set([...motifs].map(m=>m.id));
  catalog = catalog.filter(row=>snapshot.has(row.id));
}
const check = process.argv.includes('--check');
if (!check) mkdirSync(output,{recursive:true});
for (const {id,url,category} of catalog) {
  assert.match(id,/^[a-z0-9]+$/);
  const input = join(repo,'img-466-png',id+'.png');
  const file = join(output,id+'.webp');
  assert.equal(url.split('?')[0],relative(repo,input).split(sep).join('/'));
  accessSync(input);
  // Device crops reserve space for scrolling text. The circular header can
  // show the full scene from its dedicated round original instead.
  const round = originals[id]?.find(path => path.startsWith('Mary/Round/') || path === 'PMK/round.png');
  if (category === 'mary' && round) {
    const source = join(repo,'Originals',round);
    const png = readFileSync(source);
    assert.equal(png.readUInt32BE(16), png.readUInt32BE(20), round);
    if (check) accessSync(file);
    else execFileSync('cwebp',['-quiet','-q','92','-m','5','-resize','800','800',source,'-o',file]);
  } else if (id === 'jezus') {
    // The dedicated arch painting avoids the extended edges of the device crop.
    const source = join(repo,'hero','jezus.webp');
    if (check) assert.ok(readFileSync(file).equals(readFileSync(source)), 'Outdated snapshot: ' + file);
    else copyFileSync(source,file);
  } else if (check) accessSync(file);
  else execFileSync('cwebp',['-quiet','-q','92','-m','5',input,'-o',file]);
}
console.log(catalog.length+' banner images');
