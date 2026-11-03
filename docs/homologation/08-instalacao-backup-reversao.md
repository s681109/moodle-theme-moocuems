# Item 8 — Instalação, backup e reversão

Este procedimento deve ser executado por um administrador do servidor, durante janela de manutenção, primeiro na instalação limpa prevista no item 2 e depois em produção.

## Pré-requisitos

- Moodle 4.5.x atualizado e compatível com `requires = 2024100700`.
- Acesso ao diretório de código Moodle, banco de dados, `moodledata` e CLI PHP do servidor.
- HTTPS, URL canônica e rotina de backup do ambiente já validados.
- Pacote de código identificado pelo commit de entrega e pelas versões abaixo:

| Componente | Versão |
| --- | ---: |
| `theme_moocuems` | `2026101912` |
| `local_catalogo_publico` | `2026110300` |
| `block_catalogo_publico` | `2026101903` |

## Backup antes da mudança

1. Anotar data, responsável, versão Moodle e hash do commit que será instalado.
2. Ativar modo de manutenção:

   ```sh
   php admin/cli/maintenance.php --enable
   ```

3. Fazer cópia recuperável de:
   - diretório de código Moodle, especialmente `theme/moocuems`, `local/catalogo_publico` e `blocks/catalogo_publico`;
   - banco de dados completo, com ferramenta compatível com o SGBD;
   - diretório `moodledata`, preservando permissões e arquivos enviados.
4. Verificar que o backup pode ser lido e registrar seus caminhos fora do servidor web.

## Instalação

1. Copiar `packages/local_catalogo_publico` para `local/catalogo_publico`.
2. Copiar `packages/block_catalogo_publico` para `blocks/catalogo_publico`.
3. Copiar somente os arquivos do componente do tema para `theme/moocuems`; não copiar `packages/`, `tests/`, `.scratch/`, `node_modules/` ou relatórios de desenvolvimento como parte do tema instalado.
4. Ajustar proprietário e permissões conforme o usuário do servidor web.
5. Executar a atualização e limpar caches:

   ```sh
   php admin/cli/upgrade.php --non-interactive
   php admin/cli/purge_caches.php
   ```

6. Em Administração do site, selecionar/configurar o tema, o Catálogo público de cursos e a Vitrine do catálogo público de cursos. Adicionar o bloco à página inicial somente na região desejada.
7. Executar o roteiro de fumaça abaixo antes de liberar o acesso.

## Roteiro de fumaça

1. Abrir a página inicial anonimamente e confirmar hero, vitrine e filtros.
2. Buscar um curso, filtrar por categoria e nível, limpar filtros e usar a paginação.
3. Abrir detalhes de curso visível; confirmar que curso oculto retorna página não encontrada.
4. Entrar com usuário comum, incluir/remover favorito e abrir a página de favoritos.
5. Entrar como administrador, alterar uma configuração do tema e do catálogo e confirmar a atualização após limpar cache.
6. Confirmar validação de certificado, rodapé, cadastro e navegação em desktop e telefone.
7. Conferir `Site administration > Notifications` e os logs do servidor para ausência de erros PHP/Moodle.

## Reversão

Se a atualização falhar ou o roteiro de fumaça identificar regressão crítica:

1. Reativar modo de manutenção, mantendo a evidência do erro.
2. Restaurar os três diretórios de componentes a partir da cópia feita antes da mudança.
3. Restaurar banco de dados e `moodledata` do mesmo ponto de backup quando a atualização tiver alterado esquema, configuração ou conteúdo.
4. Executar `php admin/cli/purge_caches.php`.
5. Validar página inicial, login e um curso antes de desativar o modo de manutenção:

   ```sh
   php admin/cli/maintenance.php --disable
   ```

6. Registrar a reversão, os logs e a causa para correção antes de nova tentativa.

## Critério de encerramento

O procedimento não substitui o item 2. A instalação limpa, o backup restaurável e o roteiro de fumaça devem ser efetivamente executados e registrados antes da liberação definitiva para produção.
