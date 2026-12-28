/* ================= imágenes: paquetes cifrados aparte (scripts/build-admin.mjs) ================= */
// PACKS[0] = miniaturas (se bajan al abrir), PACKS[1] = capturas grandes (solo si se ven). El navegador
// guarda los archivos; aquí se descifran y quedan en IMGS como direcciones blob:.
var IMP = {}, IMW = null;
function imgPack(i) {
  var P = PACKS[i]; if (!P || IMP[i]) return;
  IMP[i] = 1;
  var m = Uint8Array.from(atob(P.k), function (c) { return c.charCodeAt(0); });
  fetch(P.u).then(function (r) { if (!r.ok) throw new Error('imágenes ' + r.status); return r.arrayBuffer(); }).then(function (b) {
    return crypto.subtle.importKey('raw', m.slice(0, 32), 'AES-GCM', false, ['decrypt']).then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: m.slice(32) }, k, b); });
  }).then(function (b) {
    var n = new DataView(b).getUint32(0), idx = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), at = 4 + n;
    Object.keys(idx).forEach(function (k) { IMGS[k] = URL.createObjectURL(new Blob([new Uint8Array(b, at, idx[k][1])], { type: idx[k][0] })); at += idx[k][1]; });
    repaint();
  }).catch(function () { setTimeout(function () { delete IMP[i]; }, 20000); });
}
/* dirección de una imagen por clave; si su paquete no ha bajado, lo pide y contesta '' (al llegar se repinta) */
function imgK(k) {
  if (!k) return ''; if (IMGS[k]) return IMGS[k];
  if (!IMW) { IMW = {}; PACKS.forEach(function (P, i) { P.n.forEach(function (x) { IMW[x] = i; }); }); }
  if (k in IMW) imgPack(IMW[k]);
  return '';
}
