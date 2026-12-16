import { mkdir, readFile, writeFile, cp, mkdtemp, rename, rm } from 'node:fs/promises';
import { join } from 'node:path';

const pages = [...(await readFile('sitemap.xml','utf8')).matchAll(/<loc>https:\/\/drlechk\.github\.io\/smartrosary\/([a-z-]+\.html)?<\/loc>/g)]
  .map(match => match[1] || 'index.html');
const temp = await mkdtemp('.web-build-');
const out = join(temp,'site');
try {
  await mkdir(out);

  const files = ["sitemap.xml", "google9a3c2cd464231675.html", "package.json", "package-lock.json", "LICENSE", "README-LICENSES.md", "design", "wa", ...pages, "favicon.svg", "app-changelog.js"];
  for (const name of files) {
    await cp(name, join(out,name), { recursive:true, filter: path => !path.split('/').some(s => s.startsWith('.')) });
  }
  // Historical APKs remain in Git. Publish the exact pair referenced by the app page.
  const metadata = await readFile('app-changelog.js','utf8');
  for (const key of ['latest','versioned']) {
    const file = JSON.parse(metadata.split('window.SmartRosaryAppApk = ')[1].split(';')[0])[key];
    if (!/^downloads\/smartrosary-companion-[\w.-]+\.apk$/.test(file)) throw new Error('Invalid download path');
    await cp(file,join(out,file));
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
