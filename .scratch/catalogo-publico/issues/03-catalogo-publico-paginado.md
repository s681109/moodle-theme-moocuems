# 03: Entregar o plugin de catálogo público paginado

**What to build:** o `local_catalogo_publico` instalável fornece uma Página de resultados com cursos elegíveis, ordenados pelo nome completo e navegáveis por paginação tradicional, sem depender de um tema específico.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] Visitantes e usuários autenticados veem somente cursos elegíveis para o catálogo.
- [ ] O plugin pode ser acessado por sua URL pública sob qualquer tema Moodle, sem usar identidade ou templates de `theme_moocuems`.
- [ ] A lista é ordenada de A a Z, mostra até 12 cursos por página e mantém navegação funcional sem JavaScript.
- [ ] Cada curso mostra imagem nativa ou placeholder institucional neutro, sem reutilizar imagem de outro curso.
- [ ] A ausência de cursos elegíveis apresenta um Estado vazio do catálogo, sem cartões fictícios ou vazamento de cursos privados.
