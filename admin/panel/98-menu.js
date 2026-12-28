/* ================= MENÚ: los grupos definitivos ================= */
// Cada sección se registra sola (en «Juego» o donde toque); aquí se reparten por tema. Las direcciones
// (#/juego/…) no cambian. Una sección nueva que nadie acomode aquí se queda en «Contenido».
(function () {
  var G = [
    { g: 'Jugadores', k: 'jugadores', ic: 'user', r: ['juego/ranking', ['juego/economia', 'Jugadores'], 'juego/cuentas', 'juego/paises', 'juego/wrapped'] },
    { g: 'Eventos y avisos', k: 'vivo', ic: 'live', r: ['vivo/ahora', 'vivo/avisos', 'vivo/eventos', 'vivo/motor', ['juego/temporadas', 'Calendario'], 'juego/cumple'] },
    { g: 'Tienda y dinero', k: 'dinero', ic: 'store', r: ['juego/pagos', ['juego/solo-gemas', 'Paquetes de gemas'], ['juego/gemas', 'Gemas de jugadores'], ['juego/tienda', 'Bloques y precios'], 'juego/escaparate', 'juego/pases', 'juego/anuncio-poderes'] },
    { g: 'Competencia', k: 'competencia', ic: 'trophy', r: ['juego/retos', 'juego/duelos', 'juego/desafios', 'juego/premios-semana'] },
    { g: 'Contenido', k: 'juego', ic: 'game', r: ['juego/premios', 'juego/progresion', 'juego/servidor'] },
    { g: 'Códigos', k: 'codigos', ic: 'ticket', r: ['codigos/rotativos', 'codigos/unicos', 'codigos/stickers', 'codigos/revocados', 'codigos/canjes'] },
    { g: 'Proyecto', k: 'proyecto', ic: 'folder', r: ['proyecto/pendientes', 'proyecto/versiones', 'proyecto/ideas', 'proyecto/errores'] }
  ];
  var todos = {}; NAV.forEach(function (g) { g.items.forEach(function (it) { if (g.k) todos[it[0]] = it; }); });
  var nuevo = [NAV[0]].concat(G.map(function (g) {
    return { g: g.g, k: g.k, ic: g.ic, items: g.r.map(function (r) { var id = r[0].length > 1 ? r[0] : r, it = todos[id]; delete todos[id]; return it && [id, r[0].length > 1 ? r[1] : it[1], it[2]]; }).filter(Boolean) };
  }));
  Object.keys(todos).forEach(function (r) { nuevo.find(function (g) { return g.k === 'juego'; }).items.push(todos[r]); });
  NAV.length = 0; nuevo.forEach(function (g) { NAV.push(g); g.items.forEach(function (it) { var R = ROUTES[it[0]]; R.t = it[1]; R.g = g.g; R.k = g.k; }); });
})();
