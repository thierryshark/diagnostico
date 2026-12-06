# Melhoria diária do site, por blocos da jornada (atualizado 05/12/2026)

## Como funciona
- O trabalho anda por BLOCOS da jornada do cliente, não por detalhes soltos. Cada bloco é uma etapa inteira
  (entrada, descoberta, decisão, carrinho, confiança, recompra) e é fechado de ponta a ponta antes de passar ao próximo.
- Cada dia avança uma parte relevante do bloco atual, feita no rascunho "próximo", conferida no computador e no celular,
  e só vai ao ar com o OK do Thierry.
- Método: antes de mexer, olhar o número da etapa (funil do VisitsOverviewDaily por dispositivo) e a causa provável
  (chef-conversao: clareza em 3 segundos, prova, preço e frete, botão, dúvidas que travam, atrito).
  Depois de publicar, comparar 14 dias antes e 14 dias depois, no mesmo dia da semana (avisar quando a data de campanha contamina a comparação).
- Público: maioria 35+, muita gente mais velha. Regra de escrita e visual: letra grande (16 px no texto do celular),
  palavras simples, ícone sempre com texto ao lado, nada escondido atrás de gesto, informação curta e suficiente.
  Sem pop-up que cubra a tela. Responder a objeção antes de ela aparecer.

## Erros reportados pelo Thierry
Todo erro que o Thierry contar entra aqui com data e onde aconteceu.
EMERGENTE (impede compra, preço errado, página quebrada, informação falsa no ar): corrigir na hora, no mesmo dia, e avisar.
Os demais entram no bloco correspondente e são corrigidos na ordem.
- (nenhum registrado ainda)

## Dados de partida (30 dias até 01/12/2026, inclui a Black)
Celular: 1.544 em produto > 456 no carrinho (30%) > 268 começaram a finalizar (59% de quem pôs no carrinho) > 216 no frete > 141 no pagamento.
Computador: 516 em produto > 128 no carrinho (25%) > 76 começaram a finalizar > 48 no pagamento.
Maiores perdas: produto para carrinho (7 em 10 não adicionam) e carrinho para finalizar no celular (4 em 10 desistem).

## Blocos (ordem de prioridade)

### Bloco 0. Pendentes de publicação e decisão
- [x] 01/12: v38 (cabeçalho fosco e Clube Chef em vidro) no ar, conferido no site publicado.
- [ ] Linha Verão no menu e redirecionamento de /presentes-de-natal/: aguardando decisão.

- [x] 01/12: v39 (cabeçalho fosco no celular e menu do celular compacto com WhatsApp) no ar, conferido.
- [x] 01/12: v40 (menu do celular espaçado; corrige "Para você agora" por cima de "Acessórios" no iPhone) no ar, conferido.
- [x] 01/12: menu nativo "Monte seu presente" (principal e Seu espaço) agora leva ao montador /monte-seu-presente/#cml-mt (feito no painel, já no ar).
- [x] 01/12 (no ar, conferido): v41 (links do Monte seu presente no código, sacola e carrinho do celular: fotos, quantidade, entrega, Complete o seu pedido, combo, bolinha do cashback): publicado.
- [x] 01/12: v41 inclui também o brinde do Cashing (chaleira acima de R$ 599): cores da Chef, sem botão flutuante no celular, linha na sacola e no carrinho.
- [x] 01/12: v41 inclui também os cartões da sacola e do carrinho resumidos (frete, brinde, cashback, Pix) com botões do mesmo tamanho (96x44, oliva).
- [x] 01/12: v42 (no ar, publicado pelo Thierry) (brinde minimizado: etiqueta "Brinde" no canto que abre a janela; aviso grande do Cashing escondido; sacola e carrinho só com o contador): aguardando OK. Rascunho 15020912.
- [x] 01/12: v43 (lixeira da sacola com 1 item; caixa de quantidade no computador): no ar (publicado, visto em 02/12).
- [x] 02/12: v44 (dúvidas rápidas na página de produto, Bloco 1): publicada pelo Thierry em 02/12. Comparar 14 dias depois (16/12), avisando que a semana de base teve a Black.
- [x] 02/12: v45 (telefone e WhatsApp oficial em todo o site: (47) 99157-1974, com o 9 na frente; o botão de ligar do Contato ligava para o número sem o 9): aguardando OK. Rascunho 15025162, pacote a56a0fa. A v42 foi apagada pelo Thierry.
- [x] 02/12 (publicado e conferido no ar: pacote e css 097d87e, faixas e brinde ok; v48 não existe, nenhuma outra conversa mexeu neste rascunho). v43 e v45 WhatsApp apagados; ficam só o publicado e a v44 (anterior, para voltar). Regra: rascunho novo só é criado a partir do publicado, um por vez. Rascunho 15025163 ("v45 Faixas de quantidade e WhatsApp", pacote ea5290d) = v45 do WhatsApp + faixas "Mais pacotes, menos por pacote" simples (quantidade e total, selo de desconto só na maior; pacote 097d87e). Basta publicar este; o 15025162 fica sobrando.
- [ ] Investigar: no carrinho (/comprar/) o final do pack.js não chega a rodar (algo no meio do pacote para a execução). O brinde foi posto no começo do pacote para não depender disso.
- [ ] Atenção: com a troca de endereço para /monte-seu-presente/, os códigos que testam /presentes-de-natal/ (frete por região, passos, #cml-natal) não rodam mais nessa página. Revisar se algo da página de Natal deixou de funcionar.
- [ ] Limpeza: o custom_css do cabeçalho ainda tem estilo antigo do menu do celular (botões com borda), hoje anulado pelo site.css. Tirar numa próxima versão.

### Bloco 1. Decisão: página de produto (maior perda, 7 em 10 não adicionam ao carrinho)
- [ ] "Em 10 segundos" logo abaixo do preço (02/12: já existe em parte, o bloco "Para quem é" com Ideal para, Sabor, Cafeína e Rende, e o preço por xícara; falta conferir se está perto o bastante do preço no celular e se aparece em todos os chás): para que momento é, sabor, quanto rende (em xícaras), preço por xícara, tem ou não cafeína. Ícone com texto, uma linha cada.
- [x] 02/12 (rascunho v44, 15025030; pacote e site.css no commit 96a187b): dúvidas rápidas na página de produto, lidas da ficha técnica de cada produto (nada fixo por produto, nada inventado). Chás mistos (os 11 e a lata Durex): "É saquinho ou erva solta?" (aberta, com link do infusor), como preparar, "Quanto rende?" (do campo Rendimento), "Tem cafeína?" (só quando a ficha diz), "Tem açúcar ou conservantes?" (Maturidade: adoçado com stévia), grávida/amamentando/remédio (consultar médico ou nutricionista), "Quando chega na minha região?" (aponta o calculador de CEP), "E se eu não gostar?" (15 dias para troca de lacrado, 7 dias para desistir, link da política) e "Serve de presente?" (link Monte seu presente). Trouxinha, chá na fruta, Chocoleve e kits recebem as que valem para eles. Saíram as repetidas da lista geral (preparo, rendimento, conservantes, meios de envio, reduzir o café). Letra das dúvidas 16 px (antes 14 e 14,5), link sublinhado. Conferido em 390 px e 1024 px: sem vazamento lateral, sem erro novo no console.
  - CORRIGIDO junto (informação errada no ar): a Durex 80 g (lata) dizia "Quanto rende um pacote de 40 g? Rende até 20 xícaras"; agora diz "Rende 40 xícaras por lata".
  - Número antes (para comparar 14 dias depois de publicar; 25/11 a 01/12, semana da Black): produto para carrinho no celular 409 > 184 (45%); no computador 137 > 46 (34%). Semana anterior (18 a 24/11): celular 365 > 128 (35%), computador 82 > 31 (38%).
  - Sobra: na trouxinha o preparo sai "Use 1 trouxinha (por xícara) para cada xícara" (texto antigo do preparo, corrigir na ficha ou no código); a Infusão na Tangerina não tem preparo nem rendimento na ficha técnica, então essas duas dúvidas não aparecem nela.
- [ ] (antigo, mantido como referência) Dúvidas rápidas que derrubam objeção, por tipo de produto (chá misto, chá na fruta, Chocoleve, granola, kit): "é saquinho ou erva solta?", "como preparo?" (3 passos com desenho), "quanto rende?", "tem açúcar ou cafeína?", "gestante e quem toma remédio", "quanto tempo chega na minha região?", "e se eu não gostar?" (troca), "serve de presente?". Curto, aberto por padrão só o essencial.
- [ ] Prova social perto do botão: nota e número de avaliações reais do produto, e "X pedidos" só com dado real.
- [x] 04/12 (rascunho v74): Botão de compra no alcance do polegar no celular (barra fixa embaixo com preço e "Adicionar"), sem cobrir informação.
  - 03/12: a barra fixa já existe no celular (nome, preço, WhatsApp, Comprar), mas o nome sai cortado com reticências ("Chá Misto Seren...") e o botão do WhatsApp é só ícone, sem texto. Próximo passo deste item: tirar o nome cortado (deixar o preço) e dar texto ao WhatsApp ou tirá-lo da barra, já que agora há o link com texto abaixo do Comprar.
  - [x] 04/12 (tarefa diária, rascunho v74, tema 15039833, pacote bb2b923): barra fixa de compra fechada em todos os produtos. WhatsApp com a palavra escrita ao lado do ícone (no celular, ícone em cima e "WhatsApp" embaixo, 14 px, área de 50 px de altura; no computador, botão com ícone e texto). Opção escolhida cabe numa linha em 360 px ("Caixa com 10 fatias" quebrava em duas): botão Comprar um pouco mais estreito e espaçamento menor só no celular. O nome já não saía mais cortado (corrigido na v60).
  - [x] 04/12 (mesmo rascunho): título da página de produto terminava com vírgula ("Chá Misto Sereníssimo,") desde que os nomes ganharam ", 40 g" no cadastro (v63); a vírgula sai antes de separar a gramatura. Estava no ar.
  - [x] 04/12 (mesmo rascunho, vale para o site todo): em celulares de 360 px (muitos Android) a sacola do cabeçalho caía para uma segunda linha (faltavam 2 px). Espaço entre os ícones do topo de 20 para 12 px até 380 px de largura. Estava no ar.
  - Conferido em 04/12: 30 produtos (12 chás, Chocoleves, kits, xícaras, chaleiras) em 390 e 360 px: título sem vírgula, sacola na mesma linha do logo, nada vazando, Comprar e WhatsApp com 50 px de altura, opção ou nome no máximo em 2 linhas (opção sempre em 1), "40 g" nunca separado; computador conferido no Kit Ternura; console sem erro no produto e na home.
  - Número antes (para comparar 14 dias depois de publicar): produto para carrinho, 27/11 a 03/12: celular 344 > 144 (42%), computador 142 > 45 (32%). Semana anterior (20 a 26/11, Black): celular 372 > 155 (42%), computador 95 > 39 (41%).
- [x] 05/12 (tarefa diária, rascunho v76, tema 15044031, pacote 1e9bb7b): prazo de Natal e frete grátis pela região do CEP do cliente, em todos os produtos e na sacola. Antes, com CEP de SC, a página dizia ao mesmo tempo "frete grátis a partir de R$ 299 para a sua região" (calculador), "a partir de R$ 249 em SP" (quadro de garantias) e "peça até 17/12 em SP" (Natal), três números de regiões diferentes. Agora, quando o CEP já foi informado (ou é calculado na página), a linha do Natal diz o prazo da região ("peça até 13/12 na sua região", SP continua "em SP"; região com prazo vencido: "Na sua região, o pedido de hoje chega depois do Natal") e o quadro diz "a partir de R$ 299 na sua região". Trocar o CEP atualiza as duas linhas na hora. Sem CEP, tudo continua como antes (SP como referência e "ver sua região"). A região vem só do CEP mostrado no calculador (localStorage cmlReg, gravado pelo módulo cml-extra#27, que agora avisa os outros com o evento "cml:reg"); função global window.__cmlRegiao.
  - PUBLICADO: v76 no ar desde 05/12 às 21h36 (horário de Brasília), com o pacote 1e9bb7b (OK do Thierry). Temas: v76 no ar, v75 anterior, v77 (15054054) é o rascunho de trabalho. Comparar 14 dias depois: 19/12.
  - Conferido: CEP de SP (01310100: 17/12 e R$ 249 em SP), Manaus (69005000: 08/12 e R$ 599) e Florianópolis (88070400: 13/12 e R$ 299), trocando na própria página; Sereníssimo, Trouxinha de Maçã, Durex, Kit Ternura e Laranja Chocoleve em 390 px e Sereníssimo em 360 px e no computador: nada vaza da tela, texto 14 px, console sem erro. CEP do Thierry (88070400) deixado como estava.
  - Número antes (para comparar 14 dias depois de publicar): 28/11 a 04/12: produto para carrinho celular 281 > 114 (41%), computador 121 > 33 (27%); carrinho para finalizar celular 114 > 63 (55%), computador 33 > 22. Semana anterior (21 a 27/11, Black): produto para carrinho celular 402 > 173 (43%), computador 119 > 52 (44%).
  - Novo: o computador caiu de 44% para 27% em produto para carrinho na última semana (pode ser o fim da Black; acompanhar).
  - Sobra: no celular, "a partir de R$ 299 na sua região" ocupa 3 linhas no quadro de garantias (como "Desconto no Pix"); a home ainda diz "de R$ 249 em SP" no quadro de benefícios (Bloco 4).
- [x] 03/12 (rascunho v60, tema 15033461, pacote 3d51ebc): ajuda humana logo abaixo do Comprar em TODOS os produtos: "Dúvidas? Chamar no WhatsApp" (47) 99157-1974, mensagem pronta com o nome do produto. O link já existia no pacote, mas um módulo (cx8) o escondia; o esconderijo saiu (pacote, site.css e fonte/src). Letra 16 px (antes 14 px a 75%), área de toque 44 px, cabe numa linha em 360 px.
- [x] 03/12 (mesmo rascunho v60): "Para quem é" dos 12 chás mistos conferido com a ficha técnica de cada um (modelo templates/pages/product.json, bloco custom_dq, tabela C). Corrigido o que não batia:
  - Sereníssimo: dizia "melissa, camomila e hortelã" logo abaixo do subtítulo "melissa, camomila, passiflora e alfazema"; agora "melissa, camomila e alfazema". Ideal para: "Antes de dormir" (ficha: 30 minutos antes de dormir; antes "Noite e depois das refeições").
  - Ciclo: dizia "para o dia a dia" e não avisava da artemísia; agora "para os dias do ciclo" e "Não use na gravidez nem se estiver tentando engravidar: contém artemísia" (está na ficha).
  - Lactação: sabor "Anisado e floral" com jasmim (antes "Herbal"). Gestação: "Qualquer hora" e sabor "Suave e cítrico" (ficha), antes "à noite" e "Floral".
  - Estética: saiu "depois das refeições" (soava como promessa digestiva; a ficha diz manhã e tarde); cafeína "Só traços". Maturidade: "Manhã e tarde" (ficha). Performance: "Início da tarde", cafeína "Tem, mais suave que a do café" (ficha).
  - Textos curtos para caber numa linha (Pós-treino, Dias frios, Mentolado, Todo dia). No celular (até 440 px) os 4 cartões viram 4 linhas (rótulo à esquerda, valor à direita, 16 px): antes, em 360 px, quase todo valor quebrava em duas linhas dentro de cartões de 132 px. Vale também para trouxinhas, granolas, Chocoleve e acessórios.
  - Conferido: 12 chás, Laranja Chocoleve, Ternura e Trouxinha de Maçã em 390 e 360 px (link do WhatsApp em uma linha, 44 px, sem vazamento lateral) e no computador; console sem erro. Única quebra que sobra: "Castanhas e amendoim" da Granola Nuts em 360 px.
  - Número antes (para comparar 14 dias depois de publicar): produto para carrinho, 26/11 a 02/12 (ainda com a Black): celular 407 > 191 (47%), computador 145 > 50 (34%). Semana anterior (19 a 25/11): celular 379 > 131 (35%), computador 90 > 34 (38%).
- [ ] Novo (04/12): no celular, a faixa "Acompanhe aqui sua última compra" fica parada por cima do topo da foto do produto e do conteúdo ao rolar (tem X para fechar). Descobrir de onde vem (app ou tema) e levar para dentro do fluxo da página, sem cobrir nada.
- [x] 05/12 (resolvido no item acima, rascunho v76): na página de produto apareciam dois valores de frete grátis perto um do outro: "Frete grátis para a sua região em compras a partir de R$ 299,00" (calculador, pela região do CEP) e "Frete grátis a partir de R$ 249 em SP" (quadro de garantias). Não é erro, mas confunde; deixar um texto só, que diga a região.
- [ ] Conferir: o preço riscado "de R$ 59,00" dos chás (-34%) precisa ser preço praticado de verdade antes (regra do "de/por"). Perguntar ao Thierry.
- [ ] Na página de produto o tema ainda guarda avisos de estoque ("Última peça!", "Restam apenas 35 em estoque!") dentro do formulário; hoje escondidos. Se algum dia aparecerem, conferir que o número é real.

### Bloco 2. Carrinho (4 em 10 desistem no celular)
- [ ] Frete e prazo visíveis antes de finalizar; faixa "faltam R$ X para frete grátis em <região>".
- [ ] Botão "Finalizar compra" sempre visível no celular; nada por cima dele.
- [ ] Sugestão de complemento (no máximo uma) que faça sentido: chá + laranjinha, xícara, cartão para presente.
- [ ] Segurança em uma linha: Pix com 5% de desconto, até 5x, troca garantida, nota 5,0 no Google.
- [ ] Conferir o aviso "É um presente de Natal?" (carrinho de teste, esvaziar depois).

### Bloco 3. Descoberta: categorias, busca e "Encontre seu chá"
- [ ] Cartão de produto com a informação que decide: momento do dia, sabor e rendimento, sem poluir.
- [ ] Caminhos por necessidade para quem não conhece chá: "para dormir melhor", "para o dia a dia", "para presentear", "sem cafeína" (sem promessa de saúde).
- [ ] "Encontre seu chá" oferecido em mais pontos (categoria de chás, produto, carrinho vazio).
- [ ] Busca sem resultado nunca em página vazia: sugerir os mais pedidos.

### Bloco 4. Entrada: home e banners
- [ ] Entender em 3 segundos o que a Chef vende e para quem; atalhos grandes por momento e por presente.
- [ ] Mais pontos de contato para compra: cada bloco da home termina num botão claro para um produto ou categoria.

### Bloco 5. Confiança e contato
- [x] 02/12: número oficial do site é (47) 99157-1974 (decisão do Thierry). Na tela o cliente já via o final 1974 (o código troca o 99272-6557 que ainda está no texto da página de trocas), mas escrito sem o 9 e com o botão de ligar sem o 9; corrigido na v45.
- [ ] Painel (Thierry): o texto da página "Política de troca" ainda traz (47) 99272-6557 por baixo, e o telefone de contato da loja está cadastrado como 4791571974 (sem o 9; aparece no Contato como link de ligar). Trocar os dois por (47) 99157-1974. Depois disso, a troca automática do número no código pode sair.
- [x] 02/12: Chá Misto Maturidade, "zero açúcar" trocado por "sem açúcar" na ficha técnica (descrição antiga em notas/descricoes-antigas/).
- [ ] Quem somos curto (família, produção em Santa Catarina, feito à mão) visível nas páginas de decisão.
- [ ] Captação de contato sem pop-up agressivo (faixa ou bloco no rodapé e no carrinho vazio).
- [ ] Política de troca e prazos explicados em linguagem simples.

### Bloco 6. Velocidade e saúde técnica (entra em todo bloco quando atrapalhar)
- [ ] 02/12: a montagem pelo fonte (node build2.mjs) não reproduz mais o pacote publicado: o sites.json está velho desde a v35 (a montagem quebra no cml-extra.js) e, mesmo corrigido, o resultado fica cerca de 15 KB menor no site.css e 6 KB no pack.js (faltam os acréscimos 41, 42 e 43 e as fontes no jsDelivr). Desde a v42 as versões são feitas editando direto o pack.js e o site.css publicados, e a mesma mudança vai também para fonte/src. Antes de enxugar o pacote, juntar de novo fonte e publicado.
- [ ] 02/12: a página de produto chama api.cashing.com.br/api/discounts/v2 e recebe 404 (erro do app do Cashing, não do tema).
- [ ] PageSpeed (celular) da home, de um produto e de uma categoria: nota e pior item.
- [ ] Imagem do botão de cashback do Cashing (1,8 MB em todas as páginas): trocar pela versão leve site-v19/img/moeda-cashback-400.webp.
- [ ] Enxugar o pacote (pack.js cerca de 715 KB, site.css cerca de 590 KB) com a lista do fonte/LEIA.md.
- [ ] Classe antiga "cml-blk" (nome da Black) renomeada e regras escuras que sobraram apagadas.
- [ ] Fotos que passam pelo redimensionador do Supabase trocadas por arquivos fixos.
- [ ] Página Linha Verão: "nossa cozinha" para "nossa produção".
- [ ] Tirar do repositório público os cerca de 11 MB de node_modules em site-v19/fonte.

### Bloco 7. Recompra (depois que os anteriores estiverem fechados)
- [ ] Página da conta e e-mails pós-compra levando à recompra do mesmo produto.

- [x] 02/12: carrinho (/comprar/) piscava na Entrega: 3 laços de atualização (etiquetas Mais em conta/Mais rápido brigando com os nomes das entregas; resumo do passo reescrito sem parar por causa do espaço que não quebra; cartão do cashback). Tirei as etiquetas, guardei as comparações: 0 alterações em 3 s (antes 76 a 214). Passo 3 sem sugestões some; o botão Ir para o pagamento ficou só o do total. No rascunho v46 15025362 (pacote eb66f13). Aguardando OK.
- [ ] Celular: a etiqueta flutuante Brinde cobre o texto do cartão da chaleira no fim do carrinho.
- [ ] Stroopwafel: descrição diz 2, 4 ou 6 unidades, mas as opções são 2, 4 e 8.

- [x] 02/12: brinde Stroopwafel (Ternura e Flowers): o Cashing não deixa escolher opção do produto, então criei o produto "Stroopwafel de brinde (1 unidade)" (não listado, R$ 14,50, sem controle de estoque) e troquei o brinde da regra STROOP. Testado no ar: entra sozinho no carrinho, sem escolha de quantidade, com desconto de -R$ 14,50.
- [ ] Carrinho: os cartões "Chaleira de brinde: faltam" e "Stroopwafel no Pix: faltam" contam o preço do brinde no subtotal (faltam R$ 14,50 a menos). E a linha do brinde mostra R$ 14,50 em vez de "Grátis".

- [x] 02/12: v46 (carrinho sem piscar + páginas da live) publicado. v44 apagado. Temas: v46 no ar, v45 anterior, v47 rascunho.
- [ ] 02/12: rascunho v47 15025772 "Vitrines com 2 por linha no celular": Presentes de Natal (/monte-seu-presente/) com kits e linhas exclusivas em 2 por linha no celular (foto quadrada, nome, preço, botão; lista do que vem fica na página do kit). Página da live: "1 pacote de Stroopwafel" virou "1 Stroopwafel". Categorias já eram 2 por linha. Aguardando OK.

- [x] 02/12: Kit Ternura leva 4 roscas de Maçã Chocoleve e 4 fatias de Laranja Chocoleve (Thierry). Página do produto já dizia 4; página de Presentes de Natal corrigida no rascunho v47 (antes 5 un. e 5 fatias).
- [ ] Ternura: texto alternativo da 6ª foto ainda diz "5 fatias". Só dá para trocar no painel, e salvar o produto no painel regrava a descrição (regra: não editar descrição pelo painel). Pedir ao Thierry ou achar outro caminho.

- [x] 02/12 11h: v47 publicado e conferido no celular (kits de Presentes de Natal 2 por linha, Ternura com 4 roscas e 4 fatias). v45 apagado. Temas: v47 no ar, v46 anterior.
- [ ] Páginas da live (/live-stroop/ e /live-natal/): o código está no tema, mas as categorias "Live Stroop" e "Live Natal" não existem na loja, então os endereços dão página não encontrada (feito em outra conversa).

- [x] 02/12 11h30: v48 publicado; v46 apagado (no ar v48, anterior v47). Rascunho v48 15026195 "Sem as paginas da live": código das páginas da live (/live-stroop/ e /live-natal/) tirado da categoria (Thierry vai passar o novo plano da live). Conferido: categoria Chás normal. Aguardando OK para publicar.

- [x] 02/12 11h55: v49 publicado pelo Thierry e conferido no ar (pacote 608d878); v47 apagado (no ar v49, anterior v48). Rascunho v49 15026294 "Enquadramento geral" (pacote 608d878): janela Seus presentes com botões empilhados dentro do cartão e sem reticências; opções do produto numa linha (Caixa com 10 fatias); preços da página Presentes de Natal sem quebra; carrinho: linha "Brinde: Stroopwafel" e aviso da chaleira descontando o brinde. Auditoria automática de 20 páginas em 390 e 1280 px feita. Aguardando OK.
- [ ] Checkout (plataforma): item do brinde mostra "gifts: 19167" (propriedade do Cashing) e nomes quebram na coluna do resumo; ver se o Cashing deixa esconder a propriedade.
- [ ] Sacola (gaveta): "Frete grátis: faltam" ainda conta o preço do brinde.

## 02/12/2026: páginas da live (v50 e v51 publicadas)
- Stroopwafel grátis: /stroopwafel-gratis/ (categoria 42422267, modelo STROOP). Chaleira grátis: /chaleira-gratis/ (categoria 42422268, modelo CHALEIRA). Fora de todos os menus.
- v51: o Kit Natal Feliz não traz variantes na vitrine (tabela de preço por quantidade); a página busca na página do produto. Testado: carrinho família R$ 677,16 com chaleira e frete grátis; sacola esvaziada.
- Apagar as duas páginas cerca de 09/12 (Thierry pediu uma semana): apagar as categorias e os modelos category.STROOP/CHALEIRA no próximo rascunho.
- Fila: o selo flutuante "Brinde" cobre a etiqueta do primeiro card no celular.

## 02/12/2026 (noite): auditoria de 200 melhorias
- Lista completa no documento "Site Chef Mais Leve: 200 melhorias" (https://claude.ai/artifact/HWvDSBiBJVubW5VPBjdBi3).
- Bloco 1 (itens 1 a 12) no rascunho v52 (tema 15030132), pacote 3a8aefb: cabeçalho opaco, brinde na barra do celular, produto sem botão flutuante, R$ com espaço, "Até 10% OFF", preço do Natal Feliz no Monte, faixa do topo para /monte-seu-presente/#prazos, sacola vazia com caminhos, rodapé. Aguardando validação do Thierry para publicar.
- Redirecionamento 301 /presentes-de-natal/ -> /monte-seu-presente/ preparado, bloqueado até o OK do Thierry.
- 02/12 20h40: v52 publicada (tema 15030132), com a página Seja creator (category.CREATORS.json) trazida do rascunho paralelo "v52 Pagina Seja creator", que foi apagado. Temas: v52 no ar, v51 anterior. Itens 13 a 200 da lista continuam pendentes.
- 02/12 21h: 301 /presentes-de-natal/ -> /monte-seu-presente/ ativo (OK do Thierry). SEO de Encontre seu chá, Monte seu presente e Presentes corporativos reescrito no admin.
- Rascunho v53 (tema 15031200, pacote c22b3c7), aguardando OK para publicar: limpeza de código morto (faixa antiga desligada, seção vazia do montador antigo, regras de Ofertas/Presentes-de-natal no menu em home, categoria, produto e busca, cartão Ofertas dos informativos), selo "Lançamento" do menu em 14 px, "Para fãs de chá", link Presente de Natal direto, carrossel 7 s parando ao tocar e respeitando reduzir movimento, brinde do Cashing depois do preço no produto, botão Comprar alinhado na base da vitrine.
- Pendente de bloco próprio: reconstruir o pack.js sem módulos mortos da Black (of3, cml-black) e da página antiga de Natal (cml-natal, natf, natw); categoria Ofertas ainda visível e no caminho (breadcrumb) do Laranja Chocoleve.
- 02/12 21h10: bloco 5 no mesmo rascunho v53 (pacote 62acd5c): rodapé mais legível, atalhos em 400, selo Novo em 14 px, avaliações em caixa alta exibidas em letras normais. Fonte do Google não sai: o tema só aceita fontes do Google na configuração (checkout também usa).
- 02/12 21h40: v53 publicada (v52 fica como anterior). /ofertas/ redireciona para a home e a categoria Ofertas foi ocultada; excluir a categoria (40 produtos ligados, aparece no caminho do Laranja Chocoleve e de outros) ficou bloqueado até confirmação explícita do Thierry. Ordem das vitrines Chás, Snacks e Kits já era "Mais vendidos" (nada mudou).
- Rascunho v54 (tema 15031472, pacote 1ae8a86): saiu a contagem da Black (rodava a cada segundo nas páginas de kit), o marcador do WhatsApp de Natal antigo e 7,7 KB de visual da página de Ofertas e da página antiga de Natal. Comparado com o site no ar em home, Ternura, Kits e Monte (celular e computador): igual; diferenças só no carregamento assíncrono do Ternura, que variam também no site no ar.
- 02/12 23h20: categoria Ofertas excluída (OK do Thierry); caminho do Laranja Chocoleve agora é Início > Snacks > Chocoleve. v54 publicada (v53 anterior). Rascunho v55 (tema 15032363, pacote 5dbcfab): cartão "Lançamento Linha Chocoleve" da home trocado por "Presentes para a sua equipe" (corporativos). Prazo de Natal por região já existia no produto, na sacola e no pagamento (itens 142 e 168 da lista estavam errados). "268 pedidos" (ranking) e "+460 vendidos" (produto, unidades) não são contradição; decidir rótulo com o Thierry.
- 02/12 23h35: v55 publicada (OK do Thierry), v53 apagada. Thierry decidiu: prova social em "pedidos", não "vendidos". Rascunho v56 (tema 15032425, pacote 66b20bd): página do produto mostra o total de pedidos de rank.json (mesmo número do ranking) no lugar das unidades vendidas; produto sem dado ou com menos de 10 pedidos fica sem número. Hoje só os 5 do ranking têm dado. Falta: a tarefa diária do ranking gravar o campo "all" {id: total} para todos os produtos (alteração da tarefa bloqueada sem OK explícito do Thierry).
- 02/12 23h55: v56 (tema 15032425) no pacote 89f66a4. Total de pedidos de todos os produtos em dados/pedidos.json (48 produtos com 10+ pedidos), lido pela página do produto. Limpeza: node_modules saiu do repositório (o jsDelivr recusava pacotes acima de 50 MB; repo caiu de 73 para 31 MB). Pendente: a tarefa diária do ranking atualizar também pedidos.json (mudança na tarefa bloqueada pelo sistema mesmo com o OK do Thierry); até lá o número do produto fica parado em 02/12.
- 03/12 00h: v56 publicada (OK do Thierry), v54 apagada (no ar v56, anterior v55). Rascunho v57 (tema 15032544, pacote 23e504e), testado no computador e no celular, carrinho de teste esvaziado:
  - Sacola e carrinho: subtotal, "Frete grátis: faltam", "Stroopwafel de brinde no Pix: faltam" e "No Pix" sem o preço do brinde e sem o frete (Ternura: faltam R$ 200,00 no Sul/Sudeste, antes R$ 185,50; Pix R$ 107,96, antes R$ 107,23). Linha do brinde já mostrava "Grátis". Etiqueta flutuante do brinde não aparece mais no celular (desde a v52).
  - Produto: parcelamento escondido abaixo de R$ 50. Vitrines: número de avaliações só a partir de 3. Frete grátis "a partir de R$ 249 em SP" no lugar de "consulte seu estado/região"; "5% de cashback" no lugar de "5% de volta".
  - Home: pergunta "Até quando posso pedir para chegar no Natal?" no topo das perguntas frequentes. Faixa do topo com 2 mensagens (Natal e Pix).
  - Versões: cedo.js, site.css e pack.js no mesmo pacote (fontes continuam no 7f14e17, endereço fixo).
  - Fora do tema: Stroopwafel com 2, 4 ou 8 unidades na descrição e na descrição do Google (backup em notas/backup-descricoes/); busca: etiquetas laranjinha/laranja com chocolate (Laranja Chocoleve), kit presente/presente de natal (Ternura), dormir/sem cafeína/noite (Sereníssimo).
  - Não feito: "Schaleira" não encontrado no código (deve vir do Cashing); menu "Monte seu presente" -> "Presentes de Natal" é do painel e muda o site no ar na hora (decisão do Thierry); módulo do frete grátis da sacola não existe no fonte (só no pack.js).
- 03/12 00h20: v57 publicada (OK do Thierry), v55 apagada (no ar v57, anterior v56). Rascunho v58 (tema 15032658, pacote 421cbd1), testado no computador e no celular: saiu a navegação lateral da home no computador ("01 Início, 02 Explorar...", cobria conteúdo; módulo e 18 regras de visual apagados); fontes Poppins 200 e 800 trocadas por 300 e 700 (2 arquivos a menos, nada extrafino); Brinde vira item da barra de atalhos também no computador (botão flutuante solto saiu). Fora do tema: descrição da loja para o Google com "chás mistos" e "chá na fruta" (antes "Chás blends"). Títulos e descrições das páginas do menu e do rodapé conferidos: nenhum com erro.
- 03/12 00h30: v58 publicada (OK do Thierry), v56 apagada (no ar v58, anterior v57). Varredura do que sobrou da lista de 200: categorias sem fotos carregando antes da hora (1 de 92, o logo do rodapé), textos nossos todos com 14 px ou mais na página de produto (os menores são do Cashing), títulos e descrições OK. Código morto da Black e da página antiga de Natal está misturado em 9 módulos ativos (E1, E2, E3, E4, E6, E7, cml-paginas, cml-extra): sai só com a reconstrução do pacote pelo fonte, que está desatualizado (sites.json velho, módulos que só existem no pack.js). Fica como bloco próprio, com comparação página por página.
- 03/12 00h45: v58 publicada, v56 apagada. Rascunho v59 (tema 15032705, pacote 459793c): código morto tirado do pack.js (página antiga de Natal, página de Ofertas, card da Black: 14 KB), links para /ofertas/ removidos da árvore de categorias e da Compra rápida (que buscava a página /ofertas/, redirecionada para a home, a cada abertura). Textos do Cashing no bloco do brinde e no selo das fotos com 14 px. Comparado com a v58 (tema 15032658) em home, Monte seu presente, Encontre seu chá, Chás, Ternura, Kits, Todos os produtos e Blog no celular: mesmo número de elementos, mesma altura e mesmo texto (a única diferença é a barra de rascunho da plataforma). Compra rápida testada: 7 abas e produtos carregando, sem erro.
  - Não dá pelo código: Pixel do Facebook e os 18 arquivos do Cashing (vêm da plataforma e do app), "gifts: 19167" no pagamento (propriedade do Cashing no checkout da plataforma), fonte Poppins do Google (o tema só aceita fonte do Google na configuração e o checkout usa).
- 03/12 11h (tarefa diária): rascunho v60 (tema 15033461, pacote 3d51ebc), clonado do publicado v59: "Para quem é" dos chás conferido com a ficha e WhatsApp com texto abaixo do Comprar (detalhes no Bloco 1). Aguardando OK para publicar.
- 03/12 13h24 (outra conversa, no mesmo v60, pacote d505176, que já contém o 3d51ebc): dados para o Google (avaliações no produto, caminho de navegação, perguntas da home, páginas da live fora da busca); títulos de cartão sem itálico fino; setas e bolinhas do banner do topo maiores para tocar. Conferido às 14h: v60 carrega d505176, WhatsApp e "Para quem é" funcionando.
- 03/12 (revisão de temas pedida pelo Thierry): existem 3 temas. v59 (15032705) publicado; v60 (15033461) rascunho com tudo de hoje; "v59 Codigo antigo fora (2)" (15034258), criado às 13h23 pela atualização do tema da Nuvemshop (Ipanema versão 2): é a v59 convertida para a estrutura nova do tema, com o pacote antigo 459793c e nada novo da Chef. Não publicar essa cópia (perderia o v60). A v58 já não existe. A troca para a versão 2 do tema fica como bloco próprio, depois de publicar o v60, com conferência página por página.
- 03/12 00h45: v59 publicada (OK do Thierry), v57 apagada (no ar v59, anterior v58). Para amanhã (com o Thierry): texto do Clube Chef, menu Presentes de Natal, foto da Cris com o Thierry, liberar a tarefa diária do número de pedidos.
- 03/12 10h40 (com o Thierry): rascunho v60 (tema 15033461) agora no pacote 65d823d, somando à tarefa diária: dados para o Google (avaliações no Product, BreadcrumbList, FAQPage da home, noindex em /live-stroop/, /stroopwafel-gratis/, /chaleira-gratis/); títulos de cartão sem itálico fino; setas de todos os carrosséis com 44 px (regra original ajustada) e bolinhas do banner com área de toque maior; selo do brinde nas vitrines numa linha (12,5 px; no produto 14 px); check na opção escolhida; barra fixa do produto mostra a opção escolhida (até 2 linhas); sacola vazia com os 3 mais pedidos (rank.json); frete e prazo já calculados no produto quando o CEP já foi informado antes (cookie da plataforma). Conferido em 8 páginas no celular (390) e no computador (1280): sem erro, sem nada estourando a largura.
  - Já estavam feitos (itens da lista): sugestões ao abrir a busca ("Mais procurados"), CEP com teclado numérico, degradê nas abas que rolam, Encontre seu chá logo depois dos mais pedidos, banner abrindo com o Natal (gira sozinho a cada 7 s).
  - Depende do Thierry: link do perfil do Google (para a "Nota 5,0" virar link), texto do Clube Chef, menu Presentes de Natal, foto da Cris com ele, apagar a página antiga /presentes-de-natal/ do painel (ainda aparece no mapa do site, mesmo redirecionada).
- 03/12 10h52 (13h52 UTC): v60 publicada pelo Thierry (pacote 65d823d, que soma a tarefa diária e as duas rodadas de outra conversa). Conferido no ar: pacote 65d823d, WhatsApp abaixo do Comprar, "Para quem é" com o aviso da artemísia no Ciclo, home sem erro no console. Temas: v60 no ar, v59 anterior (para voltar), "v59 (2)" sobrando (cópia da atualização da Nuvemshop, sem nada novo; apagar fica com o Thierry). Comparar 14 dias depois: 17/12.

- 03/12 tarde: v61 nota Google, menu renomeado, página antiga eliminada

- 03/12 12h: v61 publicada (foto da família Douglas, Thierry e Cris sem logo Shein; título "Feito em família"; menu "Presentes de Natal" via site.css, remover depois de 25/12). Rascunhos v59 apagados; novo rascunho v62 = 15035282.

- 03/12 13h: rascunho v62 (15035282, pacote ebb6fef), lista das 200: selo "Mais pedido" no produto com mais pedidos de cada categoria (pedidos.json, embaixo da foto); chá misto 40 g com "Até 20 xícaras" no card (na 2a linha do nome, sem mudar altura); "caixa inclusa" saiu da linha de avaliações do produto (quebrava sozinho; a embalagem já diz); botões de fechar das janelas com nome "Fechar" para leitor de tela; "Mais procurados" da busca em 14 px. Testado em 390, 345 e 1920 px; console sem erro. Não deu: nome com "40 g" no card (outro módulo reescreve o nome; padronizar nomes no cadastro com o Thierry); "Já inclusa neste kit" / "Incluso" vem do app de embalagem, fora do tema; título da home "Chef Mais Leve" e descrição do blog vêm do painel.

- 03/12 12h40: v62 publicada (OK do Thierry), v60 apagada (no ar v62, anterior v61). Rascunho v63 (15035600, pacote 0f2942c): 25 produtos renomeados no cadastro (", 40 g", ", 6 un.", ", 250 g", ", 50 g"; OK do Thierry) e nomes curtos do pacote com espaço antes do g; Seja membro: "10% off na primeira compra", mostra o cupom BEMVINDO10 (10%, só primeira compra, ativo) depois do cadastro; checagens da página de Ofertas removidas.
  - Bloco 3 (sobras da Black): conferido. Só restavam as checagens de Ofertas (removidas). A classe cml-blk está em uso no site todo (menos Encontre seu chá); renomear não traz ganho.
  - Bloco 1 (dividir arquivos): análise feita. Só 13 classes do site.css estão mortas de verdade (3,5 KB); o resto é usado. pack.js tem 164 módulos sem marcação de página. Dividir por página exige mapear módulo a módulo com teste de cada página e janela; fica como projeto próprio.
  - Bloco 2 (tema versão 2): criado rascunho v2 a partir da v62 e comparado com a v63 em 12 páginas: rodapé inteiro some (a v2 não tem .footer-main-info nem o bloco de newsletter), avaliação do produto muda para "(31)" sem estrelas, faixa do topo some no computador. Rascunho v2 apagado (regra de 3 temas). Adaptar o pacote à v2 é projeto próprio.

- 03/12 13h20: v63 publicada (OK do Thierry), v61 apagada. Rascunho v64 = "v63 rascunho (2)" (tema 15036103), já no tema Ipanema versão 2, pacote df5c0fd. Adaptações para a v2: rodapé (gancho #ns-block-row_main e #ns-block-row_legal), avaliação do produto (.product-title), regras da página de produto valem para .product-info (site.css e product.json, inclusive o Destaque da casa), espaçamentos dos grupos do produto, WhatsApp e frete logo depois do botão, botão volta a dizer Comprar. Comparado com a v63 em 14 páginas (390 e 1280 px): home, categorias, Monte, Encontre, blog, busca, quem somos, FAQ, carrinho e login iguais (texto idêntico, altura +-1 px); produto igual em conteúdo. Carrinho testado (adicionar, carrinho, remover) e esvaziado. Diferença que fica: "Ver mais detalhes" virou "Ver meios de pagamento" (texto do tema). Aguardando OK para publicar.

- 03/12 14h: v64 (tema v2) publicada (OK do Thierry), v62 apagada. Rascunho v65 (15036321, pacote f8478ec): site.css dividido (global 64,7 KB comprimido, antes 84,9 KB; home +13,7 KB; produto +12,5 KB). Comparado estilo calculado de cada elemento com a v64 em 10 páginas (390 e 1280 px), menu, busca, Espiar e sacola com item: iguais (só diferenças de animação). Carrinho de teste esvaziado. pack.js não foi dividido: carrega com defer, depois da pintura; o estilo era o que travava a primeira tela.

- 03/12 tarde: v66 (correção do cabeçalho do produto escondido), v67 (preço por opção, selo Pix, texto dos kits), v68 (leve 5 pague 4 no chá misto, Monte seu kit, Kits de presente, sugestões do carrinho por valor que falta), v69 (estrelas de volta nos cartões das categorias; o slot product_after_title tinha sido escondido em 01/12 junto com o cashback).
- 03/12 limpeza (v70, 15038375): 39 regras mortas do site.css (Black, Esquenta, esqueleto antigo do Natal, menu Black/gift, c2-ofs, c7-two, cmc); CSS base duplicado (cml-base 13 KB + cml-cards) tirado dos modelos home, categoria, busca e produto (comparação de estilo calculado: zero diferença); scripts mortos da home (cml-prepair e cml-swtrap, vitrines que não existem mais) e cml-icons-m; CSS próprio das seções escondidas do produto (descrição nativa e FAQ nativo, display:none) zerado. Descrições: <style> antigo tirado do Desdobramento e do Durex (backup em notas/backup-descricoes). Varredura por cobertura: 1.221 regras do site.css não aparecem nas 25 páginas testadas mas têm classes usadas pelo código; não mexer sem teste de interação.
- 03/12 noite: PageSpeed (dados reais 28 dias): reprovado por CLS 0,19 (celular) / 0,20 (computador) e INP 262 ms (celular); LCP bom. CrUX mostra CLS e INP melhorando desde o pico da Black. v71 (15038754): kits sem pulo (CLS celular 0,165 -> 0,01; computador 0,037 -> 0,004): atalho Monte seu kit no espaço reservado, texto dos kits por CSS (::after no nome), categoria renomeada no painel para "Kits de presente" (sai a troca por código).

## 03/12/2026 (v72, rascunho 15039345): página de produto sem pulos
- Coluna de informações aparece assim que fica pronta (não espera 1 s de silêncio).
- Linha de avaliação (c3-prt) nasce vazia com altura reservada; selo nativo de avaliações escondido desde o início (antes aparecia e sumia).
- Quadro "Compre e ganhe um brinde" (app Cashing, slot before_product_detail_add_to_cart) vai para baixo do botão Comprar e do "Dúvidas?"; mostra só título e nome do brinde. Selo "Compre e ganhe brinde" só na foto principal no computador.
- Embalagem (emb.js): "Quer trocar a embalagem?", opção padrão em uma linha, medidas sem repetir o material. Botão de frete sem a frase de apoio.
- Pulo acumulado medido (sem a barra de rascunho): Kit Ternura 0,052 → 0,007 no computador; Laranja 0,050 → 0,007; Sereníssimo celular 0,012 → 0,004. Atenção: medir no rascunho conta a barra de rascunho como pulo; ignorar product-columns/draft-bar.
