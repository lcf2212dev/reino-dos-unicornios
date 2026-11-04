/nova-feature

# 1. Nome
casa capricho

# 2. Tipo
[x] Ajuste ou correção de algo que já existe (os desenhos dos móveis da Minha Casa)

# 3. O que eu quero
A partir da branch main atualizada, melhore todos os itens da "Casa". Deixe mais bonito, mais fidedigno, etc, seja
criativo (texto do Leandro).

# 4. Por que
A casa é o prêmio das matérias do 4º bimestre: cada móvel é uma conquista dela. Móvel caprichado, que parece de
verdade, dá orgulho de decorar e vontade de ganhar o próximo.

# 5. Como a Mariana usa, passo a passo
1. Ela entra na Minha Casa (térreo ou 2º andar) e vê os móveis que já colocou, agora mais bonitos.
2. Ela abre o modo decorar ou ganha um kit ou móvel novo: as capas e miniaturas já mostram o desenho novo.
3. Tocar num móvel continua fazendo o que já fazia (sentar, deitar, ligar, abrir, beber, comer, banho, cozinhar).
4. Nada muda de lugar: o que ela arrumou continua exatamente onde estava.

# 6. Onde fica no reino
Dentro da Minha Casa (`casa` e `casa-2`), na escolha de kit, na escolha de móvel e no modo decorar.
Como ela acha a novidade: é só entrar na casa (ou abrir o modo decorar).

# 8. Personagens e falas
Nenhum personagem nem fala nova.

# 9. Prêmios
Nenhum (o mesmo de hoje).

# 10. Números que eu quero poder mudar depois
Nenhum.

# 11. O que NÃO pode mudar
- Save: nada muda. Mesmos ids de kit, item e objeto; mesma pegada (`w`, `h`), `solido`, `alto`, `parede`, `plano` e
  número de direções de cada móvel, para nenhuma peça colocada ficar inválida e voltar para a caixa.
- O que cada móvel faz ao toque (casa.md §13) e o lugar onde ela senta, deita, toma banho, cozinha (as tabelas de
  `sistemas/casa-usos-poses-*.js` e `banho-medidas.js` continuam valendo).
- Movimento de sempre (casa.md §13.7) e as camadas (§4.6): os mesmos móveis se mexem, parados sem animação.
- A cor principal de cada móvel (ela reconhece o sofá coral, a poltrona amarela, a cama rosa...).

# 12. Aparelhos
[x] celular   [x] tablet   [x] notebook

# 13. Pronto quando
- [ ] os 86 móveis (6 kits e 42 avulsos) e a caixa de mudança ganham volume (tampo, frente e lado em 3 tons ou mais),
      textura do material (veio de madeira, costura de tecido, brilho de vidro, metal e louça) e sombra de chão
- [ ] cada móvel parece o objeto de verdade, com os detalhes que o identificam (bocas e botões do fogão, puxadores,
      torneira e cuba, caixa acoplada do vaso, molas e travesseiros...)
- [ ] as 4 direções de cada móvel são o mesmo objeto visto de lados diferentes, no mesmo capricho
- [ ] ligado/aberto (TV, lareira, geladeira, armários, luz...) e o movimento de sempre combinam com o desenho novo
- [ ] ela sentada, deitada, no banho, no chuveiro e cozinhando continua no lugar certo do móvel
- [ ] fotos de cada cômodo mobiliado no celular, no tablet e no notebook
- [ ] e2e: muda só o que mostra móvel (escolha de kit, escolha de móvel, modo decorar)

# 14. Decisões (decidido pelo Claude)
- "Itens da Casa" = os móveis (kits e avulsos) e a caixa de mudança. A fachada, as paredes, os pisos e as janelas
  ficam como estão: os pisos e paredes são estilos do motor usados em todo prédio.
- Pegada e ids não mudam (save da Mariana); o `topo` (o quanto o desenho sobe acima da pegada) pode crescer quando o
  móvel pede (um armário alto, um dossel).
- Cada cômodo vira uma frente (a peça do kit e os avulsos do mesmo cômodo juntos, para o cômodo combinar); a caixa de
  mudança vai com a Sala de Jantar.

# 15. Até onde ir
Padrão: construir, testar, pôr na main e mandar para o GitHub (a Vercel publica sozinha).
