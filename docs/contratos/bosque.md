# Bosque dos Fantasmas (portal no mapa e combate com perguntas)

<!-- validar-docs: ignorar-arquivo -->
<!-- Onda 0: boa parte dos arquivos e da API abaixo ainda vai ser entregue pelas frentes A a D. Quem integra a
     última frente tira a marca acima e roda node jogo/ferramentas/validar/validar-docs.js. -->

Pedido: `pedidos/2026-11-05-portal-fantasmas.md`; plano: `pedidos/2026-11-05-portal-fantasmas.plano.md`. Um portal
brilhando entre as árvores à direita da Minha Casa leva a um bosque de céu aberto onde ela vence fantasmas fofos
com uma espada; cada fantasma vencido traz uma pergunta. Acertou: 1 XP e 1 estrela. Errar, fechar ou desmaiar não
tira nada.

## Índice
1. Onde está no código · 2. Ids e prefixos · 3. Números · 4. Save · 5. API · 6. Falas e vozes · 7. Fluxo ·
8. Posse de arquivos e provisórios · 9. Testes

## 1. Onde está no código
| Parte | Arquivo |
|---|---|
| números | `Reino.config.fantasmas` em `js/nucleo/config.js` |
| evento | `Reino.EVENTOS.BOSQUE` em `js/nucleo/eventos.js` |
| fator de velocidade | `Jogador.registrarFatorVelocidade(fn)` (`cena-e-motor.md` §10) |
| saída desenhada pelo fundo | `I.FUNDOS[id].saida(ctx, px, py)` (`interiores.md` §3, `fundo`) |
| o portal no mapa | `js/interiores/bosque/lugar.js` (lugar), `fora.js` (desenho), `icones.js` (👻 🗡 🌀) |
| o interior | `js/interiores/bosque/bosque.js`, `fundo.js`, `objetos.js`, `objetos-2.js`, `falas.js` |
| regras e save | `js/sistemas/bosque.js` (`Reino.Bosque`, módulo `'bosque'`, `node: true`) |
| combate e desenho | `js/sistemas/bosque-combate.js` (`Reino.BosqueCombate`, módulo `'bosque-combate'` com `camada`), `bosque-desenho.js` |
| falas do Claude | `js/sistemas/bosque-falas.js` (`Reino.BosqueFalas`, módulo `'bosque-falas'`, `node: true`) |
| telas e HUD | `js/ui/bosque-hud.js`, `bosque-pergunta.js`, `bosque-nivel.js`, `css/ui-bosque.css` |
| móvel por nível | `js/sistemas/casa-moveis.js`, `js/ui/casa-moveis.js` (`casa.md` §12) |

Manifesto: `sistemas/bosque-falas|bosque|bosque-combate|bosque-desenho` logo depois de
`sistemas/et-companheiro-desenho.js`; `ui/bosque-*` depois de `ui/casa-moveis.js`; `css/ui-bosque.css` depois de
`css/ui-casa-moveis.css`; `interiores/bosque/*` depois de `interiores/casa/lugar.js` e antes de `interiores/padrao.js`
(o Bosque é o último prédio: as fotos das outras cenas do e2e não mudam), na ordem `icones`, `fundo`, `falas`,
`objetos`, `objetos-2`, `bosque`, `fora`, `lugar`.

## 2. Ids e prefixos
- Lugar `bosque` ("Bosque dos Fantasmas"), sprite `portal-bosque`, rect 1×1 em (53, 38) (a porta é o próprio tile),
  `caminho: [[50,39],[51,39],[52,39],[53,39]]` (as pedras da casa seguindo para leste), `novidade: { desde:
  '2026-11-05', interior: 'bosque' }`, menu 👻.
- Interior `bosque` (`lugar: 'bosque'`, `entrada: true`, `pacote: 'interior-bosque'`, `fundo: 'bosque'`): 56 × 44
  tiles, um cômodo `{ x: 1, y: 1, w: 54, h: 40 }`, saída (28, 40) (o portal de volta), spawn (28, 39).
- Piso `bosque-grama`, parede `bosque-copas`, objetos `bosque-<nome>`.
- Fantasmas: tipos `facil` (lilás), `medio` (azul-turquesa), `dificil` (rosa-vinho com coroa); id `f<n>`.
- Ocupação da cena: `'bosque-desmaio'`. Chave do móvel por nível: `'bosque:' + n`.
- Zonas (fileiras do interior, em `config.fantasmas.zonas`): fáceis embaixo, perto do spawn; difíceis em cima.
  Zona segura de `zonaSegura` tiles em volta do spawn: sem fantasma (e o e2e não vê fantasma no spawn).

## 3. Números
Todos em `Reino.config.fantasmas` (cada um comentado lá): acertos por nível, nível máximo, estrelas por acerto, tipos
de pergunta, vida/dano/velocidade do jogador por ponto, vida/força/velocidade de cada tipo de fantasma, quantos de
cada, zonas, zona segura, visão, coleira, raio do toque e os tempos. Nenhum número desses fica no código.

## 4. Save (`save-e-mescla.md` §11)
- `bosque: { acertos, espada, vencidos }`, `mesclar: 'contadores'` (`espada` = 0 ou 1).
- `bosquePontos: { '<nível>': { h: 'forca'|'vida'|'velocidade', em } }`, `mesclar: 'carimbo'`.
- Os dois: `novoCiclo: 'mantem'`, `copiaSeguranca: true`. Registrados em `sistemas/bosque.js`.
- Derivados (nunca guardados): nível = `min(nivelMax, 1 + floor(acertos / acertosPorNivel))`; pontos = escolhas
  válidas com nível ≤ o atual; pendentes = níveis 2..atual sem escolha.
- Móvel por nível: no `casaMoveis`, chave `bosque:<n>` (`casa.md` §12). Sem casa, fica pendente e aparece quando ela
  ganhar a casa.

## 5. API
```
Reino.Bosque (sistemas/bosque.js)
  acertos() nivel() xp() → { n, de, maximo }       temEspada() ganharEspada() → bool (true só na 1ª vez)
  pontos() → { forca, vida, velocidade }  pontosPendentes() → [n]  porPonto(n, 'forca'|'vida'|'velocidade') → bool
  dano() vidaMax() fatorVelocidade()               pergunta() → { materia, sala, desafio } | null
  acertou(materiaId) → { estrelas, nivel, subiu: n | null }   errou(materiaId)   chaveMovel(n) → 'bosque:' + n
Reino.BosqueCombate (sistemas/bosque-combate.js)
  ativo() vida() → { n, max }  atacar() → bool  fantasmas() → [{ id, tipo, x, y, vida, max, estado }]
  devolver(id) reiniciar()  passo(estado, dt, jogador) (puro, testável no Node)
Reino.EVENTOS.BOSQUE  carga { tipo: 'vida' | 'golpe' | 'vencido' (+ id, tipo do fantasma) | 'desmaio' | 'acerto' | 'ponto' }
Reino.UI (ui/bosque-*.js)
  telaEspadaBosque() → P   perguntaFantasma(f) → P<'certo'|'errado'|'depois'>   subirNivelBosque(n) → P   telaBosque()
Jogador.registrarFatorVelocidade(fn)   // Reino.Bosque registra fn = no 'bosque' ? fatorVelocidade() : 1
I.FUNDOS.bosque = { cor, desenhar(ctx, w, h), saida(ctx, px, py) }   // saida = o portal de volta
```
- Pergunta (pedido do Leandro, 05/11): sorteio UNIFORME entre todas as perguntas do bimestre em curso
  (`Reino.Bimestres.atual`: só as matérias desse bimestre e não arquivadas), valendo sala feita ou não. Cada pergunta
  tem a mesma chance: não se sorteia a matéria e depois a sala. Só tipos com resposta conferível
  (`config.fantasmas.perguntaTipos`: `escolha`, `vf`, `varias`; nunca `livre`). Sem fila e sem evitar repetição.
  Sorteio pela chave (`U.sortear(lista, 'bosque:pergunta')`), para o modo congelado.
- Acerto: `P.ganharEstrelas(estrelasPorAcerto)`, `P.salvar()`, `Aura.contar([true], materia)`. Erro: só
  `Aura.contar([false], materia)`. Uma tentativa por fantasma; fechar a pergunta = erro.
- Combate: a simulação avança em `camada.itensDesenho` (o laço não tem `atualizar`); congela com
  `Reino.Cena.bloqueado()` ou tela aberta; `dt` do `t`, no máximo 50 ms; sorteios com `Reino.Desenho.rng(semente)`.
- Ataque: botão da espada (`UI.registrarBotaoHud`, redondo, embaixo à direita), Espaço ou Enter só quando: cena
  `bosque`, não bloqueada, sem tela, foco fora de controle e sem `alvoPerto`. Chip e botão escondidos fora do Bosque.

## 6. Falas e vozes
- Claude: `Reino.BosqueFalas` (`sistemas/bosque-falas.js`), voz `claude`, pacote `interior-bosque`
  (`som-musica-e-voz.md` §4). Chaves: `espada`, `vencido`, `acerto` (uma das duas, sorteada), `erro`, `nivel`,
  `ponto.forca|vida|velocidade`, `semCasa`, `desmaio`. Nada de número na fala.
- Objetos do Bosque: `interiores/bosque/falas.js` (`Reino.falasDoPredio('bosque', …)`), mesmo pacote.
- Só na tela (não falado): "Toque na espada, ou aperte Espaço, para atacar."

## 7. Fluxo
1. Entrar: pisar ou tocar o portal → íris → interior `bosque`. Ao fim da íris, se `!Bosque.temEspada()`, abre
   `UI.telaEspadaBosque()` e `ganharEspada()`; nunca no modo congelado.
2. Fantasma vencido: o combate emite `BOSQUE { tipo: 'vencido', id, tipo }` → a UI abre `perguntaFantasma`, chama
   `acertou`/`errou` e depois `BosqueCombate.devolver(id)` (ele volta depois de `voltaMs`).
3. Subiu de nível: `subirNivelBosque(n)` (3 cartões; "Depois"/Esc deixa pendente); depois, se `Casa.ganhou()`,
   `UI.escolherMovelCasa(chaveMovel(n))`, senão o Claude fala `semCasa`.
4. Desmaio (vida 0): `Cena.ocupar('bosque-desmaio')` + estrelinhas; o Claude fala `desmaio`;
   `Cena.irPara('bosque', spawn, { x: 0, y: -1 })`; `reiniciar()` (vida cheia). Nada se perde.
5. Sair: o portal de volta (saída) leva ao mapa, em (53, 39), ao lado do portal.

## 8. Posse de arquivos e provisórios
| Frente | Arquivos |
|---|---|
| 0 (contrato) | `config.js` (bloco), `eventos.js` (`BOSQUE`), `jogador.js` (fator), `interiores-estatico.js` (gancho da saída), `bosque/lugar.js`, `sistemas/bosque-falas.js`, este contrato |
| A — portal no mapa e ícones | `interiores/bosque/fora.js`, `interiores/bosque/icones.js` |
| B — cenário | `interiores/bosque/bosque.js`, `fundo.js`, `objetos.js`, `objetos-2.js`, `falas.js` |
| C1 — regras, save, móvel por nível | `sistemas/bosque.js`, `sistemas/casa-moveis.js`, `ui/casa-moveis.js` |
| C2 — combate e desenho | `sistemas/bosque-combate.js`, `sistemas/bosque-desenho.js` |
| D — telas e HUD (depois de C1) | `ui/bosque-hud.js`, `ui/bosque-pergunta.js`, `ui/bosque-nivel.js`, `css/ui-bosque.css` |

Provisórios da onda 0 (cada dono reescreve o arquivo inteiro):
- `bosque/fora.js`: um disco rosa e lilás chato (sem ele o mapa desenharia a torre de reserva). Dono: A.
- `bosque/icones.js`: só o 👻 (o validador de conteúdo exige desenho para o emoji do menu). Dono: A.
- `bosque/bosque.js`: esqueleto válido (piso `palha` e parede `madeira` com paleta verde, objetos emprestados de
  outros prédios, o chão inteiro como corredor e um `I.FUNDOS.bosque` provisório com `saida`, criado só se ainda não
  existir). Dono: B, que tira tudo isso (o fundo vai para `fundo.js`).

## 9. Testes
- `npm run validar` (interiores, conteúdo, ícones), `npm run unidade -- --so 'bosque'`, `npm run ver -- --ir bosque`.
- e2e: `--esperado 'interior-bosque|comodo-bosque-|tela-lugares|^dados/(falas|mapa|interiores|loja|save-estado-novo|save-mescla|npcs-status)\.json$|^vozes\.json$'`.
