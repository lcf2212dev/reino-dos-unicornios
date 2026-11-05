/* Bosque dos Fantasmas: o portal no mapa (Mapa.PREDIOS['portal-bosque'], 1 × 1 tile).
   PROVISÓRIO da onda 0 (docs/contratos/bosque.md §8): um disco rosa e lilás chato no chão, só para o mapa não cair
   no desenho da torre. A frente A reescreve este arquivo (desenho parado + brilho em Mapa.PREDIOS_ANIM). */
(function () {
  var D = window.Reino.Desenho, K = D.K;
  function desenharPortal(ctx, px, py) {
    var cx = px + 8, cy = py + 10;
    D.elipse(ctx, cx, cy, 8, 5, K);
    D.elipse(ctx, cx, cy, 7, 4, '#b57cff');
    D.elipse(ctx, cx, cy, 5, 3, '#ff9ed2');
    D.elipse(ctx, cx, cy, 2, 1, '#fff4fb');
  }
  if (window.Mapa && Mapa.PREDIOS) Mapa.PREDIOS['portal-bosque'] = desenharPortal;
})();
