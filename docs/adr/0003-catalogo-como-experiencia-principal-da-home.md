# O catálogo é a experiência principal da página inicial

O `local_catalogo_publico` fornecerá uma Vitrine incorporável do catálogo, além de sua Página de resultados pública. `theme_moocuems` oferece a composição da Página inicial pública e uma região genérica para essa vitrine, mas não consulta cursos, interpreta filtros ou replica cartões. A decisão preserva o Catálogo reutilizável em qualquer tema e torna a descoberta — busca, filtros, resultados e paginação — a experiência central da home.

## Considered Options

- Fazer o tema consultar e filtrar cursos diretamente: rejeitado, pois duplicaria regras e quebraria a autonomia do catálogo.
- Manter somente a página isolada do plugin: rejeitado, pois deixaria a página inicial desconectada da principal jornada de descoberta.
