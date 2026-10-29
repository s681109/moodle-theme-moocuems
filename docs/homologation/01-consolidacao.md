# Consolidação de entrega — Moodle 4.5

## Estado consolidado

Este repositório é a fonte de referência da homologação do portal UEMS Virtual em Moodle 4.5.

| Componente | Origem no repositório | Destino de instalação Moodle | Versão homologada |
| --- | --- | --- | --- |
| Tema UEMS Virtual | raiz deste repositório | `theme/moocuems` | `2026101912` |
| Catálogo público | `packages/local_catalogo_publico` | `local/catalogo_publico` | `2026101905` |
| Bloco da vitrine | `packages/block_catalogo_publico` | `blocks/catalogo_publico` | `2026101903` |

A versão do Moodle alvo é **4.5.x**, conforme `requires = 2024100700` nos três componentes. O tema depende de `theme_boost`; o bloco depende do plugin local do catálogo.

## Conteúdo incluído

- Código PHP, Mustache, SCSS, JavaScript, idiomas, capacidades, configurações e provedor de privacidade.
- Testes automatizados do tema em `tests/`.
- Especificações, ADRs e glossário que registram as decisões do produto.

## Conteúdo excluído do pacote

Dados da instalação, banco de dados, cache, credenciais, relatórios temporários, capturas de tela e utilitários de investigação em `.scratch/` não fazem parte da entrega.

## Ordem de instalação

1. Fazer backup do código, banco de dados e `moodledata` do ambiente de destino.
2. Instalar `packages/local_catalogo_publico` em `local/catalogo_publico`.
3. Instalar `packages/block_catalogo_publico` em `blocks/catalogo_publico`.
4. Instalar o conteúdo da raiz em `theme/moocuems`.
5. Executar `php admin/cli/upgrade.php --non-interactive` e `php admin/cli/purge_caches.php` na raiz do Moodle.
6. Selecionar o tema e configurar o catálogo em Administração do site.

A instalação em produção só será realizada após a conclusão dos demais itens de homologação.
