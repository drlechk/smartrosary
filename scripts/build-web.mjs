import { mkdir, readdir, readFile, writeFile, cp, mkdtemp, rename, rm } from 'node:fs/promises';
import { join } from 'node:path';

const pages = [...(await readFile('pages/sitemap.xml','utf8')).matchAll(/<loc>https:\/\/drlechk\.github\.io\/smartrosary\/([a-z-]+\.html)?<\/loc>/g)]
  .map(match => match[1] || 'index.html');
const temp = await mkdtemp('.web-build-');
const out = join(temp,'site');
try {
  await mkdir(out);

  // Keep the published paths flat and only ship explicitly selected pages.
  const pageFiles = ['sitemap.xml', 'google9a3c2cd464231675.html', 'wa', 'film', 'favicon.svg', 'app-changelog.js', ...pages];
  const sharedFiles = ['package.json', 'package-lock.json', 'LICENSE', 'README-LICENSES.md', 'design'];
  for (const [source, files] of [['pages', pageFiles], ['', sharedFiles]]) {
    for (const name of files) {
      await cp(join(source, name), join(out, name), {
        recursive: true,
        filter: path => !path.split('/').some(s => s.startsWith('.')),
      });
    }
  }
  // Preserve the same set of APKs as branch hosting, including cached links.
  const exclusions = new Set((await readFile('_config.yml','utf8')).split(/\r?\n/));
  for (const name of await readdir('downloads')) {
    if (!/^smartrosary-companion-(?:latest|v[0-9.]+)\.apk$/.test(name)) continue;
    const file = 'downloads/'+name;
    if (!exclusions.has('  - '+file)) await cp(file,join(out,file));
  }
  for (const name of pages) {
    const file = join(out,name);
    const html = (await readFile(file,'utf8'))
      .trimEnd();
    if (!html.includes('design/site.js')) throw new Error('Missing entry in '+file);
    await writeFile(file,html);
  }
  await writeFile(join(out,'.nojekyll'), '');
  // Publish only after every asset has been generated successfully.
  await rm('dist',{recursive:true,force:true});
  await rename(out,'dist');
} finally {
  await rm(temp,{recursive:true,force:true});
}
