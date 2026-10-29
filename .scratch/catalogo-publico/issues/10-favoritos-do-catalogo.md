# 10: Favoritos do catálogo

**Status:** implementado; aguardando validação visual e funcional pelo usuário.

- O plugin independente usa o serviço nativo de favoritos do Moodle, em área própria do catálogo.
- Visitantes veem o coração e são direcionados ao login; a autenticação não salva o curso automaticamente.
- Pessoas autenticadas podem salvar e remover cursos por formulário protegido por chave de sessão e consultar a página Favoritos, acessível pela vitrine.
- A listagem respeita as mesmas condições de visibilidade do catálogo e não mostra cursos que ficaram ocultos. Os registros são mantidos até remoção explícita ou processamento de privacidade.
- A integração de privacidade disponibiliza os dados para exportação e exclusão nas APIs do Moodle.
- Validação: fluxo de visitante e usuário temporário, rejeição sem chave de sessão, isolamento entre usuários, curso ocultado e exclusão por contexto; seis testes de catálogo e 24 testes de teclado e axe passaram. Testes automáticos não comprovam conformidade integral WCAG.
- A conta temporária de teste foi suspensa; os demais registros do teste de integração foram revertidos em transação.

## Atualização em 2026-10-22

- O link “Meus favoritos” foi movido para o menu personalizado nativo do Moodle, retirado da vitrine no tema e aprovado visual e funcionalmente pelo usuário nessa posição. O tema oculta esse destino de visitantes; outros temas podem apresentar o item nativo a visitantes, que serão encaminhados ao login.
- Fluxo autenticado de adicionar, listar e remover favoritos passou em teste com conta temporária suspensa ao final; navegação em desktop e celular também foi verificada. O registro e a conclusão integral do ticket seguem sujeitos às demais validações previstas no projeto.
