# Item 2 — Validação em instalação Moodle 4.5 limpa

Data: 03/11/2026  
Ambiente isolado: banco `moodle45clean`, diretório de dados `D:\wamp64\moodledata45clean` e código `D:\wamp64\www\moodle45clean`.

## Isolamento

A validação foi feita sem alterar a instância homologada `moodle45` nem o seu banco de dados ou `moodledata`.

O código-base Moodle 4.5.15+ foi copiado para um diretório novo sem os três componentes do projeto. Em seguida, foram adicionados somente os componentes desta entrega:

| Componente | Versão instalada |
| --- | ---: |
| `theme_moocuems` | `2026110301` |
| `local_catalogo_publico` | `2026110300` |
| `block_catalogo_publico` | `2026101903` |
| `format_multitopic` | `2024112702` |
| `format_onetopic` | `2025051101` |
| `mod_customcert` | `2024042229` (Custom Certificate 4.4.17) |

A base de dados começou sem tabelas. O instalador oficial `admin/cli/install.php` criou o esquema e registrou os componentes acima. A instância foi então configurada com `theme=moocuems`, `debug=0`, `debugdisplay=0` e `perfdebug=0`; os caches foram limpos e a vitrine foi adicionada à região própria da página inicial.

Para a checagem web foi utilizado um servidor PHP temporário ligado somente a `127.0.0.1:8011`. Ele não substitui nem reconfigura o Apache que atende o Moodle45.

## Verificações aprovadas

- Página inicial: HTTP 200, hero do tema e bloco da vitrine presentes.
- Catálogo: HTTP 200; a busca encontrou o curso visível criado para a homologação.
- Detalhes: HTTP 200 para o curso visível, incluindo a ação de acesso.
- Proteção de conteúdo: um segundo curso de teste foi ocultado; ele não apareceu na busca e sua URL direta retornou HTTP 404 sem revelar o título.
- Formulário de login: o ícone de retorno à página inicial foi encontrado com o nome acessível `Página inicial`.
- Tema, catálogo, bloco, Multitopic e OneTopic foram registrados pelo instalador sem depender de configuração, tabelas ou cache da instância Moodle45 original.

## Resultado

O item 2 está concluído para a instalação limpa local. A instância isolada permanece disponível para repetição de testes, sem comprometer o Moodle45 já homologado.

As validações externas de Safari e HTTPS não foram executadas, conforme limitação aceita para este ambiente exclusivamente local.

## Atualização da região da página inicial

Após a primeira abertura como administrador, o tema foi atualizado para `2026110301`. A vitrine permanece explicitamente em `catalogo`, enquanto os blocos genéricos Navegação e Administração são migrados para `side-pre`, região que a home não renderiza. O placeholder técnico obrigatório do Moodle permanece em contêiner oculto, impedindo a lista nativa “Cursos disponíveis” de aparecer.

A retestagem aprovou HTTP 200 para a página inicial com a vitrine presente e sem exibição dos blocos nativos ou da lista padrão. Busca e detalhes do catálogo continuaram aprovados.
