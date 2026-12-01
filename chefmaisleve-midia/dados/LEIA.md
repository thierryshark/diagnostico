rank.json: ranking "Os mais pedidos" da home.
Desde 01/12/2026: a ORDEM vem dos pedidos pagos dos últimos 90 dias (campo d90) e o número mostrado no cartão (campo orders) é o TOTAL de pedidos do produto desde o começo da loja ("total": true). Pedidos de um produto antigo que ocupava o mesmo cadastro com outro nome (ex.: PU-ERH no cadastro da Infusão na Tangerina Rosé) não entram no total.
Fonte: tabela g_pedidos do sistema de gestão (Supabase). Atualizado uma vez por dia por tarefa agendada. Sem nome de cliente. "last" fica vazio.
