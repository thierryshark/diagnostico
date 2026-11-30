# Migração: o que o site busca no Supabase passa para dentro da Nuvemshop (30/11/2026)
Regra do Thierry: só conclui cada etapa se o site ficar mais leve.

Etapa 1 (feita no rascunho v33):
- 6 fotos do Instagram: Supabase 18 KB cada -> Nuvemshop (avif 320) 17 KB cada.
- Foto da linha Chocoleve: 77 KB -> 46 KB.
- Capa do vídeo da Laranja Chocoleve: 48 KB -> 25 KB.
- Home do rascunho: só 1 chamada ao Supabase (ranking), antes 7.

Próximas etapas:
- Vídeo da Laranja (2,1 MB por visita, o maior consumo): precisa de cópia para o repositório.
- Ranking "Os mais pedidos": dado fixo atualizado por tarefa agendada.
- Embalagens (cml-emb, 12 KB por produto): dado fixo.
- Clube Chef (script de 73 KB): passa para o pacote, só na página do Clube.
- Espiar (cards): verificar.
- Cadastro do rodapé: decidir com o Thierry (formulário nativo não guarda WhatsApp).
- Ficam fora por precisar de chave secreta: rastreio e dados da Minha conta (com volta automática para o padrão da loja se falhar).
