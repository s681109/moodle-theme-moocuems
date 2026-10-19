# 04: Adicionar busca e filtros nativos ao catálogo

**What to build:** a Descoberta do catálogo no `local_catalogo_publico` permite localizar cursos elegíveis por texto, categoria e, quando configurado, nível, mantendo o estado na URL.

**Blocked by:** 03: Entregar o catálogo público paginado.

**Status:** ready-for-agent

**Architecture update:** the same Catalogue discovery will be delivered as an embeddable Catalogue showcase for the public home page. The theme composes a generic region and does not import plugin classes, templates, or course queries.

- [ ] A busca consulta nome e resumo do curso sem exigir JavaScript.
- [ ] O Filtro de categoria mostra somente categorias com cursos elegíveis, preserva o caminho hierárquico e inclui subcategorias ao selecionar uma categoria-pai.
- [ ] Busca, filtros e página ficam em URLs compartilháveis; Limpar filtros retorna ao catálogo completo.
- [ ] O filtro de nível não aparece nem afeta resultados quando não estiver configurado ou não houver valores disponíveis.
