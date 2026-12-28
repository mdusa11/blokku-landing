// Panel con los datos REALES, solo lectura: compila sin cifrar en una carpeta temporal, abre cada
// ruta en Chrome, deja pasar las lecturas a Supabase y responde «ok» falso a cualquier escritura.
// Mide peso, tiempos y repintados. Uso: ADMIN_KEY=… node scripts/real-panel.mjs <carpeta> <ruta1,ruta2|todas|todas:0/4> [pc|cel|ambos] [dark]
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const [out, rutas = 'inicio', cual = 'ambos', tema = 'light'] = process.argv.slice(2);
const KEY = process.env.ADMIN_KEY; if (!KEY || !out) { console.error('Falta ADMIN_KEY o carpeta'); process.exit(1); }
mkdirSync(out, { recursive: true });
// REAL_DIR: reutiliza una compilación (la crea si no existe) para correr varias tandas a la vez.
const fija = process.env.REAL_DIR;
const dir = fija || mkdtempSync(join(tmpdir(), 'bk-real-'));
mkdirSync(dir, { recursive: true });
const prev = join(dir, 'panel.html');
if (!existsSync(prev)) execFileSync('node', [fileURLToPath(new URL('./build-admin.mjs', import.meta.url))], { env: { ...process.env, ADMIN_PREVIEW: prev, ADMIN_OUT: join(dir, 'index.html') }, stdio: ['ignore', 'ignore', 'inherit'], maxBuffer: 1 << 28 });
const html = readFileSync(prev, 'utf8');
const packs = join(dir, 'i');
const ESCRIBE = /guardar|crear|editar|borrar|poner|moderar|revocar|quitar|estado|ajust|cambiar|regalar|config$|activar|dar_|_set/;
const LEE_IGUAL = new Set(['config_remota']);
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--no-sandbox'] });
globalThis.caches = { default: { match: async () => null, put: async () => {} } };
const TIENDAS = await (await import('../worker.js')).default.fetch(new Request('https://blokku.online/admin/tiendas'), {}, { waitUntil() {} }).then((r) => r.text());
let todas = rutas.split(',');
const tam = { pc: [1440, 900], cel: [390, 844] };
for (const tag of cual === 'ambos' ? ['pc', 'cel'] : [cual]) {
  const pg = await browser.newPage();
  await pg.setViewport({ width: tam[tag][0], height: tam[tag][1], deviceScaleFactor: 1, isMobile: tag === 'cel', hasTouch: tag === 'cel' });
  if (tag === 'cel') await pg.emulateCPUThrottling(4);
  let errs = [], rpcs = [], frenadas = [];
  pg.on('pageerror', (e) => errs.push(String(e.message)));
  pg.on('console', (m) => { if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) errs.push(m.text()); });
  await pg.setRequestInterception(true);
  pg.on('request', (req) => {
    const u = req.url();
    if (u.split('#')[0] === 'https://blokku.online/admin/') return req.respond({ status: 200, contentType: 'text/html; charset=utf-8', body: html });
    const f = u.match(/\/admin\/i\/([a-z0-9.]+)$/);
    if (f && existsSync(join(packs, f[1]))) return req.respond({ status: 200, contentType: f[1].endsWith('woff2') ? 'font/woff2' : 'application/octet-stream', body: readFileSync(join(packs, f[1])) });
    if (u.endsWith('/admin/tiendas')) return req.respond({ status: 200, contentType: 'application/json', body: TIENDAS });
    const m = u.match(/\/rest\/v1\/rpc\/([a-z_0-9]+)/);
    if (m && req.method() === 'POST') {
      rpcs.push(m[1]);
      if (ESCRIBE.test(m[1]) && !LEE_IGUAL.has(m[1])) { frenadas.push(m[1]); return req.respond({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true,"rev":9999}' }); }
    }
    req.continue();
  });
  await pg.evaluateOnNewDocument((k, t) => {
    sessionStorage.setItem('bk_k', k); localStorage.setItem('bk_theme', t); localStorage.removeItem('blokku_admin_doc');
    window.__p = { n: 0, ms: 0 };
    document.addEventListener('DOMContentLoaded', () => { const el = document.getElementById('page'); if (el) new MutationObserver((l) => { if (l.some((x) => x.target === el)) window.__p.n++; }).observe(el, { childList: true }); });
  }, KEY, tema);
  await pg.goto('https://blokku.online/admin/', { waitUntil: 'load' });
  if (/^todas/.test(rutas)) { const [i, n] = (rutas.split(':')[1] || '0/1').split('/').map(Number); todas = html.match(/ROUTES\['[a-z]+\/[a-z-]+'\]|\['[a-z]+\/[a-z-]+', '/g).map((x) => x.match(/[a-z]+\/[a-z-]+/)[0]).concat('inicio', 'metricas', 'ajustes'); todas = [...new Set(todas)].filter((_, k) => k % n === i); }
  for (const r of todas) {
    errs = []; rpcs = []; frenadas = [];
    await pg.evaluate((r) => { window.__p.n = 0; location.hash = '#/' + r; }, r);
    await new Promise((s) => setTimeout(s, 900));
    await pg.waitForNetworkIdle({ idleTime: 500, timeout: 15000 }).catch(() => {});
    await new Promise((s) => setTimeout(s, 300));
    const i = await pg.evaluate(() => {
      const de = document.documentElement, vw = de.clientWidth, mal = [];
      document.querySelectorAll('#page *').forEach((el) => { const b = el.getBoundingClientRect(); if (b.width && b.right > vw + 1) { let p = el.parentElement, ok = false; while (p && p.id !== 'page') { if (/auto|scroll|hidden/.test(getComputedStyle(p).overflowX)) { ok = true; break; } p = p.parentElement; } if (!ok && mal.length < 3) mal.push(el.tagName + '.' + String(el.className).slice(0, 24)); } });
      return { alto: de.scrollHeight, nodos: document.querySelectorAll('#page *').length, pint: window.__p.n, mal, sw: de.scrollWidth > vw + 1, sk: document.querySelectorAll('#page .sk').length };
    });
    await pg.screenshot({ path: `${out}/${r.replace(/[\/@:?=]/g, '_')}-${tag}.png`, fullPage: true });
    console.log(`${errs.length || i.mal.length || i.sw ? '✗' : '·'} ${tag} ${r} alto ${i.alto} nodos ${i.nodos} repintados ${i.pint} rpc ${rpcs.length}${frenadas.length ? ' (frenadas: ' + [...new Set(frenadas)] + ')' : ''}${i.sk ? ' ESQUELETOS ' + i.sk : ''} ${[...new Set(errs)].slice(0, 2).join(' | ')} ${i.mal.join(',')}`);
  }
  await pg.close();
}
await browser.close();
if (!fija) rmSync(dir, { recursive: true, force: true });
process.exit(0);
