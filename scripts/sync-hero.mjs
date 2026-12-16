// Run from the landing page root with a local checkout of smartrosary-wallpaper.
import { readFileSync, mkdirSync, accessSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { build } from 'esbuild';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const repo = process.argv.slice(2).find(arg=>!arg.startsWith('--')) || '../smartrosary-wallpaper';
const catalog = JSON.parse(readFileSync(join(repo,'manifest.json'),'utf8'))['466']
  .filter(entry=>['mary','saints','jesus'].includes(entry.category));
const output = 'design/hero';
{
  const result = await build({entryPoints:['src/hero-prayers.ts'],bundle:true,format:'iife',globalName:'prayers',write:false});
  const motifs = runInNewContext(result.outputFiles[0].text+'\nprayers.motifs');
  const expected = [...motifs].flatMap(({id,category})=>[category+':'+id,category+':'+id+'-graphic']);
  assert.deepEqual(expected.sort(),catalog.map(row=>row.category+':'+row.id).sort(),
    'Update the localized prayers before importing a changed catalog.');
}
const check = process.argv.includes('--check');
if (!check) mkdirSync(output,{recursive:true});
for (const {id,url} of catalog) {
  assert.match(id,/^[a-z0-9]+(?:-graphic)?$/);
  const input = join(repo,'img-466-png',id.endsWith('-graphic') ? 'graphic' : '',id.replace(/-graphic$/,'')+'.png');
  const file = join(output,id+'.webp');
  assert.equal(url.split('?')[0],relative(repo,input).split(sep).join('/'));
  accessSync(input);
  if (check) accessSync(file);
  else execFileSync('cwebp',['-quiet','-q','92','-m','5',input,'-o',file]);
}
console.log(catalog.length+' banner images');
