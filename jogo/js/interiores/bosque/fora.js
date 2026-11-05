/* Bosque dos Fantasmas: o portal no mapa (Mapa.PREDIOS['portal-bosque'], 1 × 1 tile; docs/contratos/bosque.md).
   Um disco chato no chão, dentro do próprio tile (ela pisa em cima e aparece na frente): aro lilás, redemoinho
   rosa e estrelinhas. O brilho (Mapa.PREDIOS_ANIM['portal-bosque'], só com Animações) pulsa o miolo, gira dois
   brilhinhos no aro e solta faíscas subindo; cores prontas, nada de objeto ou string por quadro. */
(function () {
  var D = window.Reino.Desenho, K = D.K, ret = D.ret, elipse = D.elipse;

  function desenharPortal(ctx, px, py) {
    var cx = px + 8, cy = py + 10;
    ret(ctx, px + 3, py + 14, 10, 1, 'rgba(58,36,70,0.2)');                 // sombrinha de chão, dentro do tile
    elipse(ctx, cx, cy, 8, 5, K);
    elipse(ctx, cx, cy, 7, 4, '#b57cff');                                    // aro lilás
    ret(ctx, px + 3, py + 7, 4, 1, '#dcc4ff'); ret(ctx, px + 2, py + 8, 1, 1, '#dcc4ff');   // luz em cima à esquerda
    ret(ctx, px + 9, py + 13, 4, 1, '#8a5ad8');                              // sombra embaixo à direita
    elipse(ctx, cx, cy, 5, 3, '#6a3fc0');                                    // fundo do redemoinho
    // redemoinho rosa (um braço de cada lado, em espiral)
    ret(ctx, px + 4, py + 10, 3, 1, '#ff9ed2'); ret(ctx, px + 5, py + 11, 3, 1, '#ff9ed2');
    ret(ctx, px + 9, py + 9, 3, 1, '#ff9ed2'); ret(ctx, px + 8, py + 8, 3, 1, '#ff9ed2');
    ret(ctx, px + 11, py + 10, 1, 1, '#ffc8e6'); ret(ctx, px + 4, py + 9, 1, 1, '#ffc8e6');
    elipse(ctx, cx, cy, 2, 1, '#ffd0ea');
    ret(ctx, cx - 1, cy, 2, 1, '#fff4fb');                                   // miolo claro
    // estrelinhas no chão em volta
    ret(ctx, px + 1, py + 5, 1, 1, '#ffe066'); ret(ctx, px + 14, py + 6, 1, 1, '#ffffff');
    ret(ctx, px + 14, py + 14, 1, 1, '#ffe066'); ret(ctx, px + 1, py + 13, 1, 1, '#ffffff');
  }

  var PULSO = ['#fff4fb', '#ffe0f2', '#ffc8e6', '#ffe0f2'];                  // miolo: claro → rosa → claro
  var ORBITA = [[4, 10], [5, 8], [8, 7], [11, 8], [12, 10], [11, 12], [8, 13], [5, 12]];   // no aro, relativo ao tile
  var FAISCA = ['#ffffff', '#ffe066', '#ff9ed2', '#dcc4ff'], RASTRO = '#dcc4ff';
  function animarPortal(ctx, px, py, w, h, t) {
    if (!t) return;
    var i, o, f, x, y;
    ctx.fillStyle = PULSO[Math.floor(t / 260) % 4];                           // miolo pulsando
    ctx.fillRect(px + 7, py + 9, 2, 2);
    o = Math.floor(t / 140) % 8;                                              // dois brilhinhos girando no aro
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(px + ORBITA[o][0], py + ORBITA[o][1], 1, 1);
    ctx.fillRect(px + ORBITA[(o + 4) % 8][0], py + ORBITA[(o + 4) % 8][1], 1, 1);
    for (i = 0; i < 4; i++) {                                                 // faíscas subindo
      f = ((t / 2000) + i * 0.25) % 1;
      x = px + 4 + i * 3 + Math.round(Math.sin(f * 6.3 + i * 1.7) * 1.5);
      y = py + 9 - Math.round(f * 24);
      ctx.fillStyle = f > 0.7 ? RASTRO : FAISCA[i];
      ctx.fillRect(x, y, 1, 1);
      if (f < 0.6) { ctx.fillStyle = RASTRO; ctx.fillRect(x, y + 1, 1, 1); }
    }
  }

  if (window.Mapa && Mapa.PREDIOS) {
    Mapa.PREDIOS['portal-bosque'] = desenharPortal;
    (Mapa.PREDIOS_ANIM = Mapa.PREDIOS_ANIM || {})['portal-bosque'] = animarPortal;
  }
})();
