# 06: Configurar e exibir metadados opcionais do curso

**What to build:** administradores configuram o Mapeamento de metadados nas configurações do `local_catalogo_publico` e visitantes veem somente os metadados opcionais que existirem nos cursos, incluindo o uso seguro de nível como filtro.

**Blocked by:** 03: Entregar o plugin de catálogo público paginado; 04: Adicionar busca e filtros nativos ao catálogo; 05: Entregar a página pública de detalhes do curso.

**Status:** resolved

- [x] Administradores podem mapear ou desativar duração, nível, público, certificado e tutor por `shortname`.
- [x] Cursos sem campos personalizados continuam aparecendo e não deixam lacunas visuais.
- [x] Página de detalhes apresenta somente metadados mapeados e preenchidos.
- [x] Quando nível estiver mapeado e possuir valores, o filtro correspondente retorna apenas cursos elegíveis com o valor escolhido.

## Comments

- Configuração no plugin independente: Administração do site > Plugins > Plugins locais > Catálogo público de cursos. Mapeamentos inicialmente desativados; apenas campos visíveis a todos e não marcados como senha são publicados. O filtro de nível aceita campos de texto ou seleção.
- Teste integrado em transação revertida validou os cinco campos administrativos, campo sem valores, curso sem metadados, privacidade de campo restrito, exclusão de valores de curso oculto e consulta filtrada. Testes Playwright passaram nas duas páginas com mapeamento temporário para o campo público `nivel`; a configuração inicial foi restaurada. Sete testes de regressão da descoberta e detalhes também passaram.
- Campos encontrados nesta instalação: `duracao`, `nivel`, `publico`, `certificado` e `professor_tutor`. Não foram ativados automaticamente; a escolha de publicação cabe ao administrador.
