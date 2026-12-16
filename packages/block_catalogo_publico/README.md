# Public course catalogue showcase block

block_catalogo_publico incorpora a superfície de descoberta pública fornecida por local_catalogo_publico. Ele não contém consultas de curso, filtros, modelos ou regras próprias de estilo específicas do tema.

Instale local_catalogo_publico primeiro e depois adicione este bloco à região do catálogo da página inicial do site.

Para uma instalação automatizada na página inicial, execute `php cli/add_to_frontpage.php` a partir do diretório deste plugin como administrador do site Moodle.

## Compatibilidade

| Moodle | Branch recomendada |
| --- | --- |
| 4.5.x | `MOODLE_405_STABLE` |
| 5.1.x | `MOODLE_501_STABLE` |

O bloco exige o `local_catalogo_publico` da mesma linha do Moodle. Não misture branches de linhas distintas.

## Instalação e operação

1. Instale e atualize primeiro o `local_catalogo_publico` da mesma linha do Moodle.
2. Copie este plugin para `blocks/catalogo_publico`.
3. Execute, na raiz do Moodle, `php admin/cli/upgrade.php --non-interactive` e `php admin/cli/purge_caches.php`.
4. Posicione o bloco na região `catalogo` da página inicial pelo CLI `php blocks/catalogo_publico/cli/add_to_frontpage.php` ou pela interface de edição da página inicial.

O bloco apenas apresenta a superfície pública fornecida pelo catálogo. Busca, filtros, hierarquia de categorias, ementa e página de detalhes são configurados no plugin local.

## Histórico

As alterações consolidadas estão em [CHANGELOG.md](CHANGELOG.md). Na implantação em produção, siga o procedimento de backup, atualização, teste de fumaça e reversão mantido com o tema Moocuems.
