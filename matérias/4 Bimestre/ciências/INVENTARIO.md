# INVENTÁRIO — Ciências, 4º bimestre (2º ano)

Checklist de cobertura do trabalho no jogo (docs/contratos/quarto-bimestre.md §6): uma seção por página impressa,
na ordem da numeração impressa de cada livro (o PDF pode ter pares de páginas trocados; o índice do PDF fica ao lado).
Fontes, nesta pasta: `ciências-4-bimestre-exercicios.pdf` e `ciências-4-bimestre.pdf` (o de "exercicios" é o Livro de Atividades).
IDs: `APR-<pág>-q<n>` (Aprendizagem) e `ATI-<pág>-q<n>` (Atividades); questão sem número: `qA`, `qB`…

Regra de leitura: o que está escrito à mão é da Mariana e nunca é gabarito; o gabarito é do livro ou resolvido.

Conferência automática com o jogo: `node jogo/ferramentas/validar/cobertura-4bim.js ciencias4 --tabela`.

## Partes

- Livro de Aprendizagem — sumário e Capítulo 10 "Conhecendo as plantas" (pp. 2 a 12)
- Livro de Aprendizagem — Capítulo 11 "As partes das plantas" (pp. 13 a 23)
- Livro de Aprendizagem — Capítulo 12 "As plantas se relacionam" (pp. 24 a 32)
- Livro de Atividades — Capítulo 10 "Conhecendo as plantas" (pp. 1 a 4)
- Livro de Atividades — Capítulo 11 "As partes das plantas" (pp. 5 a 8)
- Livro de Atividades — Capítulo 12 "As plantas se relacionam" (pp. 9 a 12)

# Livro de Aprendizagem — sumário e Capítulo 10 "Conhecendo as plantas" (pp. 2 a 12)
# Livro de Aprendizagem — Capítulo 11 "As partes das plantas" (pp. 13 a 23)
# Livro de Aprendizagem — Capítulo 12 "As plantas se relacionam" (pp. 24 a 32)
Fonte: `ciências-4-bimestre.pdf` (Livro de Aprendizagem de Ciências, 2º ano, Volume 4), índices do PDF 01 a 31.
O PDF não tem capa: começa no sumário (sem número impresso, tratado como p. 2 implícita, porque a p. 3 vem logo
depois). Páginas lidas nas imagens de 110 dpi; trechos claros demais (pp. 15, 18, 26, 28, 29) em 220 dpi
(`/tmp/reino-testes/inv/recortes/ciencias4/hi13-13.jpg`, `hi18-18.jpg`, `hi25-25.jpg`, `hi27-27.jpg`,
`hi28-28.jpg` e recortes `p15-baixo.jpg`, `p18-baixo.jpg`, `p26-meio.jpg`, `p26-baixo.jpg`, `p28-grade.jpg`,
`p29-semente.jpg`). Ordem abaixo = número impresso.

Regra de leitura: o que está escrito, colado ou pintado à mão é da Mariana e nunca é gabarito; o gabarito é resolvido.

Mapa índice do PDF → página impressa (pares trocados em negrito):
| PDF | impressa | PDF | impressa | PDF | impressa |
|---|---|---|---|---|---|
| 01 | sumário (sem nº) | 12 | 12 | 23 | **25** |
| 02 | 3 | 13 | **15** | 24 | **24** |
| 03 | **5** | 14 | **14** | 25 | **26** |
| 04 | **4** | 15 | **17** | 26 | **27** |
| 05 | **7** | 16 | **16** | 27 | **29** |
| 06 | **6** | 17 | **19** | 28 | **28** |
| 07 | 8 | 18 | **18** | 29 | **31** |
| 08 | 9 | 19 | **21** | 30 | **30** |
| 09 | **11** | 20 | **20** | 31 | 32 |
| 10 | 10 | 21 | 23 | | |
| 11 | 13 | 22 | 22 | | |

Obs.: os pares trocados não são sempre vizinhos de índice (ex.: PDF 09 = p. 11, PDF 10 = p. 10, PDF 11 = p. 13,
PDF 12 = p. 12). Todas as impressas 3 a 32 estão presentes, sem falta nem repetição.

---

## APR p. 2 (PDF 01, sumário sem número) — sem capítulo — Sumário
Estado: ok (sem número impresso; tratada como p. 2 implícita)
### Conteúdo
- Placa de papelão: "SUMÁRIO".
- "CAPÍTULO 10 – CONHECENDO AS PLANTAS........ 3"
- "CAPÍTULO 11 – AS PARTES DAS PLANTAS............ 13"
- "CAPÍTULO 12 – AS PLANTAS SE RELACIONAM.... 24"
- Decorativa: robozinho de sucata sobre a placa, engrenagens, placa de circuito, canos e ventilador em traço azul.
### Questões
- (nenhuma)

---

## APR p. 3 (PDF 02) — Cap. 10 "Conhecendo as plantas" — Abertura do capítulo / CONVERSA VAI...
Estado: ok
### Conteúdo
- Selo: "CAPÍTULO 10". Título: "CONHECENDO AS PLANTAS".
- Caixa com QR code: "ESCOLA DIGITAL — ACESSE O QR CODE E ASSISTA À VIDEOAULA DO CAPÍTULO."
- Foto grande numa moldura de papelão (TV), legenda: "Jardim Botânico de Brasília." Mostra só plantas: ciprestes altos e finos, uma araucária, palmeiras, cicas (folhas em leque, baixas), gramado, chafariz e lago ao fundo. Nenhum animal visível.
- Box "CONVERSA VAI..." (ícone de avião de papel).
- Rodapé: "3".
### Questões
- **APR-03-qA**
  - Enunciado: "Quais seres vivos estão representados na imagem?"
  - Formato original: oral/conversa
  - Gabarito: plantas (árvores como ciprestes, araucária e palmeiras, plantas baixas como as cicas, e a grama).
  - Interação proposta no jogo: escolha ("Plantas" / "Animais" / "Pessoas"), figura = a foto do Jardim Botânico.
- **APR-03-qB**
  - Enunciado: "Explique, com suas palavras, o que são plantas."
  - Formato original: oral/conversa
  - Gabarito: aberta — plantas são seres vivos: nascem, crescem, se reproduzem e morrem; precisam de água, luz do sol, ar e nutrientes; produzem o próprio alimento.
  - Interação proposta no jogo: vfLista (frases sobre plantas: "são seres vivos" V, "crescem" V, "precisam de água" V, "andam de um lugar para outro" F).

## APR p. 4 (PDF 04) — Cap. 10 "Conhecendo as plantas" — CONVERSA VEM...
Estado: ok
### Conteúdo
- Box "CONVERSA VEM..." (ícone de avião de papel).
- Texto: "Você já reparou como as plantas crescem em diferentes lugares? Algumas vivem em jardins, outras em vasos dentro de casa, e muitas fazem parte de grandes florestas. O que todas essas plantas têm em comum?"
- Rodapé: "4 QUATRO" · "2º ANO | VOLUME 4 | CAPÍTULO 10"
### Questões
- **APR-04-qA**
  - Enunciado: "Assinale os elementos que as plantas utilizam na natureza."
  - Itens: ☐ Água. ☐ Ar. ☐ Solo. ☐ Luz do sol.
  - Formato original: marcar X (várias)
  - Gabarito: todos — Água, Ar, Solo e Luz do sol.
  - Interação proposta no jogo: varias (com 1 ou 2 distratores do jogo, ex.: "Chocolate", "Televisão").
- **APR-04-qB**
  - Enunciado: "O ar é importante para as plantas. Por quê?"
  - Itens: 2 linhas.
  - Formato original: resposta escrita
  - Gabarito: porque do ar as plantas tiram o gás carbônico, que usam para fazer a fotossíntese (produzir o próprio alimento). (Também vale: elas precisam do ar para viver/respirar.)
  - Interação proposta no jogo: escolha (motivo certo entre 3) ou escrever (chaves: gás carbônico / alimento / fotossíntese / respirar).
- **APR-04-qC**
  - Enunciado: "Desenhe, no espaço a seguir, uma planta que você conhece. Inclua no desenho os elementos de que a planta precisa para crescer."
  - Itens: quadro grande em branco.
  - Formato original: desenho
  - Gabarito: aberta — uma planta com sol, água (chuva/regador), solo/terra (e ar).
  - Interação proposta no jogo: desenho (guardar: true).

## APR p. 5 (PDF 03) — Cap. 10 "Conhecendo as plantas" — AS PLANTAS PRECISAM DE ÁGUA E LUZ DO SOL
Estado: ok
### Conteúdo
- Título: "AS PLANTAS PRECISAM DE ÁGUA E LUZ DO SOL"
- Texto: "Assim como os animais, as plantas formam um grupo de seres vivos bastante diverso. Há plantas aquáticas, como a vitória-régia, e plantas terrestres, que podem viver em ambientes secos, como o cacto."
- "Além disso, existem plantas muito pequenas, como os musgos, e plantas muito grandes, como o angelim-vermelho da Amazônia. Toda essa diversidade faz com que as plantas sejam encontradas em diferentes ambientes na natureza."
- Fotos e legendas:
  - "Vitória-régia, planta aquática típica da Amazônia." (folhas redondas e grandes boiando)
  - "Cacto, planta adaptada aos ambientes secos." (cacto alto com braços, céu azul)
  - "Musgo, planta encontrada em ambientes úmidos." (tapete verde baixinho)
  - "Angelim-vermelho, árvore encontrada na Amazônia, que pode alcançar mais de 80 metros de altura, o que corresponde a um prédio de 30 andares." (tronco enorme visto de baixo)
- Rodapé: "CIÊNCIAS" · "CINCO 5"
### Questões
- (nenhuma)

## APR p. 6 (PDF 06) — Cap. 10 "Conhecendo as plantas" — Fotossíntese (esquema)
Estado: ok (riscos de lápis da criança atravessam o topo e o esquema, sem cobrir palavra impressa)
### Conteúdo
- Selo: "AQUI TEM CONTEÚDO DIGITAL".
- Quadro verde: "Todas as plantas precisam de água, luz do sol, ar e nutrientes para viver."
- Box "GLOSSÁRIO": "**Nutrientes**: são substâncias essenciais para o desenvolvimento dos seres vivos. No caso das plantas, os nutrientes geralmente são obtidos do solo."
- Texto: "As plantas produzem o seu próprio alimento por meio de um processo chamado de **fotossíntese**. Acompanhe como ele acontece."
- Esquema (árvore com sol, setas e raízes no solo), seis etiquetas:
  - "1. Gás carbônico" — "As plantas absorvem o **gás carbônico** que está presente no ar, principalmente pelas folhas."
  - "2. Água e nutrientes" — "Por meio das raízes, as plantas absorvem **água** e **nutrientes** do solo."
  - "3. Luz solar" — "A água, o gás carbônico e os nutrientes, na presença de **luz solar**, são transformados em **açúcares** e **gás oxigênio**."
  - "4. Açúcares" — "Os **açúcares** são a fonte de energia para a planta."
  - "5. Gás oxigênio" — "O **gás oxigênio** é liberado para o ambiente e será utilizado para a respiração dos seres vivos."
  - "6. Vapor de água" — "As plantas também liberam **vapor de água**, que mantém o ar úmido e contribui para a formação das chuvas."
- Legenda: "Esquema representando a fotossíntese e os elementos de que a planta precisa para viver."
- Faixa: "Acesse o QR Code para saber mais sobre a fotossíntese." · QR code com legenda "Fotossíntese."
- Rodapé: "6 SEIS" · "2º ANO | VOLUME 4 | CAPÍTULO 10"
### Questões
- (nenhuma)

## APR p. 7 (PDF 05) — Cap. 10 "Conhecendo as plantas" — Importância das plantas
Estado: ok
### Conteúdo
- Quadro com tachinha: "As plantas são importantes para muitos seres vivos, porque oferecem a eles alimento, abrigo e proteção."
- Texto: "Árvores grandes podem abrigar ninhos de aves e esconder pequenos animais. Já plantas menores, como arbustos, oferecem sombra e proteção contra o calor para alguns animais."
- Fotos: ave num ninho com filhotes num galho; gato branco escondido embaixo de um arbusto. Legenda: "Algumas aves constroem seus ninhos nas árvores, enquanto pequenos arbustos podem servir de sombra e abrigo para animais."
- "As plantas ajudam a manter o equilíbrio da natureza. Elas servem como alimento para muitos animais e são usadas na fabricação de muitos produtos utilizados pelos seres humanos."
- "A madeira das árvores pode virar papel, móveis ou ser usada na construção de casas. O algodão é usado para fazer roupas. Além disso, muitas plantas são usadas para fabricar medicamentos e tratar doenças."
- Rodapé: "CIÊNCIAS" · "SETE 7"
### Questões
- (nenhuma)

## APR p. 8 (PDF 07) — Cap. 10 "Conhecendo as plantas" — ORGANIZANDO O CONHECIMENTO
Estado: ok (página com aba de recorte; as palavras coladas nos quadros foram coladas pela criança e não são gabarito; na foto aparece, por baixo, a borda da p. 6)
### Conteúdo
- Box "ORGANIZANDO O CONHECIMENTO" (ícone de lápis).
- Imagem: planta jovem com raízes no solo; sol com setas laranja chegando às folhas; seta vermelha subindo do ar para uma folha; seta azul saindo das folhas para o céu; seta branca subindo da água do solo para as raízes; cinco quadros em branco para colar palavras (ao lado do sol, da seta azul, no meio das folhas, da seta vermelha e da seta da água).
- Crédito vertical: "Composição gerada por Adobe Firefly, Scarlet Anderson"
- Rodapé: "8 OITO" · "2º ANO | VOLUME 4 | CAPÍTULO 10"
### Questões
- **APR-08-q1**
  - Enunciado: "Observe a imagem a seguir, que mostra elementos usados e produzidos na fotossíntese. Depois, cole as palavras da aba de recorte nos locais corretos para completar a imagem."
  - Itens: 5 quadros na imagem; palavras da aba: LUZ DO SOL, GÁS OXIGÊNIO, AÇÚCARES, GÁS CARBÔNICO, ÁGUA.
  - Formato original: recortar e colar (rótulos numa imagem)
  - Gabarito (resolvido pelas setas): junto ao sol e às setas laranja → LUZ DO SOL; seta azul saindo das folhas para o ar → GÁS OXIGÊNIO; dentro da planta, nas folhas → AÇÚCARES; seta vermelha entrando na folha → GÁS CARBÔNICO; seta que sobe do solo para a raiz → ÁGUA.
  - Interação proposta no jogo: ligar (cada parte da imagem/seta → palavra) ou completar (5 lacunas com banco das 5 palavras). adaptacao: recortar e colar virou tocar.

## APR p. 9 (PDF 08) — Cap. 10 "Conhecendo as plantas" — SABERES EM AÇÃO (Etapas 1 e 2)
Estado: ok (datas e frases da tabela escritas à mão pela criança, ignoradas; um risco de caneta atravessa a página)
### Conteúdo
- Box "SABERES EM AÇÃO" (ícone de caixa de ferramentas), em prancheta.
- "Agora, você e seus colegas vão investigar como as plantas reagem à luz do sol. Para isso, formem grupos e sigam as instruções a seguir."
- "ETAPA 1 – Preparando o experimento"
  1. "Levem dois copos plásticos ou vasos pequenos e algumas sementes para a sala de aula no dia combinado com o professor."
  2. "Plantem as sementes nos dois recipientes, preenchendo-os com terra até a metade e cobrindo as sementes."
  3. "Escolham dois locais diferentes para deixar os recipientes. Um recipiente deve ficar em local ensolarado e o outro deve ficar em local escuro."
  4. (ícone de balão) "Conversem com os colegas: o que vocês acham que acontecerá com as sementes?"
- "ETAPA 2 – Observação"
  1. "Após uma semana do plantio das sementes, inicie com o grupo a observação diária das plantas que nasceram."
  2. "Registrem, juntos, as observações sobre as plantas que nasceram em cada recipiente na tabela a seguir."
- Tabela: colunas "PLANTA DO RECIPIENTE COLOCADO EM LOCAL ENSOLARADO" e "PLANTA DO RECIPIENTE COLOCADO EM LOCAL ESCURO"; cinco linhas "DATA: ___/___".
- Rodapé: "CIÊNCIAS" · "NOVE 9"
### Questões
- **APR-09-q4**
  - Enunciado: "Conversem com os colegas: o que vocês acham que acontecerá com as sementes?"
  - Formato original: oral/conversa (previsão)
  - Gabarito: aberta (hipótese). Esperado: a semente no sol cresce mais e fica verde; a do escuro cresce fraca, fina e amarelada (ou nem cresce).
  - Interação proposta no jogo: escolha ("A do sol vai crescer mais verde" / "A do escuro vai crescer mais" / "As duas vão ficar iguais"), explica com o resultado.
- **APR-09-q2**
  - Enunciado: "Registrem, juntos, as observações sobre as plantas que nasceram em cada recipiente na tabela a seguir."
  - Itens: tabela de 2 colunas (ensolarado / escuro) × 5 datas.
  - Formato original: tabela (registro de experimento)
  - Gabarito: aberta (observação real). Esperado: ensolarado — cresce, fica verde e firme; escuro — fica fina, comprida, amarelada/murcha.
  - Interação proposta no jogo: separar (frases "Fica bem verde", "Cresce forte", "Fica amarelada", "Fica fraquinha" → Local ensolarado / Local escuro). adaptacao: experimento real virou classificar o resultado esperado.

## APR p. 10 (PDF 10) — Cap. 10 "Conhecendo as plantas" — SABERES EM AÇÃO (Etapas 3 e 4)
Estado: ok (data, desenhos "RIP"/"FLOR" e X nas caixas são da criança, ignorados)
### Conteúdo
- "ETAPA 3 – Observando os resultados"
  1. (balão) "Converse com os colegas: o que vocês imaginaram no início do experimento aconteceu?"
  2. "Desenhe, no espaço a seguir, como estão as duas plantas ao final do experimento." · "DATA: ___/___" · dois quadros: "PLANTA DO RECIPIENTE COLOCADO EM LOCAL ENSOLARADO" / "PLANTA DO RECIPIENTE COLOCADO EM LOCAL ESCURO".
  3. "Responda, com o grupo, às perguntas a seguir." (itens a, b, c)
- "ETAPA 4 – Compartilhando resultados"
  1. "Junto ao grupo, apresentem suas observações para a turma. Expliquem o que aconteceu com as plantas e como a luz influenciou o crescimento delas."
- Rodapé: "10 DEZ" · "2º ANO | VOLUME 4 | CAPÍTULO 10"
### Questões
- **APR-10-q1**
  - Enunciado: "Converse com os colegas: o que vocês imaginaram no início do experimento aconteceu?"
  - Formato original: oral/conversa
  - Gabarito: aberta (comparar a previsão com o resultado).
  - Interação proposta no jogo: leitura (soLeitura na carta da p. 10).
- **APR-10-q2**
  - Enunciado: "Desenhe, no espaço a seguir, como estão as duas plantas ao final do experimento."
  - Formato original: desenho (dois quadros)
  - Gabarito: aberta — planta do sol maior e verde; planta do escuro fina, amarelada ou murcha.
  - Interação proposta no jogo: desenho (guardar: true).
- **APR-10-q3a**
  - Enunciado: "Qual foi a planta que mais cresceu?"
  - Itens: ☐ Planta colocada em local ensolarado. ☐ Planta colocada em local escuro.
  - Formato original: marcar X (uma)
  - Gabarito: Planta colocada em local ensolarado. (Obs.: no escuro a planta pode esticar e ficar comprida e fina; o esperado pelo livro, porém, é o sol.)
  - Interação proposta no jogo: escolha.
- **APR-10-q3b**
  - Enunciado: "Qual foi a planta que ficou mais verde?"
  - Itens: ☐ Planta colocada em local ensolarado. ☐ Planta colocada em local escuro.
  - Formato original: marcar X (uma)
  - Gabarito: Planta colocada em local ensolarado.
  - Interação proposta no jogo: escolha.
- **APR-10-q3c**
  - Enunciado: "Por que vocês acham que isso aconteceu?"
  - Formato original: oral/conversa
  - Gabarito: porque a planta precisa da luz do sol para fazer fotossíntese (produzir alimento) e ficar verde; no escuro ela não consegue.
  - Interação proposta no jogo: escolha (motivo certo entre 3).
- **APR-10-qA**
  - Enunciado: "Junto ao grupo, apresentem suas observações para a turma. Expliquem o que aconteceu com as plantas e como a luz influenciou o crescimento delas."
  - Formato original: oral (apresentação; item "1." da Etapa 4, sem id numérico para não repetir o q1 da Etapa 3)
  - Gabarito: aberta — a luz ajudou a planta a crescer e ficar verde.
  - Interação proposta no jogo: leitura (soLeitura na carta da p. 10).

## APR p. 11 (PDF 09) — Cap. 10 "Conhecendo as plantas" — TESTANDO AS IDEIAS (q1 e q2)
Estado: ok (respostas escritas à mão e X nas caixas são da criança, ignorados; um risco de caneta atravessa a q1c)
### Conteúdo
- Box "TESTANDO AS IDEIAS" (ícone de cata-vento).
- Tirinha de Armandinho, 3 quadros: (1) Armandinho e o sapinho diante de uma planta murcha num vaso; alguém pergunta "VIU COMO A PLANTINHA ESTÁ MURCHANDO?" e ele responde "SIM..."; (2) Armandinho, ao lado das pernas do pai: "VOU PEGAR UM POUCO DE ÁGUA PRA ELA!..." — pai: "BOA!"; (3) Armandinho olhando para cima, para o pai: "...E ACHO QUE VOU TRAZER UM POUCO PRO SENHOR TAMBÉM..."
- Fonte: "BECK, Alexandre. *Tirinha de Armandinho*. 2017."
- Foto da q2: macaquinho (macaco-de-cheiro) agarrado no tronco de uma árvore, entre folhas.
- Rodapé: "CIÊNCIAS" · "ONZE 11"
### Questões
- **APR-11-q1a**
  - Enunciado: "Leia a tirinha a seguir. Depois, responda às questões. a) Por que a planta está murcha?"
  - Itens: 2 linhas.
  - Formato original: resposta escrita
  - Gabarito: porque está sem água (falta de água).
  - Interação proposta no jogo: escolha (apoio = a tirinha) ou digitar ("Por falta de ____" → água).
- **APR-11-q1b**
  - Enunciado: "Por que Armandinho resolveu levar um pouco de água para seu pai? Converse com os colegas e o professor."
  - Formato original: oral/conversa
  - Gabarito: aberta — porque o pai também parecia "murcho" (cansado, com sede); pessoas, como as plantas, são seres vivos e precisam de água. (Humor da tirinha.)
  - Interação proposta no jogo: escolha ("Porque o pai também é um ser vivo e precisa de água" / "Porque o pai é uma planta" / "Porque a água era do pai").
- **APR-11-q1c**
  - Enunciado: "Assinale todas as alternativas corretas sobre a planta de Armandinho."
  - Itens: ☐ Ela precisa de ar, água e luz do sol para fazer fotossíntese. ☐ Ela sobrevive mesmo se não tiver água e luz do sol. ☐ Ela libera gás oxigênio no ar. ☐ Ela absorve nutrientes e água da terra que está no vaso.
  - Formato original: marcar X (várias)
  - Gabarito: 1ª, 3ª e 4ª (a 2ª é falsa).
  - Interação proposta no jogo: varias.
- **APR-11-q2**
  - Enunciado: "Observe a imagem e descreva a importância das plantas para a sobrevivência dos animais."
  - Itens: linhas ao lado da foto do macaco na árvore.
  - Formato original: resposta escrita
  - Gabarito: as plantas dão alimento (folhas, frutos), abrigo e proteção aos animais; o macaco vive na árvore e come seus frutos; sem plantas os animais não sobreviveriam.
  - Interação proposta no jogo: escrever (chaves: [alimento, comida, comer], [abrigo, casa, proteção, morar]; modelo: "As plantas dão alimento, abrigo e proteção aos animais.").

## APR p. 12 (PDF 12) — Cap. 10 "Conhecendo as plantas" — TESTANDO AS IDEIAS (q3 e q4) e AGORA VOCÊ JÁ SABE...
Estado: ok (números nas caixas, rabiscos e a resposta da q4 são da criança, ignorados)
### Conteúdo
- Box "AGORA VOCÊ JÁ SABE..." (ícone de livro com lâmpada), preso com prendedor, legenda de carinhas: "JÁ SEI" · "PRECISO SABER MAIS" · "AINDA NÃO SEI".
- Rodapé: "12 DOZE" · "2º ANO | VOLUME 4 | CAPÍTULO 10"
- Fim do Capítulo 10.
### Questões
- **APR-12-q3**
  - Enunciado: "Relacione as frases a seguir às características das plantas."
  - Itens: 1. Gás carbônico · 2. Solo · 3. Gás oxigênio · 4. Luz do Sol — quadrinhos: ( ) "Sem ela, as plantas não conseguem realizar fotossíntese." ( ) "Gás que as plantas absorvem do ambiente para fazer seu próprio alimento." ( ) "É liberado pelas plantas na fotossíntese e é essencial para a respiração dos seres vivos." ( ) "De onde as plantas retiram água e nutrientes para se desenvolver."
  - Formato original: numerar (relacionar)
  - Gabarito: 4 · 1 · 3 · 2 (Luz do Sol; Gás carbônico; Gás oxigênio; Solo).
  - Interação proposta no jogo: ligar.
- **APR-12-q4**
  - Enunciado: "Por que a fotossíntese é importante para as plantas e para a respiração de muitos seres vivos?"
  - Itens: 3 linhas.
  - Formato original: resposta escrita
  - Gabarito: porque é com ela que as plantas produzem o próprio alimento (açúcares) e liberam o gás oxigênio, que os seres vivos usam para respirar.
  - Interação proposta no jogo: escrever (chaves: [alimento, açúcar, açúcares, comida], [oxigênio, respirar, respiração]; modelo: "Com a fotossíntese a planta faz seu alimento e solta o gás oxigênio que usamos para respirar.").
- **APR-12-qA**
  - Enunciado: "AGORA VOCÊ JÁ SABE..." — para cada item, JÁ SEI / PRECISO SABER MAIS / AINDA NÃO SEI.
  - Itens: ◯ "Identificar os elementos de que as plantas precisam para crescer e viver." · ◯ "Compreender como a fotossíntese ajuda as plantas a obter alimento e a se desenvolver." · ◯ "Reconhecer a importância das plantas para os outros seres vivos."
  - Formato original: outro (autoavaliação: carinha no círculo)
  - Gabarito: aberta (sem certo/errado).
  - Interação proposta no jogo: escolha (carinha por item), opcional; ou leitura (soLeitura) como lista de conquistas.

---

## APR p. 13 (PDF 11) — Cap. 11 "As partes das plantas" — Abertura do capítulo / CONVERSA VAI...
Estado: ok
### Conteúdo
- Selo: "CAPÍTULO 11". Título: "AS PARTES DAS PLANTAS".
- Caixa com QR code: "ESCOLA DIGITAL — ACESSE O QR CODE E ASSISTA À VIDEOAULA DO CAPÍTULO."
- Ilustração (moldura de TV de papelão): menina de cabelo cacheado, blusa vermelha "08", com setas para as etiquetas "CABEÇA", "BRAÇO", "MÃO", "PERNA", "PÉ".
- Box "CONVERSA VAI...".
- Rodapé: "13".
### Questões
- **APR-13-qA**
  - Enunciado: "Você já aprendeu o nome de algumas das principais partes do corpo humano. Por que é importante conhecer as partes de um ser vivo?"
  - Formato original: oral/conversa
  - Gabarito: aberta — para entender a função de cada parte, como o ser vivo funciona e como cuidar dele.
  - Interação proposta no jogo: leitura (soLeitura na carta da p. 13).
- **APR-13-qB**
  - Enunciado: "Que outros seres vivos podem ter o corpo estudado em partes?"
  - Formato original: oral/conversa
  - Gabarito: aberta — os animais e as plantas (raiz, caule, folhas, flores, frutos).
  - Interação proposta no jogo: varias ("Plantas", "Animais"; distratores "Pedras", "Brinquedos").

## APR p. 14 (PDF 14) — Cap. 11 "As partes das plantas" — CONVERSA VEM...
Estado: ok (quadros em branco)
### Conteúdo
- Box "CONVERSA VEM...".
- Texto: "Os seres humanos, assim como outros seres vivos, têm partes do corpo diferentes. Cada uma delas tem uma função no organismo."
- Rodapé: "14 QUATORZE" · "2º ANO | VOLUME 4 | CAPÍTULO 11"
### Questões
- **APR-14-qA**
  - Enunciado: "Faça um desenho simples do seu corpo. Com o lápis de cor, circule uma parte do seu corpo. Comente com a turma qual é a função da parte destacada."
  - Formato original: desenho + oral
  - Gabarito: aberta (ex.: pernas servem para andar; olhos, para ver).
  - Interação proposta no jogo: desenho (guardar: true).
- **APR-14-qB**
  - Enunciado: "Faça um desenho de outro ser vivo (um animal ou uma planta). De maneira semelhante, circule uma parte do corpo desse ser vivo e comente com a turma qual é a função da parte destacada."
  - Formato original: desenho + oral
  - Gabarito: aberta (ex.: a raiz da planta absorve água; as asas do pássaro servem para voar).
  - Interação proposta no jogo: desenho (guardar: true).

## APR p. 15 (PDF 13) — Cap. 11 "As partes das plantas" — RAIZ, CAULE E FOLHAS
Estado: ok (foto bem clara; as duas legendas da parte de baixo quase apagadas, lidas em 220 dpi — ver dúvidas)
### Conteúdo
- Título: "RAIZ, CAULE E FOLHAS"
- "As plantas são formadas por diferentes partes: raiz, caule, folhas, flores e frutos. Todas as partes têm funções importantes para que a planta cresça e se desenvolva. Saiba mais sobre elas a seguir."
- "A **raiz** é a parte da planta que geralmente cresce no solo. Ela tem as funções de absorver água e nutrientes e ajudar a planta a se firmar."
- "Existem muitos tipos de raízes. Algumas delas têm um ramo principal de onde saem ramificações, como a planta de feijão na imagem ao final da página."
- "Também existem raízes que acumulam nutrientes, ficam maiores e ajudam a planta a crescer. Algumas delas servem de alimento para os seres vivos, como a cenoura, a batata-doce, a beterraba e a mandioca."
- Desenho de um pé de tomate com etiquetas: "Flor", "Folha", "Fruto", "Caule", "Sementes" (no tomate cortado), "Raiz".
- Foto da cenoura no solo, legenda: "A cenoura é um tipo de raiz."
- Foto de raízes de feijão no solo, etiquetas "RAMO PRINCIPAL" e "RAMIFICAÇÕES"; legenda (quase apagada): "Raízes de plantas de feijão mostrando o ramo principal de onde saem as ramificações."
- Rodapé: "CIÊNCIAS" · "QUINZE 15"
### Questões
- (nenhuma)

## APR p. 16 (PDF 16) — Cap. 11 "As partes das plantas" — Caule e folhas
Estado: ok
### Conteúdo
- "O **caule** é responsável por sustentar a planta toda e pelo transporte de substâncias, levando água e nutrientes absorvidos pela raiz até as outras partes da planta e distribuindo os açúcares produzidos na fotossíntese. Ele pode ter diferentes tamanhos, ramificações e formatos. No mamoeiro o caule é longo e rígido e no morangueiro ele é esverdeado, curto e flexível."
- Foto: morangueiro na mão (luva azul), etiquetas "CAULE", "FOLHA", "RAIZ"; legenda "Morangueiro."
- Foto: mamoeiro alto com mamões, etiqueta "CAULE"; legenda "Mamoeiro."
- "Assim como as raízes, alguns caules ficam embaixo da terra e armazenam nutrientes, como a cebola, o alho, a batata e o gengibre."
- Foto: cebola roxa com etiquetas "FOLHAS", "CAULE", "RAIZ"; legenda "A cebola é um tipo de caule."
- "As **folhas** são as principais estruturas responsáveis pela fotossíntese. Elas apresentam pequenas aberturas por onde o gás carbônico entra e o gás oxigênio sai. Além disso, elas absorvem a luz do sol por meio da **clorofila**, substância que dá a cor verde à maioria das plantas."
- "As folhas têm formas, texturas e tamanhos variados. Algumas são largas e alongadas, como as folhas de bananeira, enquanto outras são divididas em partes menores, como as folhas de coentro."
- Fotos: "Folhas de bananeira" e "Folhas de coentro".
- Rodapé: "16 DEZESSEIS" · "2º ANO | VOLUME 4 | CAPÍTULO 11"
### Questões
- (nenhuma)

## APR p. 17 (PDF 15) — Cap. 11 "As partes das plantas" — FLOR, FRUTO E SEMENTE
Estado: ok
### Conteúdo
- Selo: "AQUI TEM CONTEÚDO DIGITAL".
- Título: "FLOR, FRUTO E SEMENTE"
- "Muitas plantas se reproduzem por meio de **flores**. A maioria delas têm partes masculinas, que produzem os grãos de **pólen**, e partes femininas, que produzem os óvulos. O encontro do grão de pólen com o óvulo forma a semente, que dará origem a uma nova planta. Acesse o QR Code para testar seus conhecimentos sobre as funções das partes das plantas."
- QR code, legenda: "Partes das plantas e suas funções."
- Foto de um lírio com etiquetas "PARTE FEMININA", "GRÃOS DE PÓLEN", "PARTE MASCULINA"; legenda: "Os lírios apresentam estruturas masculinas e femininas na mesma flor."
- "Muitas flores produzem **néctar** e têm cheiros e cores que atraem animais, principalmente insetos, como as abelhas. Quando os animais se alimentam do néctar, os grãos de pólen acabam grudando em seus corpos e são transportados para flores de outras plantas da mesma espécie, polinizando-as."
- Box "GLOSSÁRIO": "**néctar**: líquido doce produzido nas flores."
- Foto: "Abelha com grãos de pólen grudados no corpo."
- Rodapé: "CIÊNCIAS" · "DEZESSETE 17"
### Questões
- (nenhuma)

## APR p. 18 (PDF 18) — Cap. 11 "As partes das plantas" — Frutos e sementes
Estado: ok (foto muito clara: número do rodapé ilegível, lido pela posição — rodapé "DEZOITO" apagado; dois retângulos brancos de legenda na parte de baixo estão sem texto legível)
### Conteúdo
- "Os **frutos** protegem as sementes e, como são consumidos por diversos seres vivos, geralmente são responsáveis por espalhá-las no ambiente. Eles podem ter diversas cores, cheiros e formatos. Podem ser secos, como as castanhas, ou carnosos, como o melão."
- Fotos com etiquetas "Fruto" e "Semente": mamão aberto, noz, abacate aberto. Legenda: "O mamão e o abacate são frutos carnosos, enquanto a noz é um fruto seco. O mamão tem muitas sementes, já a noz e o abacate têm apenas uma semente por fruto."
- "As **sementes** têm formatos, tamanhos e cores variados. Algumas sementes são pequenas e leves, como as do mamão, enquanto outras são grandes e pesadas, como as do abacate. Quando encontram condições para a **germinação**, as sementes dão origem a novas plantas."
- Box "GLOSSÁRIO": "**germinação**: é o desenvolvimento de uma semente, que dá origem a uma nova planta."
- Foto da germinação de um feijão no solo, em etapas, etiquetas: "Semente", "Folhas em formação", "Caule em formação".
- Rodapé: "18" (apagado).
### Questões
- (nenhuma)

## APR p. 19 (PDF 17) — Cap. 11 "As partes das plantas" — ORGANIZANDO O CONHECIMENTO
Estado: ok (aba de recorte ainda presa à página; o "6" a lápis na aba é da criança)
### Conteúdo
- Box "ORGANIZANDO O CONHECIMENTO".
- Etiquetas à esquerda, cada uma com um quadro vazio ao lado: "RAIZ", "CAULE", "FOLHA", "FLOR", "FRUTO".
- Aba de recorte (à direita, tracejada), cinco figuras: raiz fina com ramificações; ramo/caule verde comprido e curvo; folha verde recortada (folha de melancia); flor amarela; melancia.
- Rodapé: "CIÊNCIAS" · "DEZENOVE 19"
### Questões
- **APR-19-q1**
  - Enunciado: "Recorte as imagens da aba e cole as partes das plantas nos locais corretos."
  - Itens: RAIZ, CAULE, FOLHA, FLOR, FRUTO × as 5 figuras da aba.
  - Formato original: recortar e colar
  - Gabarito: RAIZ → raiz fina; CAULE → ramo verde comprido; FOLHA → folha verde recortada; FLOR → flor amarela; FRUTO → melancia.
  - Interação proposta no jogo: ligar (palavra → figura). adaptacao: recortar e colar virou ligar.

## APR p. 20 (PDF 20) — Cap. 11 "As partes das plantas" — SABERES EM AÇÃO (Etapas 1 e 2)
Estado: ok
### Conteúdo
- Box "SABERES EM AÇÃO", em prancheta.
- "Agora, você e seus colegas vão analisar diferentes plantas e descobrir as diferenças entre elas. Para isso, siga as etapas do experimento a seguir."
- "ETAPA 1 – Coleta de plantas"
  1. "Reúna-se com seus colegas em um grupo. Juntos, coletem ramos de plantas com folhas e flores."
  2. "Organizem as plantas sobre uma mesa e observem as partes coletadas. Conversem sobre as seguintes características das plantas:" • "Quais são os formatos das flores e folhas?" • "Quais são os tamanhos?" • "Como é a textura de suas superfícies?"
- "ETAPA 2 – Preparação de plantas"
  1. "Escolham um ramo pequeno com folhas e outro com flores para serem transformados em **exsicatas**."
  2. "Coloquem os ramos entre duas folhas de papel-jornal ou papel-toalha."
  3. "Coloquem os papéis com os ramos entre as páginas de um livro grosso ou embaixo de algum objeto pesado."
  4. "Mantenham os ramos prensados por cerca de uma semana ou até que as flores e folhas estejam bem secas e achatadas."
- Box "GLOSSÁRIO": "**exsicatas**: amostras de partes de plantas que são secas e prensadas para serem preservadas e estudadas."
- Ilustração: menina em cadeira de rodas montando folhas e flores numa bandeja, com cola e tesoura. Crédito "Emilio B. Jourdani, Scarlet Anderson".
- Rodapé: "20 VINTE" · "2º ANO | VOLUME 4 | CAPÍTULO 11"
### Questões
- **APR-20-q2**
  - Enunciado: "Organizem as plantas sobre uma mesa e observem as partes coletadas. Conversem sobre as seguintes características das plantas: Quais são os formatos das flores e folhas? Quais são os tamanhos? Como é a textura de suas superfícies?"
  - Formato original: oral/conversa (observação em grupo)
  - Gabarito: aberta — flores e folhas têm formatos, tamanhos e texturas diferentes (lisas, ásperas, peludinhas; largas, finas, divididas).
  - Interação proposta no jogo: leitura (soLeitura na carta da p. 20) ou separar (fotos de folhas → "larga" / "dividida em partes menores", usando bananeira e coentro da p. 16).

## APR p. 21 (PDF 19) — Cap. 11 "As partes das plantas" — SABERES EM AÇÃO (Etapas 3 e 4)
Estado: ok
### Conteúdo
- "ETAPA 3 – Montagem de exsicatas"
  1. "Com cuidado, retirem os ramos secos do meio do papel utilizado na secagem."
  2. "Coloquem cada ramo sobre a folha de montagem disponibilizada pelo professor."
  3. "Escolham uma maneira criativa de organizar os ramos na exsicata e colem as extremidades deles na folha usando pedaços de fita adesiva."
  4. "Com a ajuda do professor, identifiquem as plantas coladas no papel. Depois, escrevam as seguintes informações ao lado de cada exsicata:" — etiqueta: "Nome da planta: ____" / "Parte da planta: ____".
- Ilustração: mãos colando flores secas numa folha com fita adesiva.
- "ETAPA 4 – Exposição das exsicatas"
  1. "Reúnam as exsicatas de todos os grupos e organizem um mural na sala de aula."
  2. "Aproveitem para observar as diferentes plantas coletadas pelos seus colegas e conversar sobre o processo de produção das exsicatas."
- Rodapé: "CIÊNCIAS" · "VINTE E UM 21"
### Questões
- **APR-21-q4**
  - Enunciado: "Com a ajuda do professor, identifiquem as plantas coladas no papel. Depois, escrevam as seguintes informações ao lado de cada exsicata: Nome da planta: / Parte da planta:"
  - Formato original: completar escrevendo (etiqueta)
  - Gabarito: aberta para o nome; "Parte da planta": folha ou flor (os ramos escolhidos na Etapa 2).
  - Interação proposta no jogo: escolha (figura de um ramo com flor/folha → "Parte da planta: Flor / Folha / Raiz"). adaptacao: exsicata real virou identificar a parte.
- **APR-21-q2**
  - Enunciado: "Aproveitem para observar as diferentes plantas coletadas pelos seus colegas e conversar sobre o processo de produção das exsicatas."
  - Formato original: oral/conversa
  - Gabarito: aberta (recontar: coletar, prensar e secar, colar, identificar).
  - Interação proposta no jogo: ordenar (passos: coletar ramos → prensar no livro → secar uma semana → colar com fita → escrever nome e parte).

## APR p. 22 (PDF 22) — Cap. 11 "As partes das plantas" — TESTANDO AS IDEIAS (q1)
Estado: ok
### Conteúdo
- Box "TESTANDO AS IDEIAS".
- Imagem do quadro: vaso branco com muitas flores amarelas (de miolo escuro), caules e folhas verdes, sobre mesa com toalha vermelha. Fonte: "MONET, Claude. *Flores de Alcachofra de Jerusalém*. 1880. 1 óleo sobre tela, color., 99,6 × 73 cm. National Gallery of Art, Washington, D.C., Estados Unidos."
- Rodapé: "22 VINTE E DOIS" · "2º ANO | VOLUME 4 | CAPÍTULO 11"
### Questões
- **APR-22-q1a**
  - Enunciado: "Observe a imagem do quadro a seguir, do pintor Claude Monet, e resolva os itens. a) Assinale todas as partes da planta pintada por Monet."
  - Itens: ☐ Raiz ☐ Caule ☐ Folhas ☐ Flores ☐ Frutos ☐ Sementes
  - Formato original: marcar X (várias)
  - Gabarito: Caule, Folhas, Flores (as raízes estão dentro do vaso, não aparecem; não há frutos nem sementes).
  - Interação proposta no jogo: varias (figura: ilustração do vaso de flores).
- **APR-22-q1b**
  - Enunciado: "Desenhe uma planta completa com todas as partes. Depois, escreva o nome de cada parte, indicando-as com setas."
  - Formato original: desenho
  - Gabarito: aberta — planta com raiz, caule, folhas, flor, fruto (e semente) nomeados.
  - Interação proposta no jogo: desenho (guardar: true).

## APR p. 23 (PDF 21) — Cap. 11 "As partes das plantas" — TESTANDO AS IDEIAS (q2) e AGORA VOCÊ JÁ SABE...
Estado: ok (marquinhas a lápis à esquerda das cores da legenda são da criança)
### Conteúdo
- Desenho para pintar (traço preto): planta com raízes, caule ramificado, folhas, botões, uma flor aberta e três frutos redondos (um cortado mostrando a semente).
- Legenda de cores (peças de quebra-cabeça): marrom — "Absorve água e nutrientes do solo."; verde-escuro — "Sustenta e transporta substâncias na planta."; verde-claro — "Faz fotossíntese."; amarelo — "É responsável pela reprodução da planta."; vermelho — "Protege as sementes."; cinza — "Dá origem a novas plantas."
- Box "AGORA VOCÊ JÁ SABE..." com a legenda de carinhas.
- Crédito vertical: "Nasakova-Marya-Hiri/stock.adobe.com" (aprox.)
- Rodapé: "CIÊNCIAS" · "VINTE E TRÊS 23"
- Fim do Capítulo 11.
### Questões
- **APR-23-q2**
  - Enunciado: "Pinte cada parte da planta de acordo com a legenda."
  - Itens: as 6 funções da legenda × as partes do desenho.
  - Formato original: pintar com legenda de cores
  - Gabarito: marrom → raiz; verde-escuro → caule; verde-claro → folhas; amarelo → flor (e botões); vermelho → fruto; cinza → semente.
  - Interação proposta no jogo: ligar (função → parte: Raiz, Caule, Folha, Flor, Fruto, Semente). adaptacao: pintar o desenho virou ligar função e parte.
- **APR-23-qA**
  - Enunciado: "AGORA VOCÊ JÁ SABE..." — JÁ SEI / PRECISO SABER MAIS / AINDA NÃO SEI.
  - Itens: ◯ "Conhecer as principais partes de uma planta." · ◯ "Compreender as funções desempenhadas por cada parte de uma planta."
  - Formato original: outro (autoavaliação)
  - Gabarito: aberta.
  - Interação proposta no jogo: escolha (carinha por item), opcional; ou leitura (soLeitura).

---

## APR p. 24 (PDF 24) — Cap. 12 "As plantas se relacionam" — Abertura do capítulo / CONVERSA VAI...
Estado: ok
### Conteúdo
- Selo: "CAPÍTULO 12". Título: "AS PLANTAS SE RELACIONAM".
- Caixa com QR code: "ESCOLA DIGITAL — ACESSE O QR CODE E ASSISTA À VIDEOAULA DO CAPÍTULO."
- Foto (moldura de TV): abelha voando junto a uma flor branca, com uma bola laranja de pólen na perna e pontinhos amarelos (pólen) nas pontas da flor.
- Box "CONVERSA VAI...".
- Rodapé: "24".
### Questões
- **APR-24-qA**
  - Enunciado: "O que são os pontinhos amarelos presos ao corpo da abelha?"
  - Formato original: oral/conversa
  - Gabarito: grãos de pólen.
  - Interação proposta no jogo: escolha ("Grãos de pólen" / "Gotas de mel" / "Sementes").
- **APR-24-qB**
  - Enunciado: "Por que as abelhas pousam nas flores?"
  - Formato original: oral/conversa
  - Gabarito: para se alimentar do néctar (e do pólen); assim levam o pólen de uma flor para outra.
  - Interação proposta no jogo: escolha.

## APR p. 25 (PDF 23) — Cap. 12 "As plantas se relacionam" — CONVERSA VEM...
Estado: ok (caixas em branco)
### Conteúdo
- Box "CONVERSA VEM...".
- Texto: "As plantas e outros seres vivos têm diferentes tipos de relação. As abelhas, por exemplo, buscam alimento nas flores."
- Rodapé: "CIÊNCIAS" · "VINTE E CINCO 25"
### Questões
- **APR-25-qA**
  - Enunciado: "O que pode acontecer quando uma abelha pousa em uma flor para se alimentar?"
  - Itens: ☐ Os grãos de pólen podem grudar no corpo da abelha. ☐ A abelha pode carregar os grãos de pólen para outras flores. ☐ Os grãos de pólen podem servir de alimento para a abelha.
  - Formato original: marcar X (várias)
  - Gabarito: as três (a abelha também come pólen; o livro na p. 26 diz que os morcegos "se alimentam de néctar e de pólen"). Ver dúvidas.
  - Interação proposta no jogo: varias (com 1 distrator do jogo, ex.: "A flor vira uma abelha").
- **APR-25-qB**
  - Enunciado: "No espaço a seguir, desenhe uma planta que você conhece e um ser vivo que se relacione com ela."
  - Formato original: desenho
  - Gabarito: aberta (ex.: flor e abelha; árvore e passarinho).
  - Interação proposta no jogo: desenho (guardar: true).

## APR p. 26 (PDF 25) — Cap. 12 "As plantas se relacionam" — PLANTAS, OUTROS SERES VIVOS E O AMBIENTE
Estado: ok no texto corrido; foto muito clara: a legenda do panda e a do beija-flor quase apagadas, rodapé "VINTE E SEIS" apagado
### Conteúdo
- Selo: "AQUI TEM CONTEÚDO DIGITAL".
- Título: "PLANTAS, OUTROS SERES VIVOS E O AMBIENTE"
- "As plantas são importantes fontes de alimento. Muitos seres vivos, incluindo os seres humanos, se alimentam de raízes, caules, folhas, frutos, sementes e até de flores."
- "Uma refeição, por exemplo, pode incluir diferentes partes de diversas plantas, como sementes de feijão, folhas de alface, flores de brócolis, raízes de cenoura, caules de cebola e frutos de tomate."
- Foto: panda comendo bambu; legenda quase apagada (lido só "...ndo se alimentando de bambu" — provável "Panda se alimentando de bambu.").
- "Também o néctar das flores é fonte de energia para muitos animais, como as abelhas, que se alimentam dele e o utilizam na produção de mel."
- "Nessa relação, as plantas fornecem o alimento e, em troca, as abelhas levam o pólen de uma planta para outra, ajudando-as a se reproduzir. Esse processo é chamado de **polinização** e é muito importante para a produção de novas sementes. Assim, as abelhas são animais **polinizadores**."
- "Outros animais, como borboletas, besouros, joaninhas, pássaros e morcegos, também podem ser polinizadores. Além dos animais, o vento também pode levar o pólen de uma flor para outra. Acesse o QR Code para entender mais sobre o processo de polinização."
- QR code, legenda: "Conheça melhor o que é a polinização."
- Foto: morcego em flores cor-de-rosa; legenda: "Os morcegos que se alimentam de néctar e de pólen também são polinizadores."
- Foto: beija-flor em flores roxas; legenda quase apagada: "O beija-flor é um exemplo [...]" (provável "...de polinizador.").
- Rodapé: "26" (apagado).
### Questões
- (nenhuma)

## APR p. 27 (PDF 26) — Cap. 12 "As plantas se relacionam" — Dispersão das sementes
Estado: ok
### Conteúdo
- "Depois que a polinização acontece, as sementes e os frutos se formam. Ao consumi-los, os animais espalham as sementes no ambiente, e esse processo é chamado de **dispersão**. Ao encontrar um ambiente com solo e umidade adequados, as sementes germinam e geram novas plantas."
- Quadro verde: "Na dispersão, as sementes são transportadas para germinar em locais afastados da planta que as originou. Isso permite que as plantas cresçam em novos ambientes e forneçam alimento para mais seres vivos."
- "A dispersão das sementes pode acontecer de algumas formas. Veja a seguir."
- Faixas com fotos:
  - dente-de-leão soltando sementes no céu: "**Dispersão pelo vento**: sementes leves, como as do dente-de-leão, são levadas para longe pelo vento."
  - tucano com um fruto no bico: "**Dispersão por animais**: muitos frutos servem de alimento para animais, que podem derrubá-los durante a alimentação ou eliminar as sementes com as fezes. As aves que comem frutos podem voar e espalhar as sementes para longe."
  - coco boiando na água: "**Dispersão pela água**: frutos e suas sementes, como o coco, flutuam na água até encontrar um local para germinar."
- Rodapé: "CIÊNCIAS" · "VINTE E SETE 27"
### Questões
- (nenhuma)

## APR p. 28 (PDF 28) — Cap. 12 "As plantas se relacionam" — ORGANIZANDO O CONHECIMENTO (q1 e q2)
Estado: ok (página limpa; grade lida em 220 dpi)
### Conteúdo
- Box "ORGANIZANDO O CONHECIMENTO".
- Figuras ao lado do caça-palavras: à esquerda alface, pimentão vermelho, milho (espigas), mamão aberto; à direita espinafre (maço de folhas), abóbora (cortada), mandioca (raiz com rodelas), repolho.
- Grade 12 × 9 (linha por linha):
  - F A L F A C E I D T I M
  - P T G E Ã O S M E A P A
  - I N Z L P H P N P B O N
  - M I L H O M I L E Ó R D
  - E G R P A V N R P B Ó I
  - N M A M Ã O A E I O G O
  - T M C M E F F C N R I C
  - Ã O D P I T R B H A N A
  - O D B N J R E P O L H O
- Foto da q2: beija-flor com o bico numa flor amarela e laranja (zínia).
- Rodapé: "28 VINTE E OITO" · "2º ANO | VOLUME 4 | CAPÍTULO 12"
### Questões
- **APR-28-q1a**
  - Enunciado: "Observe a seguir as imagens de diferentes plantas usadas na alimentação humana. Depois, encontre os nomes delas no caça-palavras."
  - Formato original: caça-palavras
  - Gabarito (conferido na grade): horizontais — ALFACE (linha 1, col. 2–7), MILHO (linha 4, col. 1–5), MAMÃO (linha 6, col. 2–6), REPOLHO (linha 9, col. 6–12); verticais — PIMENTÃO (col. 1, linhas 2–9), ESPINAFRE (col. 7, linhas 1–9), ABÓBORA (col. 10, linhas 2–8), MANDIOCA (col. 12, linhas 1–8).
  - Interação proposta no jogo: cacaPalavras (grade exata acima; palavras com acento como na grade: PIMENTÃO, MAMÃO, ABÓBORA).
- **APR-28-q1b**
  - Enunciado: "Quais dessas plantas são frutos? Circule-as."
  - Formato original: circular (marcador •, item da q1)
  - Gabarito: pimentão, mamão e abóbora (frutos com sementes dentro). Milho: o grão é fruto para a botânica, mas na escola costuma ser tratado como semente — deixar como opcional ("também vale").
  - Interação proposta no jogo: varias (8 figuras com nome; pimentão, mamão, abóbora obrigatórios; milho sem erro).
- **APR-28-q2**
  - Enunciado: "Observe a imagem e assinale as alternativas corretas."
  - Itens: ☐ O beija-flor está se alimentando do néctar da flor. ☐ A planta atrai o beija-flor para poder ser polinizada. ☐ O beija-flor está dispersando as sementes da planta. ☐ Na relação entre a planta e o beija-flor, os dois se beneficiam.
  - Formato original: marcar X (várias)
  - Gabarito: 1ª, 2ª e 4ª (a 3ª é falsa: o beija-flor poliniza, não dispersa sementes).
  - Interação proposta no jogo: varias.

## APR p. 29 (PDF 27) — Cap. 12 "As plantas se relacionam" — ORGANIZANDO O CONHECIMENTO (q3 e q4)
Estado: ok (foto da q4 lida em 220 dpi; caixas em branco)
### Conteúdo
- Foto da q4: mão segurando uma semente envolta num tufo branco e fofo (pluma de paina), com fundo de tronco com musgo; mais tufos brancos no alto da foto.
- Rodapé: "CIÊNCIAS" · "VINTE E NOVE 29"
### Questões
- **APR-29-q3**
  - Enunciado: "Pinte, a seguir, o que acontece durante a polinização."
  - Itens: [O pólen é levado de uma flor para outra, ajudando na reprodução.] [As sementes são levadas pela água para outros lugares.] [Os frutos protegem as sementes enquanto crescem.]
  - Formato original: pintar a faixa certa
  - Gabarito: "O pólen é levado de uma flor para outra, ajudando na reprodução."
  - Interação proposta no jogo: escolha.
- **APR-29-q4a**
  - Enunciado: "Observe a semente a seguir. a) Marque um X na forma que essa semente é dispersada. Depois, justifique sua resposta."
  - Itens: ☐ Água ☐ Vento ☐ Animais; 2 linhas para justificar.
  - Formato original: marcar X (uma) + resposta escrita
  - Gabarito: Vento — porque a semente é leve e tem uma pluma (tufo fofo) que o vento leva para longe.
  - Interação proposta no jogo: escolha (figura da semente com pluma; explica com a justificativa). adaptacao: a justificativa escrita vai no explica.
- **APR-29-q4b**
  - Enunciado: "Por que é importante que as sementes sejam dispersadas?"
  - Itens: ☐ Para que novas plantas cresçam em diferentes lugares e se reproduzam. ☐ Para que as sementes fiquem protegidas de animais que podem comê-las. ☐ Para que as plantas cresçam todas no mesmo lugar e formem uma floresta.
  - Formato original: marcar X (uma)
  - Gabarito: "Para que novas plantas cresçam em diferentes lugares e se reproduzam."
  - Interação proposta no jogo: escolha.

## APR p. 30 (PDF 30) — Cap. 12 "As plantas se relacionam" — SABERES EM AÇÃO (Corrida das abelhas)
Estado: ok (quadro de desenho em branco)
### Conteúdo
- Box "SABERES EM AÇÃO". Ilustrações de abelhas e de um campo de flores.
- "Agora, o professor vai organizar uma **Corrida das abelhas**. Para isso, reúna-se em um grupo com seus colegas. Cada grupo será uma colmeia e vocês serão as abelhas."
- "ETAPA 1 – Corrida das abelhas"
  1. "O professor vai organizar um campo de flores de papel colorido e distribuir as colmeias dos grupos no pátio."
  2. "No centro de cada flor do campo de flores, vão ter bolinhas que representam os grãos de pólen. Na sua colmeia também terá uma flor, mas sem nenhum grão de pólen."
  3. "Ao sinal do professor, a corrida começa. Use uma colher para coletar o pólen das flores e transferi-lo para a flor da sua colmeia. Cada abelha poderá levar apenas um grão de pólen por vez com sua colher."
  4. "A corrida das abelhas terminará quando o professor der o sinal. Vence o grupo que conseguir coletar o maior número de grãos de pólen."
- "ETAPA 2 – Resultados"
- Rodapé: "30 TRINTA" · "2º ANO | VOLUME 4 | CAPÍTULO 12"
### Questões
- **APR-30-q1a**
  - Enunciado: "Em grupo, respondam às perguntas a seguir. a) Vocês conseguiram visitar todas as flores do campo de flores?"
  - Formato original: oral/conversa (sobre a brincadeira)
  - Gabarito: aberta (pessoal).
  - Interação proposta no jogo: leitura (soLeitura na carta da p. 30).
- **APR-30-q1b**
  - Enunciado: "Por que é importante que o pólen seja levado de uma flor para outra?"
  - Formato original: oral/conversa
  - Gabarito: porque assim acontece a polinização: as plantas se reproduzem e formam frutos e sementes (novas plantas).
  - Interação proposta no jogo: escolha.
- **APR-30-q1c**
  - Enunciado: "O que aconteceria se as abelhas desaparecessem?"
  - Formato original: oral/conversa
  - Gabarito: muitas plantas não seriam polinizadas; haveria menos frutos, sementes e novas plantas; faltaria alimento (e mel) para muitos seres vivos.
  - Interação proposta no jogo: vfLista ou escolha.
- **APR-30-q2**
  - Enunciado: "Como as abelhas transportam pólen de uma flor à outra? Desenhe esse processo e indique o caminho que elas fazem."
  - Formato original: desenho
  - Gabarito: aberta — abelha pousa numa flor, o pólen gruda no corpo, ela voa e leva o pólen para outra flor (setas).
  - Interação proposta no jogo: ordenar (3 passos: pousa na flor e come o néctar → o pólen gruda no corpo → leva o pólen para outra flor) ou desenho (guardar: true). adaptacao se ordenar.

## APR p. 31 (PDF 29) — Cap. 12 "As plantas se relacionam" — TESTANDO AS IDEIAS (q1)
Estado: ok
### Conteúdo
- Box "TESTANDO AS IDEIAS", em prancheta.
- Foto: semente alada (de bordo/ipê-tipo "hélice"): uma semente redonda numa ponta e uma "asa" fina e nervurada.
- Rodapé: "CIÊNCIAS" · "TRINTA E UM 31"
### Questões
- **APR-31-q1a**
  - Enunciado: "Observe a imagem e depois responda às questões a seguir. a) Qual é a função das “asas” dessa semente?"
  - Itens: ☐ Fazer com que as sementes cresçam mais rápido. ☐ Proteger as sementes contra predadores. ☐ Ajudar as sementes a serem carregadas pelo vento.
  - Formato original: marcar X (uma)
  - Gabarito: "Ajudar as sementes a serem carregadas pelo vento."
  - Interação proposta no jogo: escolha.
- **APR-31-q1b**
  - Enunciado: "Por que é importante que as sementes das plantas sejam espalhadas para outros lugares?"
  - Itens: ☐ Para que as árvores fiquem maiores e mais altas. ☐ Para que novas árvores cresçam em outros lugares e produzam alimento para mais seres vivos. ☐ Para que as sementes não precisem de água para germinar.
  - Formato original: marcar X (uma)
  - Gabarito: "Para que novas árvores cresçam em outros lugares e produzam alimento para mais seres vivos."
  - Interação proposta no jogo: escolha.
- **APR-31-q1c**
  - Enunciado: "O processo de espalhamento das sementes no ambiente é chamado de"
  - Itens: ☐ Polinização. ☐ Dispersão. ☐ Germinação.
  - Formato original: marcar X (uma)
  - Gabarito: Dispersão.
  - Interação proposta no jogo: escolha (ou completar: "...é chamado de ____").

## APR p. 32 (PDF 31) — Cap. 12 "As plantas se relacionam" — TESTANDO AS IDEIAS (q2) e AGORA VOCÊ JÁ SABE...
Estado: ok (o "1" no primeiro quadrinho é impresso, exemplo do livro; demais em branco)
### Conteúdo
- Foto: tucano (bico colorido) num galho, à direita.
- Box "AGORA VOCÊ JÁ SABE..." com a legenda de carinhas.
- Rodapé: "32 TRINTA E DOIS" · "2º ANO | VOLUME 4 | CAPÍTULO 12"
- Fim do Capítulo 12 e do Livro de Aprendizagem (último índice do PDF).
### Questões
- **APR-32-q2**
  - Enunciado: "Enumere as etapas do desenvolvimento do açaizeiro."
  - Itens (na ordem da página): [1] A semente de açaí germina no solo. · [ ] As flores atraem abelhas, que se alimentam do néctar. · [ ] A planta cresce, se desenvolve e forma flores. · [ ] Após a polinização, forma-se o fruto, que contém a semente. · [ ] A semente cai no solo com as fezes do tucano. · [ ] O fruto é comido por um tucano. · [ ] Grãos de pólen grudam no corpo das abelhas e são transportados por elas até outras flores.
  - Formato original: numerar (ordenar)
  - Gabarito (números na ordem da página): 1 · 3 · 2 · 5 · 7 · 6 · 4. Sequência: germina → cresce e forma flores → flores atraem abelhas → pólen grudado levado a outras flores → forma-se o fruto → tucano come o fruto → semente cai com as fezes.
  - Interação proposta no jogo: ordenar (primeiro item fixo, como no livro).
- **APR-32-q2a**
  - Enunciado: "Em qual etapa ocorre a polinização?"
  - Itens: 1 linha.
  - Formato original: resposta escrita
  - Gabarito: na etapa 4 ("Grãos de pólen grudam no corpo das abelhas e são transportados por elas até outras flores.").
  - Interação proposta no jogo: escolha (a frase da etapa).
- **APR-32-q2b**
  - Enunciado: "Em quais etapas ocorre a dispersão?"
  - Itens: 1 linha.
  - Formato original: resposta escrita
  - Gabarito: nas etapas 6 e 7 ("O fruto é comido por um tucano." e "A semente cai no solo com as fezes do tucano.").
  - Interação proposta no jogo: varias.
- **APR-32-qA**
  - Enunciado: "AGORA VOCÊ JÁ SABE..." — JÁ SEI / PRECISO SABER MAIS / AINDA NÃO SEI.
  - Itens: ◯ "Reconhecer que as plantas se relacionam com outros seres vivos." · ◯ "Identificar a importância das plantas na alimentação dos seres vivos." · ◯ "Compreender os processos de polinização e de dispersão de sementes."
  - Formato original: outro (autoavaliação)
  - Gabarito: aberta.
  - Interação proposta no jogo: escolha (carinha por item), opcional; ou leitura (soLeitura).

---

## Decisões e observações
- **Sem capa**: o PDF começa no sumário (sem número), tratado como p. 2 implícita (sem questões). Não há p. 1.
- **Ordem do PDF ≠ ordem impressa**: ver o mapa no topo. Todas as impressas 3 a 32 presentes.
- **Experimentos (SABERES EM AÇÃO, pp. 9–10, 20–21, 30)**: os passos de procedimento são conteúdo; só viraram questão os itens que pedem resposta (conversa, registro, desenho, perguntas). Ids pelo número do item no livro; na p. 10 o item "1." da Etapa 4 virou `qA` para não repetir o `q1` da Etapa 3.
- **Itens a/b/c**: viraram `q<n>a`, `q<n>b`… (ex.: `APR-11-q1a`). Na p. 28 o "• Quais dessas plantas são frutos?" virou `q1b` (item da q1); na p. 32 os itens a/b da q2 são `q2a`/`q2b`, ao lado do `q2` (o enumerar).
- **Escrita/colagem da criança ignorada**: p. 6 (riscos), p. 8 (palavras coladas), p. 9 (datas e frases), p. 10 (desenhos e X), p. 11 (respostas e X), p. 12 (números, rabiscos, resposta), p. 19 ("6" na aba), p. 23 (marquinhas na legenda).
- **AGORA VOCÊ JÁ SABE** (pp. 12, 23, 32): autoavaliação, sem gabarito; recomendo leitura (soLeitura).

## Dúvidas de leitura
- p. 15: legenda da foto do feijão muito apagada; lida como "Raízes de plantas de feijão mostrando o ramo principal de onde saem as ramificações." (confiança média, bate com o texto da página).
- p. 18: rodapé ("DEZOITO 18") e dois retângulos de legenda na foto da germinação ilegíveis (parecem vazios na foto). Número da página deduzido pela sequência.
- p. 26: legenda do panda ilegível (provável "Panda se alimentando de bambu.") e a do beija-flor só em parte ("O beija-flor é um exemplo..."). Rodapé apagado.
- p. 25 qA: a 3ª opção ("pólen ... alimento para a abelha") é verdadeira na ciência e o livro diz que morcegos comem pólen (p. 26); marquei as três. Se a escola quiser só néctar como alimento, seriam as duas primeiras.
- p. 28 q1b: milho deixado como opcional (fruto na botânica, semente no uso escolar).
- p. 29 q4a: a foto mostra semente com pluma branca (paina); resposta "Vento" (confiança alta, a imagem não tem legenda).

# Livro de Atividades — Capítulo 10 "Conhecendo as plantas" (pp. 1 a 4)
# Livro de Atividades — Capítulo 11 "As partes das plantas" (pp. 5 a 8)
# Livro de Atividades — Capítulo 12 "As plantas se relacionam" (pp. 9 a 12)
Fonte: `ciências-4-bimestre-exercicios.pdf`, índices do PDF 01 a 12 (imagens `ciencias4/atv-01.jpg` a `atv-12.jpg`).
Páginas lidas em 200 dpi (metades e recortes em `/tmp/reino-testes/inv/recortes/ciencias4/`). Ordem abaixo = número impresso.
Cada capítulo tem folhas com cabeçalho próprio (CIÊNCIAS, selo do capítulo, título, subtítulo, NOME/DATA) e a
numeração das questões recomeça em 1 em cada folha com cabeçalho (pp. 1, 3, 5, 7, 9 e 11).

Regra de leitura: o que está escrito à mão é da Mariana e nunca é gabarito; o gabarito é do livro ou resolvido.

Mapa índice do PDF → página impressa (só o par 02/03 está trocado; a ordem abaixo segue o número impresso):
| PDF | impressa | PDF | impressa | PDF | impressa |
|---|---|---|---|---|---|
| 01 | 1 | 05 | 5 | 09 | 9 |
| 02 | **3** | 06 | 6 | 10 | 10 |
| 03 | **2** | 07 | 7 | 11 | 11 |
| 04 | 4 | 08 | 8 | 12 | 12 |

---

## ATI p. 1 (PDF 01) — Cap. 10 "Conhecendo as plantas" — As plantas precisam de água e luz do sol
Estado: ok (rabiscos da criança no topo, contorno à caneta em "A se elas pertencerem à planta 1;" e "1"/"2"
escritos nos quadros — ignorados)
### Conteúdo
- Cabeçalho: "CIÊNCIAS" · selo "CAPÍTULO 10" · "CONHECENDO AS PLANTAS" · subtítulo "AS PLANTAS PRECISAM DE ÁGUA E
  LUZ DO SOL" · "NOME: ____ DATA: ____".
- Duas fotos presas com clipe:
  - **1**: lago coberto de folhas redondas flutuantes (vitória-régia/ninfeias) com flores lilases. Crédito
    "Roberto Montanari/stock.adobe.com".
  - **2**: planta de folhas compridas (tipo babosa) em solo seco e pedregoso, sob sol forte. Crédito
    "GISTEL/stock.adobe.com".
- Rodapé: "CIÊNCIAS" · "UM 1".
### Questões
- **ATI-01-q1**
  - Enunciado: "Observe as imagens das plantas 1 e 2. Depois, leia as características apresentadas a seguir e
    escreva nos quadros de acordo com a legenda: A se elas pertencerem à planta 1; B se elas pertenceram à planta 2;
    AB se elas pertencerem às duas plantas." (o livro imprime "pertenceram" na linha B)
  - Itens: [ ] Vive em um ambiente aquático. · [ ] Vive em um ambiente terrestre. · [ ] Vive em um ambiente seco. ·
    [ ] Vive em um ambiente com bastante luz do sol.
  - Formato original: escrever letra no quadro (legenda A / B / AB)
  - Gabarito: aquático — **A**; terrestre — **B**; seco — **B**; bastante luz do sol — **AB**.
  - Interação proposta no jogo: separar (três grupos: "A: planta 1", "B: planta 2", "AB: as duas"), com as duas fotos
    como figura.

---

## ATI p. 2 (PDF 03) — Cap. 10 "Conhecendo as plantas" — As plantas precisam de água e luz do sol (continuação)
Estado: ok (rabiscos no topo e palavras escritas pela criança nos seis quadros do esquema — ignorados)
### Conteúdo
- Esquema ilustrado: sol no céu com setas amarelas para as folhas; planta com raízes no solo, rio passando por
  baixo da terra; seta azul saindo das folhas para um quadro (alto, à direita); quadro sobre as folhas; seta vermelha
  entrando na folha vinda de um quadro (à esquerda, sobre o capim); dois quadros no solo com setas brancas indo para
  as raízes (esquerda e direita). Seis quadros em branco. Crédito vertical "Composição gerada por Adobe Firefly;
  Scarllet Anderson".
- Rodapé: "2 DOIS" · "2º ANO | VOLUME 4 | CAPÍTULO 10".
### Questões
- **ATI-02-q2**
  - Enunciado: "Do que as plantas precisam para crescer saudáveis? Circule, a seguir, as opções corretas."
  - Itens: SOLO · ÁGUA · LUZ DO SOL · GÁS CARBÔNICO · GÁS OXIGÊNIO
  - Formato original: circular
  - Gabarito (resolvido): **SOLO, ÁGUA, LUZ DO SOL, GÁS CARBÔNICO**. GÁS OXIGÊNIO fica de fora: no esquema da
    fotossíntese ele é o que a planta libera (APR p. 6: "Todas as plantas precisam de água, luz do sol, ar e
    nutrientes para viver"; o "ar" usado na fotossíntese é o gás carbônico; o solo dá os nutrientes).
  - Interação proposta no jogo: varias
- **ATI-02-q3**
  - Enunciado: "Complete o esquema da fotossíntese com as palavras do quadro a seguir."
  - Itens: banco "AÇÚCARES – GÁS OXIGÊNIO – ÁGUA / GÁS CARBÔNICO – LUZ DO SOL – NUTRIENTES"; seis quadros do esquema.
  - Formato original: completar esquema com banco de palavras
  - Gabarito: perto do sol (setas amarelas) — **LUZ DO SOL**; seta azul saindo da planta — **GÁS OXIGÊNIO**; sobre
    as folhas — **AÇÚCARES**; seta vermelha entrando na folha — **GÁS CARBÔNICO**; no solo, à esquerda —
    **NUTRIENTES**; no solo, à direita (perto do rio) — **ÁGUA** (os dois do solo podem valer trocados).
  - Interação proposta no jogo: completar (cada quadro com a palavra do banco de 6), com a ilustração do esquema.

---

## ATI p. 3 (PDF 02) — Cap. 10 "Conhecendo as plantas" — As plantas precisam de água e luz do sol
Estado: ok (sem escrita da criança)
### Conteúdo
- Cabeçalho: "CIÊNCIAS" · selo "CAPÍTULO 10" · "CONHECENDO AS PLANTAS" · subtítulo "AS PLANTAS PRECISAM DE ÁGUA E
  LUZ DO SOL" · "NOME: ____ DATA: ____".
- Rodapé: "CIÊNCIAS" · "TRÊS 3".
### Questões
- **ATI-03-q1**
  - Enunciado: "Complete as frases com as palavras do quadro."
  - Itens: banco "GÁS OXIGÊNIO – VAPOR DE ÁGUA – FOTOSSÍNTESE".
    a) "Durante a ____, as plantas produzem energia na forma de açúcares."
    b) "As plantas liberam ____ no ambiente, ajudando a manter o ar úmido."
    c) "Elas também produzem ____, que é essencial para a respiração dos seres vivos."
  - Formato original: completar com banco de palavras
  - Gabarito: a) **fotossíntese**; b) **vapor de água**; c) **gás oxigênio**.
  - Interação proposta no jogo: completar
- **ATI-03-q2**
  - Enunciado: "Desenhe, no espaço a seguir, como as plantas podem ajudar os seres vivos a sobreviver e a manter o
    ambiente em equilíbrio."
  - Itens: quadro grande em branco.
  - Formato original: desenho
  - Gabarito: aberta — ex.: árvore dando frutos e sombra a animais, ninho de ave na árvore, planta liberando gás
    oxigênio, madeira/algodão virando produtos.
  - Interação proposta no jogo: desenho (guardar: true)

---

## ATI p. 4 (PDF 04) — Cap. 10 "Conhecendo as plantas" — As plantas precisam de água e luz do sol (continuação)
Estado: ok (sem escrita da criança)
### Conteúdo
- Quatro fotos redondas à esquerda, cada uma com legenda e um ponto verde; quatro fotos de produtos à direita, cada
  uma com ponto verde e legenda:
  - esquerda: a) capulho de algodão aberto, céu azul — "Algodão"; b) flores de camomila secas numa colher de pau —
    "Camomila"; c) toras de madeira empilhadas na floresta — "Madeira"; d) folhas verdes de hortelã — "Hortelã".
  - direita (de cima para baixo): xícara de chá amarelinho — "Chá"; pilha de roupas dobradas (camiseta listrada) —
    "Roupas"; difusor de aromas com varetas — "Óleos essenciais"; mesinha redonda de madeira — "Mesa".
- Créditos stock.adobe.com nas fotos. Rodapé: "4 QUATRO" · "2º ANO | VOLUME 4 | CAPÍTULO 10".
### Questões
- **ATI-04-q3**
  - Enunciado: "Ligue as partes das plantas usadas como matéria-prima com os produtos que elas ajudam a fazer."
  - Itens: a) Algodão · b) Camomila · c) Madeira · d) Hortelã → Chá · Roupas · Óleos essenciais · Mesa
  - Formato original: ligar
  - Gabarito (resolvido): Algodão — **Roupas**; Camomila — **Chá**; Madeira — **Mesa**; Hortelã — **Óleos
    essenciais** (hortelã também vira chá, mas as flores secas de camomila da foto são para o chá; então a hortelã fica com os óleos).
  - Interação proposta no jogo: ligar (com as figuras)

---

## ATI p. 5 (PDF 05) — Cap. 11 "As partes das plantas" — Raiz, caule e folhas
Estado: ok (sem escrita da criança)
### Conteúdo
- Cabeçalho: "CIÊNCIAS" · selo "CAPÍTULO 11" · "AS PARTES DAS PLANTAS" · subtítulo "RAIZ, CAULE E FOLHAS" ·
  "NOME: ____ DATA: ____".
- Ilustração de um tomateiro inteiro (raízes, caule, folhas escuras, flores amarelas e tomates vermelhos), com cinco
  quadros em branco ligados por traços. Crédito vertical "Composição gerada por Adobe Firefly; Scarllet Anderson".
- Rodapé: "CIÊNCIAS" · "CINCO 5".
### Questões
- **ATI-05-q1**
  - Enunciado: "Identifique o nome das partes do tomateiro."
  - Itens (de cima para baixo): quadro no alto, à direita (traço para uma folha); quadro à esquerda (traço para um
    tomate); quadro à direita, no meio (traço para as florzinhas amarelas); quadro à esquerda, embaixo (traço para o
    caule); quadro embaixo, à direita (traço para as raízes).
  - Formato original: escrever o nome nos quadros (sem banco)
  - Gabarito: **folha** · **fruto** · **flor** · **caule** · **raiz**.
  - Interação proposta no jogo: digitar (uma caixa por parte, com a figura do tomateiro e a indicação da parte)

---

## ATI p. 6 (PDF 06) — Cap. 11 "As partes das plantas" — Raiz, caule e folhas (continuação)
Estado: ok (sem escrita da criança)
### Conteúdo
- Foto: muda com duas folhas grandes num vaso de barro em corte, mostrando a terra e as raízes brancas. Crédito
  vertical stock.adobe.com.
- Rodapé: "6 SEIS" · "2º ANO | VOLUME 4 | CAPÍTULO 11".
### Questões
- **ATI-06-q2**
  - Enunciado: "Observe a imagem da planta a seguir. Depois, escreva onde ficam a raiz, o caule e as folhas da
    planta."
  - Itens: espaço livre em volta da foto (sem linhas nem quadros).
  - Formato original: escrever (rotular a foto)
  - Gabarito (resolvido): **raiz** — dentro da terra (do vaso), embaixo; **caule** — acima da terra, sai da raiz e
    segura as folhas; **folhas** — no alto, presas ao caule.
  - Interação proposta no jogo: ligar (raiz / caule / folhas → "dentro da terra" / "acima da terra, segurando as
    folhas" / "no alto, presas ao caule"), com a foto.
- **ATI-06-q3**
  - Enunciado: "Complete as frases com as palavras do quadro."
  - Itens: banco "SEMENTES - CAULE - RAIZ - FRUTOS - FOLHAS".
    a) "A ____ absorve água e nutrientes do solo."
    b) "O ____ transporta os nutrientes para as folhas e sustenta a planta."
    c) "As ____ fazem fotossíntese e liberam vapor de água no ambiente."
    d) "Os ____ protegem as sementes e ajudam a espalhá-las."
    e) "As ____ dão origem a novas plantas."
  - Formato original: completar com banco de palavras
  - Gabarito: a) **raiz**; b) **caule**; c) **folhas**; d) **frutos**; e) **sementes**.
  - Interação proposta no jogo: completar

---

## ATI p. 7 (PDF 07) — Cap. 11 "As partes das plantas" — Flor, fruto e semente
Estado: ok (rabisco da criança no topo — ignorado)
### Conteúdo
- Cabeçalho: "CIÊNCIAS" · selo "CAPÍTULO 11" · "AS PARTES DAS PLANTAS" · subtítulo "FLOR, FRUTO E SEMENTE" ·
  "NOME: ____ DATA: ____".
- Seis quadros em branco com etiqueta verde: "Raiz" · "Caule" · "Folha" / "Flor" · "Fruto" · "Sementes".
- Rodapé: "CIÊNCIAS" · "SETE 7".
### Questões
- **ATI-07-q1**
  - Enunciado: "Desenhe as partes das plantas de acordo com as legendas."
  - Itens: Raiz · Caule · Folha · Flor · Fruto · Sementes
  - Formato original: desenho (seis quadros)
  - Gabarito: aberta — um desenho de cada parte.
  - Interação proposta no jogo: desenho (guardar: true; um quadro só, com as seis legendas como lembrete)

---

## ATI p. 8 (PDF 08) — Cap. 11 "As partes das plantas" — Flor, fruto e semente (continuação)
Estado: ok (rabisco da criança no topo — ignorado)
### Conteúdo
- Foto redonda de um urucuzeiro: galhinho avermelhado, folhas verdes e muitos frutos vermelhos peludos (espinhos
  moles), dois deles abertos mostrando as sementes vermelhas. Legenda "Urucuzeiro." Crédito "Alexander Canas
  Arango/Shutterstock". Quatro espaços de resposta (como bilhetes de papel) com traços apontando partes da foto.
- Rodapé: "8 OITO" · "2º ANO | VOLUME 4 | CAPÍTULO 11".
### Questões
- **ATI-08-q2**
  - Enunciado: "Escreva o nome das partes da planta indicadas na imagem a seguir."
  - Itens: alto à esquerda (traço para o galhinho, no alto da foto); alto à direita (traço para uma folha); embaixo à
    esquerda (traço para as sementes vermelhas de um fruto aberto); embaixo à direita (traço para um fruto peludo).
  - Formato original: escrever o nome (sem banco)
  - Gabarito (resolvido): **caule** (galho) · **folha** · **sementes** · **fruto**.
  - Interação proposta no jogo: digitar (quatro caixas, com a foto e a indicação de cada parte)
- **ATI-08-q3**
  - Enunciado: "Quais são as funções das diferentes partes das plantas? Escreva no quadrado de cada função a letra da
    parte correspondente."
  - Itens: a) Raiz · b) Caule · c) Folhas · d) Flores — [ ] Produzir frutos e sementes. · [ ] Produzir oxigênio e
    liberar vapor de água. · [ ] Absorver água e fixar a planta. · [ ] Sustentar a planta e transportar nutrientes.
  - Formato original: escrever a letra no quadrado (associar)
  - Gabarito: Produzir frutos e sementes — **d**; Produzir oxigênio e liberar vapor de água — **c**; Absorver água e
    fixar a planta — **a**; Sustentar a planta e transportar nutrientes — **b**.
  - Interação proposta no jogo: ligar
- **ATI-08-q4**
  - Enunciado: "Qual é a função dos frutos e das sementes das plantas?"
  - Itens: quatro linhas.
  - Formato original: resposta escrita
  - Gabarito (resolvido): os frutos protegem as sementes e ajudam a espalhá-las; as sementes dão origem a novas
    plantas (ATI p. 6, q3 d e e).
  - Interação proposta no jogo: escrever (chaves: [['proteg'], ['semente'], ['planta', 'nascer', 'origem']]; modelo
    com a frase acima) — ou escolha, se a sala precisar de mais fechadas.

---

## ATI p. 9 (PDF 09) — Cap. 12 "As plantas se relacionam" — Plantas, outros seres vivos e o ambiente
Estado: ok (sem escrita da criança)
### Conteúdo
- Cabeçalho: "CIÊNCIAS" · selo "CAPÍTULO 12" · "AS PLANTAS SE RELACIONAM" · subtítulo "PLANTAS, OUTROS SERES VIVOS
  E O AMBIENTE" · "NOME: ____ DATA: ____".
- Desenho do ciclo da polinização: abelha pousada numa flor vermelha (corte mostrando estames e pistilo); seta para a
  abelha voando com bolinhas laranja nas patas; seta para uma segunda flor, onde a abelha deixa cair as bolinhas no
  pistilo. Quadros impressos: "Estrutura masculina da flor." (traço para um estame da 1ª flor), "Estrutura feminina
  da flor." (traço para o pistilo da 2ª flor), "Formação do fruto e das sementes." (traço para a base da 2ª flor).
  Quadros a completar: "Processo: ____" (no alto), "Animal: ____" (traço para a abelha da 2ª flor) e
  "Grãos de ____" (traço para as bolinhas nas patas da abelha). Crédito vertical "Composição gerada por Adobe
  Firefly; Scarllet Anderson".
- Rodapé: "CIÊNCIAS" · "NOVE 9".
### Questões
- **ATI-09-q1**
  - Enunciado: "Escreva, nos espaços indicados, as informações que estão faltando no desenho."
  - Itens: banco "PÓLEN - POLINIZAÇÃO - POLINIZADOR"; "Processo: ____" · "Animal: ____" · "Grãos de ____".
  - Formato original: completar com banco de palavras
  - Gabarito: Processo: **polinização**; Animal: **polinizador**; Grãos de **pólen**.
  - Interação proposta no jogo: completar (com a ilustração do ciclo)

---

## ATI p. 10 (PDF 10) — Cap. 12 "As plantas se relacionam" — Plantas, outros seres vivos e o ambiente (continuação)
Estado: ok (página clara/desbotada na foto, mas legível; sem escrita da criança)
### Conteúdo
- Foto: macaco-prego numa árvore, comendo. Crédito vertical (ilegível).
- Rodapé: "10 DEZ" · "2º ANO | VOLUME 4 | CAPÍTULO 12".
### Questões
- **ATI-10-q2a**
  - Enunciado: "Os macacos-prego consomem diversos alimentos, como frutos e sementes. Sobre isso, responda às
    questões propostas. a) O que pode acontecer com as sementes que o macaco-prego deixa cair enquanto se alimenta?"
  - Itens: duas linhas.
  - Formato original: resposta escrita
  - Gabarito (resolvido): elas podem cair no solo, germinar e dar origem a novas plantas, longe da planta-mãe
    (dispersão de sementes).
  - Interação proposta no jogo: escolha ("Podem nascer novas plantas em outro lugar." / "Elas viram pedras." / "Elas
    voltam para a árvore." / "Elas somem.")
- **ATI-10-q2b**
  - Enunciado: "b) Como o macaco-prego e as plantas se beneficiam dessa relação?"
  - Itens: três linhas.
  - Formato original: resposta escrita
  - Gabarito (resolvido): o macaco-prego ganha alimento (frutos e sementes); as plantas têm as sementes espalhadas
    para outros lugares, onde nascem novas plantas.
  - Interação proposta no jogo: escrever (chaves: [['aliment', 'come', 'comida'], ['semente', 'espalh']]; modelo com
    a frase acima)
- **ATI-10-q3**
  - Enunciado: "Complete as frases usando as palavras do quadro a seguir."
  - Itens: banco "SEMENTES – POLINIZAÇÃO – FRUTOS – VENTO / ANIMAIS – DISPERSÃO – PÓLEN – ÁGUA".
    a) "A ____ acontece quando o ____ de uma flor é levado para outra, ajudando na reprodução das plantas."
    b) "A ____ de sementes pode ocorrer pelo vento, pela água ou por animais."
    c) "O ____ ajuda a espalhar sementes leves, como as do dente-de-leão."
    d) "Muitos ____ comem frutos e espalham as sementes por outros lugares."
    e) "Alguns frutos e ____ flutuam na ____."
    f) "As plantas produzem ____, que protegem as sementes e ajudam na dispersão."
  - Formato original: completar com banco de palavras (8 palavras, 8 espaços)
  - Gabarito: a) **polinização**, **pólen**; b) **dispersão**; c) **vento**; d) **animais**; e) **sementes**,
    **água**; f) **frutos**.
  - Interação proposta no jogo: completar

---

## ATI p. 11 (PDF 11) — Cap. 12 "As plantas se relacionam" — Plantas, outros seres vivos e o ambiente
Estado: ok (foto bem clara/desbotada; título do subtítulo e enunciado legíveis com esforço; sem escrita da criança)
### Conteúdo
- Cabeçalho: "CIÊNCIAS" · selo "CAPÍTULO 12" · "AS PLANTAS SE RELACIONAM" · subtítulo "PLANTAS, OUTROS SERES VIVOS
  E O AMBIENTE" · "NOME: ____ DATA: ____".
- Esquema: faixa verde vertical "DISPERSÃO DE SEMENTES" ligada a três quadros:
  - quadro 1 (em branco) ligado a uma foto de taboa soltando sementes brancas e fofinhas no ar;
  - quadro 2 impresso "Pela água" ligado a um quadro grande em branco (para desenhar);
  - quadro 3 (em branco) ligado a uma foto de um bichinho (parece um roedor/esquilo) mordendo uma frutinha vermelha.
- Créditos verticais nas fotos (ilegíveis). Rodapé: "CIÊNCIAS" · "ONZE 11".
### Questões
- **ATI-11-q1a**
  - Enunciado: "Escreva e desenhe as informações que faltam sobre as formas de dispersão de sementes para completar
    o esquema a seguir." (parte escrita: os dois quadros em branco ligados às fotos)
  - Itens: quadro ligado à foto da taboa · quadro ligado à foto do bichinho com a fruta.
  - Formato original: escrever no quadro
  - Gabarito (resolvido): taboa — **Pelo vento**; bichinho — **Pelos animais**.
  - Interação proposta no jogo: completar (banco "Pelo vento / Pelos animais / Pela água"; "Pela água" já vem
    impresso, fica como distrator) com as duas fotos.
- **ATI-11-q1b**
  - Enunciado: o mesmo (parte do desenho: o quadro grande ligado a "Pela água").
  - Itens: quadro em branco.
  - Formato original: desenho
  - Gabarito: aberta — ex.: coco boiando no mar ou no rio, semente levada pela correnteza.
  - Interação proposta no jogo: desenho (guardar: true)

---

## ATI p. 12 (PDF 12) — Cap. 12 "As plantas se relacionam" — Plantas, outros seres vivos e o ambiente (continuação)
Estado: ok (sem escrita da criança)
### Conteúdo
- Texto (em quadro bege), transcrito na íntegra:

  > Barrigapé sozinho ficou, e pensando. Voar? [...] Mas como? Um caramujo já não tem pernas, nem braços, nem patas,
  > nem mãos... Só tem aquela barriga chata que se arrasta pela terra... Asas então... É mesmo um sonho maluco.
  >
  > Mas pensar muito nem foi preciso.
  >
  > O vento inventou de ventar, de ventar muito no brejo.
  >
  > E Barrigapé viu que as folhas secas espalhadas pelo chão começavam a se mexer, a sussurrar, a cochichar...
  >
  > E se mexiam, se remexiam, se remelexiam, chacoalhadas pelo vento. Até que ficou mais forte, cada vez mais violento
  > o movimento de valsa do vento veloz... E as folhas começaram a subir, a subir bem alto, levadas pela ventania.
  >
  > Barrigapé não perdeu tempo. Viu que pertinho dele estava uma enorme folha seca, larga, fininha. Bom de cálculos,
  > sabia: seu peso de caramujinho não ia ser problema para o vento. Se arrastou como pôde e se grudou na haste da
  > folha, com um pouco daquela baba que só os caramujos têm. Foi justo o tempo... *Vuuuuuuuuuuuuuuuu!*

  Fonte: "BAGNO, Marcos. *Caraminholas de Barrigapé*. 2 ed. São Paulo: Maralto Edições, 2020."
- Decorativa: folhas verdes voando num vento azul no pé da página. Crédito "Composição gerada por Adobe Firefly;
  Scarllet Anderson". Rodapé: "12 DOZE" · "2º ANO | VOLUME 4 | CAPÍTULO 12".
### Questões
- **ATI-12-q2a**
  - Enunciado: "Leia o trecho do livro Caraminholas de Barrigapé a seguir. a) Qual parte da planta Barrigapé usou
    para voar?"
  - Itens: uma linha.
  - Formato original: resposta escrita
  - Gabarito: **a folha** (uma folha seca, larga e fininha).
  - Interação proposta no jogo: digitar (certas: ['folha', 'a folha', 'folha seca', 'uma folha seca'])
- **ATI-12-q2b**
  - Enunciado: "b) Sublinhe a frase que explica como o vento leva as folhas pelo ar."
  - Itens: o texto.
  - Formato original: sublinhar no texto
  - Gabarito (resolvido): **"E as folhas começaram a subir, a subir bem alto, levadas pela ventania."** (aceitar
    também, como opcional, "E se mexiam, se remexiam, se remelexiam, chacoalhadas pelo vento.").
  - Interação proposta no jogo: marcar (marca: 'sublinhar'; alvo obrigatório a frase das folhas subindo; a do
    "chacoalhadas pelo vento" como alvo opcional)
- **ATI-12-q2c**
  - Enunciado: "c) Além de folhas, o vento pode carregar outras partes das plantas. Assinale a parte que é carregada
    no processo de dispersão."
  - Itens: [ ] Frutos · [ ] Sementes · [ ] Galhos
  - Formato original: marcar X
  - Gabarito: **Sementes**.
  - Interação proposta no jogo: escolha
- **ATI-12-q2d**
  - Enunciado: "d) Além da dispersão, o vento também pode realizar a polinização. Explique como isso acontece."
  - Itens: duas linhas.
  - Formato original: resposta escrita
  - Gabarito (resolvido): o vento leva o pólen de uma flor para outra flor.
  - Interação proposta no jogo: escrever (chaves: [['polen'], ['flor']]; modelo "O vento leva o pólen de uma flor
    para outra.") — ou escolha.
