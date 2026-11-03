# Item 7 — Segurança, permissões e atualizações

Data: 03/11/2026  
Ambiente: Moodle45 atual (`http://moodle45.test`)

## Versões verificadas

| Componente | Versão instalada |
| --- | ---: |
| Moodle | 4.5.15+ (`2024100715.01`) |
| `theme_moocuems` | `2026101912` |
| `local_catalogo_publico` | `2026110300` |
| `block_catalogo_publico` | `2026101903` |

## Rotas e dados do catálogo

Foi feita revisão estática das rotas do plugin e uma verificação HTTP da rota de favoritos.

- Os parâmetros públicos de busca, categoria, nível, paginação e curso usam as APIs Moodle `optional_param` e `required_param`, com os tipos `PARAM_*` adequados.
- As consultas usam parâmetros nomeados; os termos de busca passam por `sql_like_escape`.
- Catálogo, detalhes e favoritos conferem se curso e categoria estão visíveis. Cursos ocultos e inexistentes retornam 404 na página de detalhes e não são oferecidos na vitrine.
- `favorite.php` exige login, bloqueia visitantes, aceita somente requisição submetida, exige `sesskey`, valida a ação e restringe `returnurl` a URL local. Uma tentativa anônima de `POST` para essa rota foi redirecionada para o login (`303`) sem alterar favoritos.
- As preferências de favoritos são manipuladas por `core_favourites`, no contexto do próprio usuário.
- As configurações administrativas do tema, bloco e plugin ficam no mecanismo de configurações do Moodle e só são registradas quando o usuário possui `moodle/site:config`.

## Configuração local observada

- `debug`, `debugdisplay` e `perfdebug` estão em `0`.
- A política de senha está habilitada.
- Web services estão desabilitados.
- A troca de tema pela URL está desabilitada.
- `forcelogin` está desabilitado, coerente com um catálogo público.

## Pendências obrigatórias antes de produção

1. A instalação local usa `http://moodle45.test`. Produção deve operar exclusivamente em HTTPS, com certificado válido, redirecionamento HTTP→HTTPS e URL canônica configurada em `$CFG->wwwroot`.
2. Revisar a política de cookies e o proxy reverso no servidor de produção, garantindo `Secure`, `HttpOnly` e `SameSite` apropriados depois de HTTPS.
3. Executar o teste autenticado de alteração de favorito com uma conta comum, confirmando a rejeição prática de `sesskey` inválido. A rota já está protegida pelo código, mas essa execução depende da fixture de usuário da instalação limpa.
4. Aplicar atualizações de segurança do Moodle 4.5 e dos plugins antes do corte, seguindo o procedimento de backup e reversão.

## Resultado

Não foi encontrada vulnerabilidade no código revisado do tema ou do catálogo. A aprovação de segurança para produção depende das quatro verificações de implantação acima e da repetição no ambiente limpo do item 2.
