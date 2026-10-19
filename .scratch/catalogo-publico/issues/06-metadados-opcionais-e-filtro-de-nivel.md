# 06: Configurar e exibir metadados opcionais do curso

**What to build:** administradores configuram o Mapeamento de metadados nas configurações do `local_catalogo_publico` e visitantes veem somente os metadados opcionais que existirem nos cursos, incluindo o uso seguro de nível como filtro.

**Blocked by:** 03: Entregar o plugin de catálogo público paginado; 04: Adicionar busca e filtros nativos ao catálogo; 05: Entregar a página pública de detalhes do curso.

**Status:** ready-for-agent

- [ ] Administradores podem mapear ou desativar duração, nível, público, certificado e tutor por `shortname`.
- [ ] Cursos sem campos personalizados continuam aparecendo e não deixam lacunas visuais.
- [ ] Página de detalhes apresenta somente metadados mapeados e preenchidos.
- [ ] Quando nível estiver mapeado e possuir valores, o filtro correspondente retorna apenas cursos elegíveis com o valor escolhido.
