# 04: Adicionar busca e filtros nativos ao catálogo

**What to build:** a Descoberta do catálogo no `local_catalogo_publico` permite localizar cursos elegíveis por texto, categoria e, quando configurado, nível, mantendo o estado na URL.

**Blocked by:** 03: Entregar o catálogo público paginado.

**Status:** claimed

## Comments

- O plugin local agora fornece uma superfície reutilizável de busca e filtro por categoria; a busca pública por URL foi validada.
- O componente `block_catalogo_publico` foi instalado na instância local e depende do plugin local para a consulta e os cartões.
- Falta posicionar uma instância do bloco na região `catalogo` da página inicial e validar a composição final antes de resolver o ticket.
- A instância foi posicionada na região `catalogo` da página inicial local. A home pública foi validada com a vitrine e o formulário de filtros renderizados, sem exceção.
- **Ponto de retomada (2026-10-19):** a Vitrine do catálogo aparece e funciona na home. Na próxima sessão, concluir o ticket 04 validando a hierarquia de categorias (incluindo subcategorias), a preservação de busca/filtro/página nas URLs e a ausência do filtro de nível enquanto não houver mapeamento configurado.

**Architecture update:** the same Catalogue discovery will be delivered as an embeddable Catalogue showcase for the public home page. The theme composes a generic region and does not import plugin classes, templates, or course queries.

- [ ] A busca consulta nome e resumo do curso sem exigir JavaScript.
- [ ] O Filtro de categoria mostra somente categorias com cursos elegíveis, preserva o caminho hierárquico e inclui subcategorias ao selecionar uma categoria-pai.
- [ ] Busca, filtros e página ficam em URLs compartilháveis; Limpar filtros retorna ao catálogo completo.
- [ ] O filtro de nível não aparece nem afeta resultados quando não estiver configurado ou não houver valores disponíveis.
