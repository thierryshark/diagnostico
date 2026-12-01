# Melhoria diária do site (fila)

Regra: uma melhoria por dia, feita no rascunho "próximo" (nunca no tema publicado, nunca um 4º tema),
conferida no computador e no celular, e só publicada depois do OK do Thierry.
Ao terminar um item, marque [x] com a data e o rascunho, e acrescente itens novos que encontrar.

## Dados de partida (30 dias até 01/12/2026, inclui a Black)
Celular: 1.544 visitas em produto, 456 adicionaram ao carrinho (30%), 268 iniciaram o checkout (59% de quem pôs no carrinho), 216 chegaram ao frete, 141 ao pagamento.
Computador: 516 em produto, 128 no carrinho (25%), 76 no checkout, 96 no frete, 48 no pagamento.
Maior perda: do carrinho para o checkout no celular (4 em cada 10 desistem) e do produto para o carrinho.

## Fila (prioridade de cima para baixo)
- [ ] Rascunho v38 (cabeçalho fosco e Clube Chef em vidro) aguardando OK do Thierry para publicar.
- [ ] Carrinho no celular: medir e reduzir o atrito entre "adicionar" e "iniciar compra" (frete visível antes, faixa "faltam R$ X para frete grátis" com a região, botão de finalizar sempre visível, sem pop-up por cima, prazos de Natal no carrinho).
- [ ] Página de produto: botão de compra no alcance do polegar no celular, prova social perto do botão (nota 5,0 e número de avaliações reais), rendimento traduzido em xícaras, prazo de entrega por região perto do preço.
- [ ] Imagem do botão de cashback do Cashing (1,8 MB, baixada em todas as páginas): trocar pela versão leve site-v19/img/moeda-cashback-400.webp em Cashing > Pós-venda > Cashback > Personalizar > Botão flutuante.
- [ ] Classe antiga "cml-blk" (nome da Black) é a base do visual atual: renomear e apagar as poucas regras escuras que sobraram.
- [ ] Pacote pesado (pack.js cerca de 715 KB, site.css cerca de 590 KB): enxugar o que não é usado (lista "O que ficou para depois" no fonte/LEIA.md).
- [ ] Fotos que ainda passam pelo redimensionador do Supabase (Instagram antigo e cartão Chocoleve): trocar por arquivos fixos em site-v19/img/.
- [ ] Página Linha Verão: trocar "nossa cozinha" por "nossa produção" (no tema, rascunho).
- [ ] Linha Verão no menu principal e redirecionamento de /presentes-de-natal/: aguardando decisão do Thierry.
- [ ] Conferir o aviso "É um presente de Natal?" ao iniciar a compra (carrinho de teste, esvaziar depois).
- [ ] Repositório público com cerca de 11 MB de node_modules em site-v19/fonte: tirar do repositório.
- [ ] Velocidade: rodar PageSpeed (celular) na home, num produto e numa categoria; anotar a nota e atacar o pior item.
