# 04: Adicionar busca e filtros nativos ao catálogo

**What to build:** a Descoberta do catálogo no `local_catalogo_publico` permite localizar cursos elegíveis por texto, categoria e, quando configurado, nível, mantendo o estado na URL.

**Blocked by:** 03: Entregar o catálogo público paginado.

**Status:** resolved

## Comments

- O plugin local agora fornece uma superfície reutilizável de busca e filtro por categoria; a busca pública por URL foi validada.
- O componente `block_catalogo_publico` foi instalado na instância local e depende do plugin local para a consulta e os cartões.
- Falta posicionar uma instância do bloco na região `catalogo` da página inicial e validar a composição final antes de resolver o ticket.
- A instância foi posicionada na região `catalogo` da página inicial local. A home pública foi validada com a vitrine e o formulário de filtros renderizados, sem exceção.
- **Ponto de retomada (2026-10-19):** a Vitrine do catálogo aparece e funciona na home. Na próxima sessão, concluir o ticket 04 validando a hierarquia de categorias (incluindo subcategorias), a preservação de busca/filtro/página nas URLs e a ausência do filtro de nível enquanto não houver mapeamento configurado.
- **Retomada (2026-10-20):** corrigidos a inclusão dos cursos da própria categoria selecionada e dos seus descendentes, a apresentação do caminho hierárquico, a seleção persistente e a limpeza dos parâmetros. A paginação foi mantida também na resposta sem resultados. Testes Playwright sem JavaScript passaram na home e na página independente para hierarquia, busca combinada, ausência do filtro de nível e limpeza. Ainda falta validar a paginação com dados suficientes e a busca pelo resumo; por isso o ticket permanece em andamento.
- **Validação concluída:** criada na instância local a categoria visível `[TESTE T04] Validação do catálogo`, com 15 cursos fictícios identificados pelo mesmo prefixo. Os quatro cenários Playwright passaram sem JavaScript na home e na página independente, incluindo busca por palavra presente somente no resumo, 12 resultados na primeira página e três na segunda, preservação dos filtros ao paginar e recarregar, reinício da página ao pesquisar e limpeza dos parâmetros. Os cursos de teste permanecem visíveis até sua remoção autorizada.

**Architecture update:** the same Catalogue discovery will be delivered as an embeddable Catalogue showcase for the public home page. The theme composes a generic region and does not import plugin classes, templates, or course queries.

- [x] A busca consulta nome e resumo do curso sem exigir JavaScript.
- [x] O Filtro de categoria mostra somente categorias com cursos elegíveis, preserva o caminho hierárquico e inclui subcategorias ao selecionar uma categoria-pai.
- [x] Busca, filtros e página ficam em URLs compartilháveis; Limpar filtros retorna ao catálogo completo.
- [x] O filtro de nível não aparece nem afeta resultados quando não estiver configurado ou não houver valores disponíveis.
