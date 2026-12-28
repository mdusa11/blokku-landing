/* ================= TIENDAS EN VIVO: qué versión hay hoy en Google Play y App Store ================= */
// Lo lee el Worker (/admin/tiendas, datos públicos de cada tienda) y se refresca solo: así el panel
// no depende de que alguien anote la versión a mano.
var TND = { d: null, err: false, p: null };
function tndLoad(force) {
  if (TND.p && !force) return;
  TND.p = fetch('/admin/tiendas', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) { TND.d = d; TND.err = false; }).catch(function () { TND.err = true; }).then(repaintSoon);
}
function tndV(pl) { var x = TND.d && TND.d[pl]; return x && x.version || ''; }
/* estado real de una versión en una tienda: si la tienda ya tiene esa versión (o una mayor), está publicada */
function verEf(v, pl) {
  var s = String(v[pl] || 'idea'), live = tndV(pl);
  if (/^publicada/.test(s) || (live && /^\d+(\.\d+)*$/.test(v.version) && cmpVer(live, v.version) >= 0)) return 'publicada';
  return VST.indexOf(s) >= 0 ? s : /revisi/.test(s) ? 'en revisión' : /^aprobada|^lista/.test(s) ? 'lista' : /desarrollo/.test(s) ? 'en desarrollo' : 'idea';
}
function tndRev(pl) { return items('versiones').filter(function (v) { return verEf(v, pl) === 'en revisión'; }).sort(function (a, b) { return cmpVer(b.version, a.version); })[0]; }
function tndPub(pl) { return tndV(pl) || (items('versiones').filter(function (v) { return verEf(v, pl) === 'publicada'; }).map(function (v) { return v.version; }).sort(cmpVer).pop() || ''); }
function storesCard() {
  tndLoad();
  var row = function (pl, nom, icn, url) {
    var x = TND.d && TND.d[pl] || {}, rev = tndRev(pl), v = tndPub(pl), det = [];
    if (x.fecha) det.push('desde el ' + fdt(x.fecha, 1));
    if (x.nota) det.push('★ ' + Number(x.nota).toLocaleString('es-MX', { maximumFractionDigits: 1 }) + (x.opiniones ? ' (' + nf(x.opiniones) + ')' : ''));
    return '<div class="li tnd"><span class="tic">' + ic(icn) + '</span><div class="t"><b>' + nom + (v ? ' <span class="tv">' + esc(v) + '</span>' : '') + '</b><span>' + (det.length ? esc(det.join(' · ')) : TND.err ? 'Según lo anotado en Versiones' : 'Publicada') + '</span></div><div class="r">' +
      (rev ? '<span class="chip warn"><i></i>' + esc(rev.version) + ' en revisión</span>' : chip('Al día', 'ok')) + '<a class="btn ghost ic xs" target="_blank" rel="noopener noreferrer" href="' + url + '" aria-label="Abrir en ' + nom + '">' + ic('ext') + '</a></div></div>';
  };
  var nx = items('versiones').filter(function (v) { return /^(lista|en desarrollo)$/.test(verEf(v, 'android')) && verEf(v, 'ios') !== 'publicada' && cmpVer(v.version, tndPub('android')) > 0; }).sort(function (a, b) { return cmpVer(a.version, b.version); })[0];
  return '<div class="card"><div class="ch">' + ic('store') + '<h3>Tiendas</h3><span class="sub grow">' + (TND.d ? 'En vivo' : '') + '</span><a class="btn ghost xs" href="#/proyecto/versiones">Versiones</a></div>' +
    row('android', 'Google Play', 'play', 'https://play.google.com/store/apps/details?id=com.dusasolutions.blokku') + row('ios', 'App Store', 'phone', 'https://apps.apple.com/mx/app/id6822583798') +
    (nx ? '<div class="li clk tnd" data-a="go" data-r="proyecto/versiones"><span class="tic">' + ic('rocket') + '</span><div class="t"><b>Siguiente <span class="tv">' + esc(nx.version) + '</span></b><span>' + esc(nx.espera ? 'Espera ' + nx.espera : 'En preparación') + '</span></div><div class="r">' + chipN(verEf(nx, 'android') === 'lista' ? 'Lista' : 'En desarrollo', 'ac') + '</div></div>' : '') + '</div>';
}
