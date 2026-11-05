/* Bosque dos Fantasmas: o interior de céu aberto (lugar 'bosque'; docs/contratos/bosque.md).
   ESQUELETO da onda 0: só o mínimo que o validar-interiores aceita (um cômodo de grama, objetos emprestados de outros
   prédios, o cômodo inteiro como corredor e um fundo provisório). A frente B reescreve este arquivo (fundo.js com
   I.FUNDOS.bosque, piso 'bosque-grama', parede 'bosque-copas', objetos próprios e o layout por semente).
   Fixos (contrato): id 'bosque', 56 × 44 tiles, cômodo { x: 1, y: 1, w: 54, h: 40 }, saída (28, 40), spawn (28, 39),
   fundo 'bosque' com `saida(ctx, px, py)` (o portal de volta), pacote 'interior-bosque'. */
(function () {
  var R = window.Reino, I = R.Interiores, D = R.Desenho, K = D.K;
  var GRAMA = '#8fc85a', GRAMA2 = '#76b04a';

  // fundo provisório: grama em volta do cômodo e o portal de volta no lugar do capacho (a frente B refaz em fundo.js)
  if (!I.FUNDOS.bosque) I.FUNDOS.bosque = {
    cor: GRAMA,
    desenhar: function (ctx, w, h) { D.ret(ctx, 0, 0, w, h, GRAMA); },
    saida: function (ctx, px, py) {
      D.elipse(ctx, px + 8, py + 9, 8, 5, K);
      D.elipse(ctx, px + 8, py + 9, 7, 4, '#b57cff');
      D.elipse(ctx, px + 8, py + 9, 5, 3, '#ff9ed2');
      D.elipse(ctx, px + 8, py + 9, 2, 1, '#fff4fb');
    },
  };

  var COMODO = { id: 'bosque', nome: 'Bosque dos Fantasmas', rect: { x: 1, y: 1, w: 54, h: 40 },
    piso: 'palha', parede: 'madeira', paleta: { piso: GRAMA, piso2: GRAMA2, parede: '#4f8a3c', parede2: '#3f7330' } };
  R.registrarInterior({
    id: 'bosque',
    lugar: 'bosque',
    nome: 'Bosque dos Fantasmas',
    entrada: true,
    pacote: 'interior-bosque',
    fundo: 'bosque',
    tamanho: { w: 56, h: 44 },
    saida: { x: 28, y: 40 },
    spawn: { x: 28, y: 39 },
    comodos: [COMODO],
    // esqueleto: o chão todo é passagem (sem o critério das janelas 3×3 vazias); a frente B tira
    corredores: [{ x: 1, y: 3, w: 54, h: 38 }],
    objetos: [
      { tipo: 'placa-chao', x: 25, y: 36, nome: 'Placa',
        fala: ['{Bem-vinda|Bem-vindo} ao bosque!', 'Os fantasmas daqui são fofos.', 'Vença e responda às perguntas!'] },
      { tipo: 'portugues-arvore', x: 12, y: 30, nome: 'Árvore velha', fala: ['Esta árvore é muito velhinha.', 'Ela já viu muitos fantasmas.'] },
      { tipo: 'loja-cogumelo', x: 40, y: 22, nome: 'Cogumelo', fala: ['Um cogumelo que brilha!', 'Ele ilumina o caminho.'] },
      { tipo: 'portugues-poste', x: 33, y: 34, nome: 'Lanterna', fala: ['Uma lanterna das fadas.', 'A luz dela nunca se apaga.'] },
      { tipo: 'portugues-arvore', x: 6, y: 8 }, { tipo: 'portugues-arvore', x: 48, y: 10 }, { tipo: 'planta-alta', x: 20, y: 6 },
      { tipo: 'flores', x: 16, y: 34 }, { tipo: 'feira-flor', x: 44, y: 32 }, { tipo: 'lab-cogumelo', x: 9, y: 18 },
      { tipo: 'lab-pedras', x: 30, y: 12 }, { tipo: 'lab-pedra', x: 50, y: 26 }, { tipo: 'lab-flores', x: 22, y: 20 },
      { tipo: 'portugues-canteiro-flores', x: 4, y: 36 }, { tipo: 'lua-seixos', x: 36, y: 8 }, { tipo: 'lua-pedra', x: 14, y: 12 },
      { tipo: 'portugues-banco-praca', x: 46, y: 37 }, { tipo: 'banco', x: 3, y: 26 },
    ],
  });
})();
