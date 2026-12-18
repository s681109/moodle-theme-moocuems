# Moocuems

Tema e componentes de catálogo público para Moodle 4.5 e 5.1, desenvolvidos para o portal UEMS Virtual. O projeto oferece uma página inicial institucional, descoberta pública de cursos e uma vitrine reutilizável.

## Componentes

| Componente | Diretório de origem | Função |
| --- | --- | --- |
| `theme_moocuems` | raiz do repositório | Tema visual, página inicial, navegação institucional, hero, rodapé e configurações editoriais. |
| `local_catalogo_publico` | `packages/local_catalogo_publico` | Catálogo público, filtros, página de detalhes, favoritos e ementa pública. |
| `block_catalogo_publico` | `packages/block_catalogo_publico` | Vitrine do catálogo para a página inicial. |

## Compatibilidade e distribuição

Use sempre a branch correspondente à versão principal do Moodle. As branches de distribuição não usam tags; o histórico Git e o [CHANGELOG.md](CHANGELOG.md) são a referência de rastreabilidade.

| Moodle | Branch do tema | Branch do catálogo | Branch da vitrine |
| --- | --- | --- | --- |
| 4.5.x | `MOODLE_405_STABLE` | `MOODLE_405_STABLE` | `MOODLE_405_STABLE` |
| 5.1.x | `MOODLE_501_STABLE` | `MOODLE_501_STABLE` | `MOODLE_501_STABLE` |

O tema depende de `theme_boost`; a vitrine depende do plugin local do catálogo. Não misture branches destinadas a versões diferentes do Moodle.

## Recursos principais

- Hero, navegação, conteúdo institucional, rodapé e faixa de copyright configuráveis pelo painel nativo do tema.
- Paleta configurável por instalação: cores primária, de links, de botões e semânticas do Bootstrap, preservando o verde institucional como padrão.
- Catálogo público com busca, filtros por categoria e nível, paginação e cartões de cursos.
- Filtro de categorias hierárquico, com agrupamento nativo e identação de subcategorias.
- Página de detalhes com imagem, metadados configuráveis e ementa pública opcional para formatos Tópicos, Multitopic e OneTopic.
- Favoritos para usuários autenticados.
- Vitrine reutilizável na página inicial.
- Exclusão de cursos, categorias, seções e conteúdo não elegíveis à visualização pública.

## Instalação

1. Faça backup do código, banco de dados e `moodledata` do ambiente de destino.
2. Copie os arquivos do tema para `theme/moocuems`.
3. Copie `packages/local_catalogo_publico` para `local/catalogo_publico`.
4. Copie `packages/block_catalogo_publico` para `blocks/catalogo_publico`.
5. Na raiz do Moodle, execute:

   ```sh
   php admin/cli/upgrade.php --non-interactive
   php admin/cli/purge_caches.php
   ```

6. Selecione o tema **Moocuems** em Administração do site.
7. Posicione a vitrine na região `catalogo`:

   ```sh
   php blocks/catalogo_publico/cli/add_to_frontpage.php
   php admin/cli/purge_caches.php
   ```

O procedimento completo de posicionamento, verificação e reversão está em [docs/homologation/12-posicionamento-vitrine-producao.md](docs/homologation/12-posicionamento-vitrine-producao.md) e [docs/homologation/08-instalacao-backup-reversao.md](docs/homologation/08-instalacao-backup-reversao.md).

## Administração

As configurações usam exclusivamente as telas nativas do Moodle:

- **Administração do site → Aparência → Temas → Moocuems**: identidade, hero, página inicial, navegação e rodapé. Em **Conteúdo editorial**, configure também o tamanho do texto do rótulo-pílula do hero.
- Na aba **Cores e identidade visual**, defina a cor primária, os links, botões e cores semânticas. Campos semânticos vazios mantêm o padrão do Bootstrap.
- **Administração do site → Plugins → Plugins locais → Catálogo público de cursos**: título, rótulo de busca, botões de detalhes e campos de metadados.
- **Administração do site → Plugins → Blocos → Vitrine do catálogo público de cursos**: exibição e título da vitrine.

Consulte o [guia administrativo](docs/homologation/09-guia-administrativo.md) para os detalhes.

## Desenvolvimento e validação

Os testes de interface usam Playwright e ficam em `tests/e2e`. A documentação de homologação está em `docs/homologation/`; ela registra fluxos, acessibilidade, responsividade, desempenho, segurança, instalação limpa e implantação.

Os diretórios `packages/` são fontes de instalação dos plugins e não devem ser copiados para dentro de `theme/moocuems` no ambiente Moodle.
