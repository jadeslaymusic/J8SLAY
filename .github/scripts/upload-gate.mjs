// Decides whether this run may upload to Cloudflare Pages.
// Publishing replaces the whole site, so main has to hold every part of it first.
import { appendFileSync, existsSync, readdirSync, readFileSync } from 'node:fs';

const files = dir => existsSync(dir)
  ? readdirSync(dir, { recursive: true, withFileTypes: true }).filter(entry => entry.isFile()).map(entry => `${entry.parentPath}/${entry.name}`)
  : [];
const read = file => existsSync(file) ? readFileSync(file, 'utf8') : '';

const missing = [];
const scripts = files('dist/assets').filter(file => file.endsWith('.js')).map(read).join('\n');
const hasPage = name => existsSync(`dist/${name}/index.html`) || existsSync(`dist/${name}.html`);

if (!scripts.includes('/songs')) missing.push('songs page');
if (!hasPage('playlists') && !scripts.includes('/playlists')) missing.push('playlists page');
for (const bot of ['bam', 'ixi', 'ez']) if (!hasPage(bot)) missing.push(`/${bot} page`);
if (!hasPage('bookwithme') || /data-netlify/.test(read('dist/bookwithme/index.html'))) missing.push('booking form that works on Cloudflare');
if (!files('functions').length) missing.push('booking function (functions folder)');

const publishing = process.env.GITHUB_EVENT_NAME === 'push';
const reasons = [];
if (process.env.HAS_KEYS !== 'true') reasons.push('The Cloudflare keys are not available to this run.');
if (publishing && missing.length) reasons.push(`main is missing: ${missing.join(', ')}. Publishing now would remove them from the site.`);

const upload = reasons.length === 0;
const summary = upload
  ? `The site builds. Uploading ${publishing ? 'to the main site' : 'a preview'}.`
  : `The site builds, but nothing was uploaded. ${reasons.join(' ')}`;

console.log(upload ? summary : `::warning::${summary}`);
if (!publishing && missing.length) console.log(`Not in this branch yet: ${missing.join(', ')}`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `upload=${upload}\n`);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${summary}\n`);
