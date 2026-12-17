// Puts the Critter page, its SRD data and Homebase into ./www for the desktop app (and for the Homebase server).
// The page is the same file that is published as the claude.ai artifact.
//   homebase.config.json  { "server": "https://live.crittervtt.com" } (or a workers.dev address), written by homebase-cloudflare/setup-homebase.cmd;
//                         without it the app asks where to connect
//   HOMEBASE_SERVER=<url> use another built-in Homebase for this build (for testing, e.g. http://localhost:8787 from "wrangler dev")
import { readFile, writeFile, mkdir, cp, rm, readdir, rename } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, '..', '..', 'crittervtt');
const out = join(here, 'www');

// empty www rather than delete it, so a running "wrangler dev" watching it doesn't block the build
await mkdir(out, { recursive: true });
for (const f of await readdir(out)) await rm(join(out, f), { recursive: true, force: true });

// the version shows under the logo (the page reads window.CRITTER_VERSION; the claude.ai copy has none and shows nothing)
const version = JSON.parse(await readFile(join(here, 'package.json'), 'utf8')).version;
const cfgFile = join(here, 'homebase.config.json');
const cfg = existsSync(cfgFile) ? JSON.parse(await readFile(cfgFile, 'utf8')) : {};
if (process.env.HOMEBASE_SERVER !== undefined) cfg.server = process.env.HOMEBASE_SERVER;
if (!cfg.server) delete cfg.server;
delete cfg.firebase;

await build({ entryPoints: [join(here, 'shim', 'homebase-client.js')], bundle: true, format: 'iife', minify: true, target: 'chrome120', outfile: join(out, 'homebase.js'), logLevel: 'warning' });

// the move from critter.poly-chrome.cc to live.crittervtt.com (see move.js): first, so a page that is only moving data never starts
const moveJs = await readFile(join(here, 'move.js'), 'utf8');
// iPhone and iPad launch screens (made by logo-src/launch-screens.py): one <link> per screen size
const launch = existsSync(join(here, 'assets', 'launch', 'launch.json')) ? JSON.parse(await readFile(join(here, 'assets', 'launch', 'launch.json'), 'utf8')) : [];
const launchTags = launch.map(l => `<link rel="apple-touch-startup-image" href="launch/${l.file}" media="(device-width: ${l.w}px) and (device-height: ${l.h}px) and (-webkit-device-pixel-ratio: ${l.dpr}) and (orientation: ${l.o})">`).join('\n');
const wrap = body => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" href="favicon.png" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#0b0c0f">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Critter VTT">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
${launchTags}
<script>${moveJs}</script>
<script>window.HOMEBASE_CONFIG = ${JSON.stringify(cfg)}; window.CRITTER_VERSION = ${JSON.stringify(version)};</script>
<script src="homebase.js"></script>
</head>
<body>
${body}
</body>
</html>
`;
const html = wrap(await readFile(join(src, 'crittervtt.html'), 'utf8'));
await writeFile(join(out, 'index.html'), html);
// Critter Music Link: hears and controls a table's music from outside, with the lobby code
await writeFile(join(out, 'music.html'), wrap(await readFile(join(here, 'music-link.html'), 'utf8')));
await cp(join(src, 'srd'), join(out, 'srd'), { recursive: true });
// the user guide (docs/guide/*.md, also read on GitHub) for the in-app booklet: the pages as they are, plus guide/index.json
// with the page order, titles and h2 sections. Files starting with _ (the audit) are internal and never ship.
const guide = await shipGuide(join(here, '..', '..', 'docs', 'guide'), join(out, 'guide'));
if (launch.length) await cp(join(here, 'assets', 'launch'), join(out, 'launch'), { recursive: true, filter: f => !f.endsWith('.json') });
// the service worker that keeps Critter VTT on the device (see sw.js): its version makes each release start over
await writeFile(join(out, 'sw.js'), (await readFile(join(here, 'sw.js'), 'utf8')).replace('__VERSION__', version + '-' + Date.now().toString(36)).replace('/*__GUIDE__*/[]', JSON.stringify(guide)));
// the desktop app works offline: the dice and camp libraries the page loads from CDNs are kept in www/lib, and main.js
// sends those addresses there (the page itself, and so the web version, still names the CDNs). A failed download only warns.
// Each file is pinned by its sha384 (three and cannon also match cdnjs's published SRI): a portal page, a tampered or a
// half-written file is never kept or shipped.
const LIBS = {
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js': ['three.min.js', 'sha384-CI3ELBVUz9XQO+97x6nwMDPosPR5XvsxW2ua7N1Xeygeh1IxtgqtCkGfQY9WWdHu'],
  'https://cdnjs.cloudflare.com/ajax/libs/cannon.js/0.6.2/cannon.min.js': ['cannon.min.js', 'sha384-I+vlbhtggPtDgOcGQ3rwhQl9JEO7qonTByw9baD7Vlc+1bJdn2ucktJAsbo3nmGA'],
  'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/lights/RectAreaLightUniformsLib.js': ['RectAreaLightUniformsLib.js', 'sha384-f0w8ZriaESf/n239V7IQ/yRvdiq9iGIMrf/S4l/sBZRSvi2yZZ7P29qGbRAtajP7'],
};
const sha384 = b => 'sha384-' + createHash('sha384').update(b).digest('base64');
const libCache = join(here, '.libcache'), libMap = {};
await mkdir(join(out, 'lib'), { recursive: true }); await mkdir(libCache, { recursive: true });
for (const [url, [name, hash]] of Object.entries(LIBS)) {
  const kept = join(libCache, name);
  try {
    if (existsSync(kept) && sha384(await readFile(kept)) !== hash) { await rm(kept, { force: true }); console.warn(`! ${name}: the cached copy did not match its hash and was deleted`); }
    if (!existsSync(kept)) {
      const r = await fetch(url); if (!r.ok) throw new Error('HTTP ' + r.status);
      const b = Buffer.from(await r.arrayBuffer()); if (sha384(b) !== hash) throw new Error('the download does not match its hash');
      await writeFile(kept + '.tmp', b); await rename(kept + '.tmp', kept);
    }
    const b = await readFile(kept); if (sha384(b) !== hash) throw new Error('the cached copy does not match its hash');
    await writeFile(join(out, 'lib', name), b); libMap[url] = 'lib/' + name;
  } catch (e) { await rm(kept + '.tmp', { force: true }); console.warn(`! ${name} not kept for offline use (${e.message}): the desktop app loads it from the CDN`); }
}
await writeFile(join(out, 'lib', 'libs.json'), JSON.stringify(libMap, null, 1));
// the Critter icon for browser tabs and home screens
for (const f of ['favicon.ico', 'favicon.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png']) await cp(join(here, 'assets', f), join(out, f));
// installable from the browser (Chrome's "Install app", Safari's "Add to Home Screen"): its own window and home-screen icon.
// The players' version (?app=player, which the page switches to) opens on "Join a table", like the Android app: it's how iPhones get the app.
const manifest = (start, name) => JSON.stringify({
  name, short_name: 'Critter VTT', description: 'A free virtual tabletop: battle map, dice, sheets and rulebooks, live with your group.',
  id: start, start_url: start, scope: '/', display: 'standalone', background_color: '#0b0c0f', theme_color: '#0b0c0f',
  icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }]
}, null, 1);
await writeFile(join(out, 'manifest.webmanifest'), manifest('/', 'Critter VTT'));
await writeFile(join(out, 'manifest-player.webmanifest'), manifest('/?app=player', 'Critter VTT for players'));
// Order: index.md first, then pages without a number in the order index.md links them (the GM quickstart), then the
// numbered chapters, then anything else by name. Section ids follow GitHub's heading anchors, the same as guideSlug() in the page.
async function shipGuide(from, to) {
  if (!existsSync(from)) { console.warn('! docs/guide not found: the in-app guide is left out'); return []; }
  await mkdir(to, { recursive: true });
  const files = (await readdir(from)).filter(f => f.endsWith('.md') && !f.startsWith('_'));
  const index = files.includes('index.md') ? await readFile(join(from, 'index.md'), 'utf8') : '';
  const linked = [...index.matchAll(/\]\(([^)#\s]+\.md)/g)].map(m => m[1]);
  const rank = f => f === 'index.md' ? [0, 0, f] : /^\d/.test(f) ? [2, 0, f] : linked.includes(f) ? [1, linked.indexOf(f), f] : [3, 0, f];
  files.sort((a, b) => { const x = rank(a), y = rank(b); return x[0] - y[0] || x[1] - y[1] || x[2].localeCompare(y[2]); });
  const plain = s => s.replace(/`([^`]*)`/g, '$1').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*|__|\*/g, '').trim();
  const slug = s => plain(s).toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
  const pages = [];
  for (const f of files) {
    const md = (await readFile(join(from, f), 'utf8')).replace(/\r\n?/g, '\n');
    await writeFile(join(to, f), md);
    const text = md.replace(/<!--[\s\S]*?-->/g, '');
    const h1 = /^# +(.+)$/m.exec(text), seen = new Map(), sections = [];
    for (const m of text.matchAll(/^(#{1,6}) +(.+?) *#* *$/gm)) {
      let id = slug(m[2]); const n = seen.get(id) || 0; seen.set(id, n + 1); if (n) id += '-' + n;
      if (m[1].length === 2) sections.push({ id, title: plain(m[2]) });
    }
    pages.push({ file: f, title: h1 ? plain(h1[1]) : f.replace(/\.md$/, ''), sections });
  }
  await writeFile(join(to, 'index.json'), JSON.stringify({ pages }, null, 1));
  // the pictures the pages show (docs/guide/img), kept offline with them
  const imgs = existsSync(join(from, 'img')) ? (await readdir(join(from, 'img'))).filter(f => /\.(webp|png|jpe?g)$/i.test(f)) : [];
  if (imgs.length) await cp(join(from, 'img'), join(to, 'img'), { recursive: true, filter: f => !/\.(md|txt)$/i.test(f) });
  return ['guide/index.json', ...files.map(f => 'guide/' + f), ...imgs.map(f => 'guide/img/' + f)];
}
console.log(`www ready: page ${(html.length / 1024).toFixed(0)} KB, guide ${guide.length ? guide.length - 1 + ' pages' : 'left out'}, Homebase ${cfg.server ? 'at ' + cfg.server : 'not configured (the app will ask)'}`);
