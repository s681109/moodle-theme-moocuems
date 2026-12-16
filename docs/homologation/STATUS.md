# Status da homologação — Moodle 4.5

Atualizado em 16/12/2026. Este documento reúne a base histórica da homologação 4.5 e as consolidações posteriores para 4.5 e 5.1.

## Consolidação de entrega — 16/12/2026

As linhas estáveis dos três componentes estão organizadas por versão do Moodle: `MOODLE_405_STABLE` para Moodle 4.5 e `MOODLE_501_STABLE` para Moodle 5.1. A mesma versão de linha deve ser adotada para tema, catálogo e vitrine.

Uma validação focal posterior confirmou no Moodle 5.1 o seletor hierárquico de categorias (agrupamento nativo, categorias-pai e subcategorias), a abertura da página de detalhes e a configuração condicional da faixa de copyright. A configuração temporária de teste foi restaurada e os caches foram purgados ao final.

As alterações consolidadas desde a rodada inicial incluem: controle administrativo da ementa nas páginas de detalhes, filtro hierárquico sem marcadores textuais, rodapé consistente em largura total, área opcional de copyright e refinamentos de formulários públicos do tema. O histórico resumido está em [../../CHANGELOG.md](../../CHANGELOG.md).

Para produção, continuam obrigatórios os controles operacionais do [item 8](08-instalacao-backup-reversao.md): backup completo, janela de manutenção, atualização via CLI, limpeza de caches, teste de fumaça e plano de reversão. Safari e medições em infraestrutura de produção permanecem validações externas ao ambiente local.

## Ponto de retomada

A rodada de homologação foi iniciada e o **item 1 — consolidação e versionamento** está concluído.

- Commit de referência: `918a7c3` — `Consolida entrega Moodle 4.5 para homologação`.
- A referência histórica é mantida pelo commit; não há tag de distribuição associada.
- Manifesto de entrega: [01-consolidacao.md](01-consolidacao.md).
- Componentes consolidados: `theme_moocuems`, `local_catalogo_publico` e `block_catalogo_publico`.
- Validação executada: sintaxe PHP de 143 arquivos, sem erros.

## Item 2 — validação em instalação Moodle 4.5 limpa

Concluído em 03/11/2026 em uma instância isolada, com banco de dados, `moodledata` e diretório de código próprios. O instalador registrou o tema, catálogo, vitrine, Multitopic e OneTopic sem dados, cache ou configurações da instância Moodle45 original.

Foram aprovados a página inicial, vitrine, busca, detalhes de curso visível, bloqueio de curso oculto por resultado e URL direta, e o ícone acessível de retorno no login. O registro completo está em [02-instalacao-limpa.md](02-instalacao-limpa.md).

## Ajuste posterior ao marco inicial

Em 03/11/2026, foi incluída no plugin **Catálogo público de cursos** a configuração **Rótulo do campo de busca**. Ela permite editar o texto exibido acima do campo de busca na vitrine e na página do catálogo. Quando vazia, preserva o padrão traduzido `Buscar...`.

O ajuste foi instalado e validado no Moodle45; ele passa a compor a versão `2026110300` do plugin local. Essa alteração não invalida o item 1: será incluída nas próximas verificações de homologação e, posteriormente, na instalação limpa do item 2.

## Ajuste posterior — regiões da página inicial

Em 03/11/2026, o tema foi atualizado para a versão `2026110301`. A região padrão da página inicial passou de `catalogo` para `side-pre`; a vitrine continua adicionada explicitamente a `catalogo`. A atualização move os blocos nativos Navegação e Administração que já estavam na região da vitrine para `side-pre`, e o conteúdo principal obrigatório do Moodle permanece oculto no layout da home.

A página inicial limpa foi retestada com HTTP 200, vitrine presente e sem exibição de blocos nativos ou da lista “Cursos disponíveis”. Busca e detalhes do catálogo continuam aprovados.

## Itens que podem prosseguir antes do item 2

1. Revisão de acessibilidade.
2. Testes de responsividade e navegadores.
3. Análise de desempenho.
4. Revisão de segurança, permissões e atualizações.
5. Preparação do procedimento de instalação, backup e reversão.
6. Documentação administrativa do tema e do catálogo.

## Item 3 — testes de fluxos principais

Concluído provisoriamente em 03/11/2026 no Moodle45 atual. A suíte Playwright foi executada contra `http://moodle45.test` em modo sequencial, após a limpeza dos caches.

- Navegação do hero para o catálogo.
- Busca, filtros, paginação e limpeza de filtros, inclusive sem JavaScript.
- Página pública de detalhes e resposta 404 para curso oculto ou inexistente.
- Filtros autenticados na página inicial, preservando `redirect=0`.
- Controle nativo de modo de edição na página inicial para administrador.

Resultado: **10 cenários aprovados**. O teste de detalhes foi tornado reproduzível: a fixture passou a usar explicitamente o `config.php` do Moodle-alvo e o rótulo do botão de acesso deixou de exigir um texto fixo, pois ele é configurável no painel administrativo.

O item deverá ser repetido na instalação limpa do item 2 antes da liberação para produção. O próximo item recomendado é a revisão de acessibilidade.

## Item 4 — revisão de acessibilidade

Concluído em 03/11/2026 para o escopo do tema e do catálogo. Foram aprovados 27 cenários automatizados de teclado, formulários, estados vazios, detalhes, responsividade e regras WCAG A/AA pelo Axe.

O ícone de retorno à página inicial no formulário de cadastro preserva a apresentação somente visual e recebeu o nome acessível não visual `Página inicial`. A regra Axe `link-name` foi aprovada após o ajuste.

As violações encontradas no rodapé padrão e no seletor de idioma pertencem a componentes nativos do Moodle e ficaram fora do escopo automatizado do tema, mas devem ser reavaliadas na instalação limpa do item 2.

O próximo item recomendado é a análise de desempenho.

## Item 5 — responsividade e navegadores

Concluído em 03/11/2026. Foram aprovados 21 cenários responsivos em larguras de 320 px a 1440 px, cobrindo filtros, cartões, navegação, rodapé, largura de página e a equivalência visual entre vitrine e catálogo.

Chrome e Edge passaram no teste automatizado público em larguras desktop e móvel. O Firefox instalado não pôde ser controlado pelo Playwright desta máquina, mas renderizou corretamente o catálogo em capturas headless de 1366 px e 375 px. Safari não está disponível no ambiente local e continua pendente para a validação em dispositivo ou serviço externo.

O próximo item recomendado é a análise de desempenho.

## Item 6 — desempenho

Concluído em 03/11/2026 como linha de base local. A página inicial teve DOM pronto em aproximadamente 1,5 s no primeiro carregamento observado; as rotas de catálogo e detalhes responderam abaixo de 0,8 s com recursos já reutilizados na mesma sessão.

Foi identificado e corrigido `perfdebug=7`, alterando-o para `0`; `debug` e `debugdisplay` já estavam desativados. As recomendações de cache, imagens, MathJax e medição em infraestrutura semelhante à produção estão registradas em [06-desempenho.md](06-desempenho.md).

O próximo item recomendado é a revisão de segurança, permissões e atualizações.

## Item 7 — segurança, permissões e atualizações

Concluído em 03/11/2026 para o código do tema e do catálogo no Moodle45 atual. A revisão confirmou validação de parâmetros, consultas parametrizadas, visibilidade de cursos, proteção de favoritos por login e `sesskey`, e administração limitada à capacidade nativa `moodle/site:config`.

Não foi identificada vulnerabilidade no escopo revisado. Ainda são obrigatórios para produção: HTTPS, revisão dos cookies/proxy, teste autenticado de `sesskey` e atualização de segurança no momento do corte. Os detalhes estão em [07-seguranca-permissoes.md](07-seguranca-permissoes.md).

O próximo item recomendado é preparar o procedimento de instalação, backup e reversão.

## Item 8 — instalação, backup e reversão

Concluído em 03/11/2026 como procedimento operacional. O roteiro define pré-requisitos, backup, ordem de instalação, atualização, limpeza de cache, fumaça e reversão coerente de código, banco de dados e `moodledata`.

Ele deverá ser executado e comprovado na instalação limpa do item 2 antes da publicação. O procedimento está em [08-instalacao-backup-reversao.md](08-instalacao-backup-reversao.md).

O próximo item recomendado é consolidar a documentação administrativa do tema e do catálogo.

## Item 9 — documentação administrativa

Concluído em 03/11/2026. O guia reúne os caminhos nativos do Moodle para gerenciar o tema, hero, catálogo, rótulo de busca, botões de detalhes, metadados, vitrine e rodapé, com uma verificação curta após mudanças.

O material está em [09-guia-administrativo.md](09-guia-administrativo.md). Os únicos limites remanescentes são Safari e as validações de implantação/produção já registradas, que não são executáveis neste ambiente local.
