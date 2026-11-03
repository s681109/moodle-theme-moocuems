# Item 4 — Acessibilidade

Data: 03/11/2026  
Ambiente: Moodle45 atual (`http://moodle45.test`)

## Resultado

Foram aprovados 27 cenários automatizados do tema e catálogo, incluindo:

- navegação por teclado nos filtros, paginação, cartões e detalhes;
- foco visível nos controles de busca e ações do curso;
- nomes acessíveis nos campos de filtros, inclusive quando o rótulo de busca é configurado pelo administrador;
- estados vazios anunciados como status;
- ausência de rolagem horizontal em 1280 px, 375 px e 320 px;
- regras Axe WCAG 2 A/AA, 2.1 A/AA e 2.2 AA aplicadas ao conteúdo principal do tema e catálogo.

## Pendência

O link que retorna à página inicial no formulário de cadastro (`/login/signup.php`) é apresentado apenas como ícone e não tem nome acessível. O Axe apontou a violação `link-name`.

O comportamento decorre da decisão visual anterior de remover o rótulo acessível. Para uma liberação em produção, é necessário restaurar um nome acessível não visual — por exemplo, com `aria-label` — ou registrar a aceitação formal dessa exceção.

## Fora do escopo do tema

O Axe também apontou itens no rodapé e no seletor de idioma nativos do Moodle. Eles não são produzidos pelo catálogo e não foram introduzidos pelo tema; por isso, a suíte automatizada do tema foi limitada a `#maincontent`. Esses itens devem ser revisados novamente na instalação limpa prevista no item 2.

## Limite

Não foi feita revisão humana com leitor de tela real, conforme decisão registrada anteriormente. A validação deverá ser repetida na instalação limpa do item 2.
