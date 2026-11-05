/* Bosque dos Fantasmas: o interior de céu aberto (lugar 'bosque'; docs/contratos/bosque.md).
   Fixos (contrato): id 'bosque', 56 × 44 tiles, cômodo { x: 1, y: 1, w: 54, h: 40 } (chão nas fileiras 3 a 40), saída
   (28, 40) (o portal de volta, desenhado pelo fundo), spawn (28, 39), fundo 'bosque' (fundo.js), pacote 'interior-bosque'.
   O layout sai de uma semente (Reino.Desenho.rng): sempre igual. Zonas pelas fileiras (config.fantasmas.zonas):
   fáceis 27-38 (a mais aberta), médias 15-26, difíceis 3-14; a zona segura de 4 tiles em volta do spawn não tem sólido.
   Ordem: fixos com fala → enfeites das clareiras → mata em volta e bosquezinhos → fecha bolsões que ela não alcança →
   mato e flores onde ainda sobra janela 3×3 vazia (a regra do "rico", sem `corredores`). Objetos em objetos*.js. */
(function () {
  var R = window.Reino, I = R.Interiores, B = (R._predios = R._predios || {}).bosque = R._predios.bosque || {};
  var F = ((R.FALAS_INTERIORES || {}).bosque || {}).objetos || {};
  var W = 56, H = 44, X0 = 1, X1 = 54, Y0 = 3, Y1 = 40, SPAWN = { x: 28, y: 39 }, SAIDA = { x: 28, y: 40 };
  var rnd = R.Desenho.rng(20261105);
  function sorteio(n) { return Math.floor(rnd() * n); }
  function escolha(lista) { return lista[sorteio(lista.length)]; }

  var objetos = [], occ = [], sol = [], reservado = [], semAlto = [], x, y;
  for (y = 0; y < H; y++) {
    occ.push([]); sol.push([]); reservado.push([]); semAlto.push([]);
    for (x = 0; x < W; x++) { occ[y].push(false); sol[y].push(false); reservado[y].push(false); semAlto[y].push(false); }
  }
  function chao(x, y) { return x >= X0 && x <= X1 && y >= Y0 && y <= Y1; }
  function seguro(x, y, m) { return Math.abs(x - SPAWN.x) <= m && Math.abs(y - SPAWN.y) <= m; }
  // clareiras: [cx, cy, raio] sem árvore (as mágicas ganham um anel de fadas no meio)
  var CLAREIRAS = [[28, 37, 5.5], [13, 32, 4], [45, 31, 4], [38, 36, 3], [13, 22, 4.5], [44, 20, 4.5], [28, 23, 3.5], [14, 9, 4], [42, 9, 4], [28, 6, 3.5]];
  function emClareira(x, y) { return CLAREIRAS.some(function (c) { return (x - c[0]) * (x - c[0]) + (y - c[1]) * (y - c[1]) <= c[2] * c[2]; }); }
  function zona(y) { return y >= 27 ? 'facil' : y >= 15 ? 'medio' : 'dificil'; }

  function dimensoes(tipo) { var l = I.OBJETOS[tipo] || {}; return { w: l.w || 1, h: l.h || 1, s: l.solido === undefined ? 'base' : l.solido }; }
  function livre(tipo, x, y) {
    var d = dimensoes(tipo), alto = (I.OBJETOS[tipo] || {}).alto;
    for (var j = 0; j < d.h; j++) for (var i = 0; i < d.w; i++) {
      if (!chao(x + i, y + j) || occ[y + j][x + i] || reservado[y + j][x + i]) return false;
      if (alto && semAlto[y + j][x + i]) return false;
      if (d.s !== false && (seguro(x + i, y + j, 5) || B.trilha(x + i, y + j) || emClareira(x + i, y + j))) return false;
    }
    return true;
  }
  // põe um objeto (`ex`: nome, fala, var…); marca o que ele ocupa e o que é sólido
  function poe(tipo, x, y, ex) {
    var d = dimensoes(tipo), o = { tipo: tipo, x: x, y: y };
    if ((I.OBJETOS[tipo] || {}).alto) o.junto = true;   // árvore em árvore é mata: o aviso de "alto cobrindo" não vale
    Object.keys(ex || {}).forEach(function (k) { o[k] = ex[k]; });
    objetos.push(o);
    for (var j = 0; j < d.h; j++) for (var i = 0; i < d.w; i++) {
      if (!chao(x + i, y + j)) continue;
      occ[y + j][x + i] = true;
      if (d.s === true || (d.s === 'base' && j === d.h - 1)) sol[y + j][x + i] = true;
    }
    return o;
  }
  function tenta(tipo, x, y, ex) { if (!livre(tipo, x, y)) return false; poe(tipo, x, y, ex); return true; }
  function copa() { var c = corDaCopa(); return c ? { var: c } : null; }
  function corDaCopa() { var r = rnd(); return r < 0.08 ? { cor: 'rosa' } : r < 0.14 ? { cor: 'lilas' } : null; }
  function arvore(tipo, x, y) { return tenta(tipo, x, y, copa()); }

  // 1. os fixos com fala (a halo de 1 tile em volta fica sem sólido, para ela chegar perto; objeto alto não nasce
  //    nos 3 tiles ao sul nem em volta, para a copa não cobrir o que se toca)
  function fixo(tipo, x, y, nome, chave) {
    var d = dimensoes(tipo);
    for (var q = -2; q <= d.h + 3; q++) for (var p = -2; p <= d.w + 1; p++) if (chao(x + p, y + q)) semAlto[y + q][x + p] = true;
    for (var j = -1; j <= d.h; j++) for (var i = -1; i <= d.w; i++) if (chao(x + i, y + j)) reservado[y + j][x + i] = true;
    poe('bosque-' + tipo, x, y, { nome: nome, fala: F[chave] || [] });
  }
  [['placa', 34, 36, 'Placa', 'placa'], ['lanterna', 23, 36, 'Lanterna', 'lanterna'],
    ['cogumelo', 42, 29, 'Cogumelo', 'cogumelo'], ['arvore-velha', 11, 25, 'Árvore velha', 'arvore-velha']].forEach(function (f) { fixo(f[0], f[1], f[2], f[3], f[4]); });
  poe('bosque-cogumelo', 43, 29, { var: { n: 2 } });   // o cogumelo falante tem um vizinho azul

  // 2. as clareiras: anel de fadas no meio das mágicas, poças e cogumelos nas outras
  [[13, 22], [44, 20], [14, 9], [42, 9], [28, 6]].forEach(function (c, i) { poe('bosque-anel-fadas', c[0] - 1, c[1] - 1, null); if (i > 1) poe('bosque-cogumelos', c[0] - 3, c[1] + 2, { var: { n: i } }); });
  poe('bosque-poca', 11, 33); poe('bosque-poca', 45, 32); poe('bosque-poca', 27, 22);
  [[16, 31], [41, 35], [10, 35], [48, 29], [15, 24], [41, 22], [17, 8], [38, 8], [25, 5], [31, 7]].forEach(function (c, i) { tenta('bosque-cogumelo', c[0], c[1], { var: { n: i } }); });
  // lanternas ao longo da trilha principal e na saída
  [[22, 38], [34, 38], [20, 31], [30, 25], [33, 18], [24, 15], [30, 9], [26, 4]].forEach(function (c) { tenta('bosque-lanterna', c[0], c[1]); });

  // 3. a mata: duas fileiras de árvores nas bordas e o fundo (embaixo, com a saída aberta) …
  for (y = Y0; y <= Y1; y++) { arvore('bosque-arvore', 1, y); arvore('bosque-arvore', 53, y); }
  for (x = 3; x <= 52; x++) if (!seguro(x, 40, 5)) tenta(x % 3 ? 'bosque-arbusto' : 'bosque-arvore-p', x, 40, x % 3 ? null : copa());
  // … e os bosquezinhos: probabilidade = base da zona + o quanto está perto do miolo de um bosquezinho [cx, cy, raio]
  var BASE = { facil: 0.025, medio: 0.07, dificil: 0.11 };
  var BOSQUES = [[8, 36, 4], [48, 37, 4], [20, 29, 3], [38, 28, 3], [8, 18, 5], [22, 19, 4], [37, 24, 4], [49, 15, 5], [34, 16, 3],
    [8, 6, 5], [21, 4, 4], [36, 4, 4], [49, 6, 5], [21, 11, 4], [36, 12, 4], [7, 12, 3], [49, 11, 3]];
  function bonus(x, y) { var m = 0; BOSQUES.forEach(function (b) { m = Math.max(m, 1 - Math.sqrt((x - b[0]) * (x - b[0]) + (y - b[1]) * (y - b[1])) / b[2]); }); return Math.max(0, m); }
  for (y = Y0; y < Y1; y++) for (x = 3; x <= 52; x++) {
    var b = bonus(x, y);
    if (occ[y][x] || rnd() > BASE[zona(y)] + b * 0.55) continue;
    var r = rnd();
    if (r < 0.28) arvore('bosque-arvore', x, y) || arvore('bosque-arvore-p', x, y);
    else if (r < 0.5) arvore('bosque-arvore-p', x, y);
    else if (r < 0.68) tenta('bosque-pinheiro', x, y);
    else if (r < 0.86) tenta('bosque-arbusto', x, y, copa());
    else tenta(escolha(['bosque-pedra', 'bosque-toco', 'bosque-tronco']), x, y);
  }

  // 4. bolsões: chão livre que ela não alcança (cercado de árvores) vira arbusto
  var alc = [];
  for (y = 0; y < H; y++) { alc.push([]); for (x = 0; x < W; x++) alc[y].push(false); }
  var fila = [[SPAWN.x, SPAWN.y]]; alc[SPAWN.y][SPAWN.x] = true;
  while (fila.length) {
    var p = fila.pop();
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      var nx = p[0] + d[0], ny = p[1] + d[1];
      if (chao(nx, ny) && !sol[ny][nx] && !alc[ny][nx]) { alc[ny][nx] = true; fila.push([nx, ny]); }
    });
  }
  for (y = Y0; y <= Y1; y++) for (x = X0; x <= X1; x++) if (!sol[y][x] && !alc[y][x]) {
    if (occ[y][x]) { sol[y][x] = true; continue; }   // sob a copa de uma árvore: o tile de trás já é só enfeite
    poe('bosque-arbusto', x, y);
  }

  // 5. mato e flores (não sólidos) em toda janela 3×3 que ainda estiver vazia; no fundo do bosque, mais luz mágica
  var COMUM = ['bosque-mato', 'bosque-mato', 'bosque-mato', 'bosque-flores', 'bosque-flores', 'bosque-margaridas', 'bosque-trevo', 'bosque-samambaia'];
  var MAGICO = ['bosque-cogumelos', 'bosque-flor-brilho', 'bosque-vagalumes', 'bosque-flores', 'bosque-mato', 'bosque-samambaia'];
  for (y = Y0; y + 3 <= Y1 + 1; y++) for (x = X0; x + 3 <= X1 + 1; x++) {
    var vazia = true, j, i;
    for (j = 0; j < 3; j++) for (i = 0; i < 3; i++) if (occ[y + j][x + i] || (x + i === SAIDA.x && y + j === SAIDA.y)) vazia = false;
    if (!vazia) continue;
    var c = null;
    for (var k = 0; k < 9 && !c; k++) { var t = { x: x + sorteio(3), y: y + sorteio(3) }; if (!B.trilha(t.x, t.y) && !seguro(t.x, t.y, 0)) c = t; }
    if (!c) c = { x: x + 1, y: y + 1 };
    var tipo = B.trilha(c.x, c.y) ? 'bosque-pedrinhas' : escolha(c.y < 20 || rnd() < 0.15 ? MAGICO : COMUM);
    poe(tipo, c.x, c.y, tipo === 'bosque-flores' || tipo === 'bosque-cogumelos' ? { var: { n: sorteio(5) } } : null);
  }

  var COMODO = { id: 'bosque', nome: 'Bosque dos Fantasmas', rect: { x: 1, y: 1, w: 54, h: 40 }, piso: 'bosque-grama', parede: 'bosque-copas' };
  R.registrarInterior({
    id: 'bosque',
    lugar: 'bosque',
    nome: 'Bosque dos Fantasmas',
    entrada: true,
    pacote: 'interior-bosque',
    fundo: 'bosque',
    tamanho: { w: W, h: H },
    saida: SAIDA,
    spawn: SPAWN,
    comodos: [COMODO],
    objetos: objetos,
  });
})();
