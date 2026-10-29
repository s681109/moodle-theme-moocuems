# 07: Exibir a ementa pública de tópicos

**What to build:** a Página de detalhes do curso do `local_catalogo_publico` mostra uma Ementa de tópicos para cursos no formato Tópicos, respeitando visibilidade e disponibilidade para visitante anónimo.

**Blocked by:** 05: Entregar a página pública de detalhes do curso.

**Status:** resolved

- [x] Cursos no formato Tópicos mostram título e resumo apenas de tópicos visíveis e disponíveis para visitante anónimo.
- [x] A ementa não revela atividades, arquivos, itens internos ou tópicos bloqueados por data, grupo, conclusão ou regra equivalente.
- [x] Cursos de outros formatos continuam tendo Página de detalhes do curso funcional, sem ementa inventada.
- [x] Alterações em tópicos e disponibilidade são refletidas na próxima requisição.

## Comments

- Implementado no plugin independente usando a disponibilidade e visibilidade do Moodle para o usuário visitante, mesmo quando o visualizador é administrador. A seção geral zero não é tratada como tópico. Os resumos mantêm formatação textual básica, mas links, imagens e recursos incorporados são removidos da ementa.
- Testes transacionais, com dados revertidos, cobriram tópico público, oculto, restrições por data e grupo, equivalência entre administrador e visitante, remoção de links e imagens, alteração do nome e ausência de ementa em outros formatos. Restrições por conclusão usam a mesma API nativa, mas não foram exercitadas individualmente.
- Oito testes Playwright passaram com JavaScript desativado, incluindo ementa de um curso real e regressão de filtros e detalhes com os mapeamentos existentes ativos. O ticket 08 deve ampliar a validação integrada, incluindo conclusão.
