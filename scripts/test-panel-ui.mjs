// Comportamiento del panel con datos falsos: el repintado no rehace la página si nada cambió, conserva
// los detalles abiertos, devuelve los campos a su valor, el menú se pliega, el índice de saltos y las
// secciones del teléfono funcionan, y las imágenes de los paquetes cifrados se descifran.
// Uso: node scripts/test-panel-ui.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { webcrypto as crypto, randomBytes } from 'node:crypto';
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import { SEED } from '../admin/seed.js';
import { FIX } from './panel-fixtures.mjs';

const P = new URL('../admin/panel/', import.meta.url);
const parts = readdirSync(P).sort(), lee = (e) => parts.filter((f) => f.endsWith(e)).map((f) => readFileSync(new URL(f, P), 'utf8')).join('\n');
// paquete de una imagen de 1×1, con el mismo formato que build-admin.mjs
const img = Buffer.from('R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==', 'base64'), idx = Buffer.from(JSON.stringify({ th_prueba: ['image/gif', img.length] })), n = Buffer.alloc(4); n.writeUInt32BE(idx.length);
const mat = randomBytes(44), k = await crypto.subtle.importKey('raw', mat.subarray(0, 32), 'AES-GCM', false, ['encrypt']);
const bin = Buffer.from(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: mat.subarray(32) }, k, Buffer.concat([n, idx, img])));
const pid = SEED.premios.find((p) => p.cid).id;
const inject = 'var PREVIEW=true;\nvar SEED_DOC=' + JSON.stringify(SEED) + ';\nvar IMGS={};\nvar PACKS=' + JSON.stringify([{ u: '/admin/i/x.bin', k: mat.toString('base64'), n: ['th_prueba'] }]) + ';\nvar MAPA=' + JSON.stringify({ [pid]: { img: 'th_prueba' } }) + ';\nvar CODES=[];\nvar CAPS={};\nvar V1H={};\n';
const html = readFileSync(new URL('../admin/app.html', import.meta.url), 'utf8').replace('/*STYLE*/', () => lee('.css')).replace('/*INJECT*/', () => inject)
  .replace('/*APP*/', () => lee('.js') + '\nwindow.__t={repaint:repaint,S:S,A:A,items:items,TND:TND,verEf:verEf,upcoming:upcoming};');
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--no-sandbox'] });
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST,OPTIONS' };
const espera = (ms) => new Promise((s) => setTimeout(s, ms));
async function abre(ruta, w, h) {
  const pg = await browser.newPage(), errs = []; await pg.setViewport({ width: w, height: h });
  pg.on('pageerror', (e) => errs.push(e.message)); await pg.setRequestInterception(true);
  pg.on('request', (req) => {
    const u = req.url(), m = u.match(/rpc\/([a-z_0-9]+)/);
    if (u.split('#')[0] === 'http://localhost:9/') return req.respond({ status: 200, contentType: 'text/html; charset=utf-8', body: html });
    if (u.endsWith('/x.bin')) return req.respond({ status: 200, contentType: 'application/octet-stream', body: bin });
    if (u.endsWith('/admin/tiendas')) return req.respond({ status: 200, contentType: 'application/json', body: '{"android":{"version":"1.1.4"},"ios":{"version":"1.1.3","nota":5,"opiniones":5}}' });
    if (m && req.method() === 'OPTIONS') return req.respond({ status: 204, headers: cors });
    if (m) { let b = {}; try { b = JSON.parse(req.postData() || '{}'); } catch { } const r = /guardar/.test(m[1]) ? { ok: true, rev: 2 } : FIX.rpc(m[1], b); return req.respond({ status: r && r.__status || 200, headers: cors, contentType: 'application/json', body: JSON.stringify(r && r.__status ? r.body : r === undefined ? [] : r) }); }
    req.abort();
  });
  await pg.evaluateOnNewDocument(() => { sessionStorage.setItem('bk_k', 'bk-demo'); });
  await pg.goto('http://localhost:9/#/' + ruta, { waitUntil: 'load' }); await espera(1300);
  return { pg, errs };
}

{ // escritorio
  const { pg, errs } = await abre('juego/tienda', 1280, 900);
  const r = await pg.evaluate(async () => {
    const t = window.__t, pg = document.getElementById('page'), dos = () => new Promise((s) => requestAnimationFrame(() => requestAnimationFrame(s))), o = {};
    const h1 = pg.querySelector('h1'); pg.querySelector('details').open = true;
    const ck = pg.querySelector('input[type=checkbox]'), antes = ck.checked; ck.checked = !antes;
    t.repaint(); await dos(); o.mismoNodo = pg.querySelector('h1') === h1; o.vuelve = pg.querySelector('input[type=checkbox]').checked === antes; o.abierto = pg.querySelector('details').open;
    const b = pg.querySelector('.ph .btn'); b.disabled = true; b.textContent = 'Guardando…';
    t.repaint(); await dos(); o.rehace = !pg.querySelector('.ph .btn').disabled; o.abierto2 = pg.querySelector('details').open;
    o.saltos = pg.querySelectorAll('.jump button').length; pg.querySelectorAll('.jump button')[3].click(); await new Promise((s) => setTimeout(s, 900)); o.y = scrollY;
    o.grupo = document.querySelector('#side .si[aria-current]').textContent; const g = document.querySelector('#side [data-k="codigos"]'); g.click(); o.codigos = !!document.querySelector('#side [href="#/codigos/canjes"]');
    document.querySelector('#side [data-k="dinero"]').click(); o.cierra = !document.querySelector('#side [href="#/juego/tienda"]');
    o.ver = ['android', 'ios'].map((p) => t.verEf(t.items('versiones').find((v) => v.version === '1.1.4'), p));
    o.sinFecha = t.upcoming().every((u) => /^\d{4}/.test(u.d));
    location.hash = '#/juego/premios'; await new Promise((s) => setTimeout(s, 300)); o.blob = [...pg.querySelectorAll('.pc img')].map((i) => i.src).filter((s) => s.startsWith('blob:')).length;
    return o;
  });
  assert.deepEqual(errs, []);
  assert.ok(r.mismoNodo, 'sin cambios no se rehace la página'); assert.ok(r.vuelve, 'un interruptor cancelado vuelve a su estado'); assert.ok(r.abierto && r.abierto2, 'los detalles abiertos se quedan abiertos');
  assert.ok(r.rehace, 'si algo tocó la página, sí se rehace'); assert.ok(r.saltos >= 4 && r.y > 200, 'índice de saltos'); assert.match(r.grupo, /Bloques y precios/); assert.ok(r.codigos && r.cierra, 'grupos del menú');
  assert.deepEqual(r.ver, ['publicada', 'en revisión']); assert.ok(r.sinFecha); assert.equal(r.blob, 1, 'imagen descifrada');
  await pg.close();
}
{ // teléfono
  const { pg, errs } = await abre('juego/tienda', 390, 844);
  const r = await pg.evaluate(async () => {
    const c = [...document.querySelectorAll('.plgb')], o = { n: c.length, cerradas: c.filter((x) => x.classList.contains('plg')).length, saltos: document.querySelectorAll('.jump').length }, h = document.documentElement.scrollHeight;
    const nom = c[1].querySelector('h3').textContent; c[1].querySelector('.ch').click(); o.abre = !c[1].classList.contains('plg'); o.crece = document.documentElement.scrollHeight > h; const nodo = c[1];
    window.__t.repaint(); await new Promise((s) => setTimeout(s, 60)); o.sigue = document.contains(nodo) && !nodo.classList.contains('plg'); o.nom = nom;
    document.querySelector('[data-a="more"]').click(); await new Promise((s) => setTimeout(s, 250)); o.mas = document.querySelectorAll('.mg').length; o.rutas = new Set([...document.querySelectorAll('.mg')].map((a) => a.getAttribute('href'))).size;
    return o;
  });
  assert.deepEqual(errs, []); assert.ok(r.n >= 4 && r.cerradas === r.n - 1 && r.saltos === 0, JSON.stringify(r)); assert.ok(r.abre && r.crece && r.sigue, 'abrir una sección'); assert.ok(r.mas >= 34 && r.mas === r.rutas, 'la hoja Más trae todas: ' + r.mas);
  await pg.close();
}
for (const [w, h] of [[1280, 900], [390, 844]]) { // vitrina de gemas
  const { pg, errs } = await abre('juego/solo-gemas', w, h);
  const r = await pg.evaluate(async () => {
    const pau = (ms) => new Promise((s) => setTimeout(s, ms)), o = {}, cs = [...document.querySelectorAll('.gpk')]; o.n = cs.length;
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t) => { o.copiado = t; return Promise.resolve(); } }, configurable: true });
    const d = cs[0].querySelector('details'); d.open = true; const g = d.querySelector('input[type=number]'); g.value = '90'; g.dispatchEvent(new Event('input', { bubbles: true })); o.previa = d.querySelector('.gpv').textContent;
    cs[0].querySelector('.gpp').click(); await pau(300); const i = document.getElementById('sg_np'); o.dialogo = !!i;
    i.value = '29'; i.dispatchEvent(new Event('input', { bubbles: true })); [...document.querySelectorAll('button')].find((b) => /Copiar pedido/.test(b.textContent)).click(); await pau(300);
    o.ancho = document.documentElement.scrollWidth <= innerWidth + 1; return o;
  });
  assert.deepEqual(errs, []); assert.ok(r.n >= 2 && r.dialogo && r.ancho, JSON.stringify(r)); assert.match(r.previa, /Total 9\d/); assert.match(r.copiado, /blokku_gemas_\d+.*a \$29 MXN/);
  await pg.close();
}
await browser.close();
console.log('panel UI: pruebas OK');
process.exit(0);
