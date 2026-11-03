# Item 3 — Fluxos principais

Data: 03/11/2026  
Ambiente: Moodle45 atual (`http://moodle45.test`)  
Resultado: aprovado provisoriamente.

## Validações executadas

- A chamada do hero leva ao catálogo público.
- A busca, os filtros de categoria e nível, a paginação e a limpeza dos filtros funcionam na página inicial e no catálogo, inclusive sem JavaScript.
- A página pública de detalhes é acessível pelos cartões e encaminha ao curso.
- Cursos ocultos e identificadores inexistentes retornam a mesma página 404 genérica, sem expor dados reservados.
- Para usuário autenticado, os filtros da vitrine mantêm a pessoa na página inicial por meio de `redirect=0`.
- Para administrador, o controle nativo de modo de edição permanece disponível na página inicial.

## Resultado dos testes

Foram aprovados 10 cenários Playwright. A execução foi sequencial porque a concorrência de múltiplos navegadores causou disputa na escrita do cache Mustache do ambiente Windows; esse comportamento não ocorreu em execução sequencial.

## Limite desta aprovação

O resultado vale para a instalação Moodle45 atual. Todos os fluxos devem ser repetidos após a criação da instalação Moodle 4.5 limpa prevista no item 2.
