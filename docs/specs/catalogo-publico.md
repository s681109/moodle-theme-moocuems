# Especificação — catálogo público do tema moocuems

## Objetivo

O plugin `local_catalogo_publico`, compatível com Moodle 5.1 e com qualquer tema, fornece o catálogo público de cursos da UEMS. O `theme_moocuems`, derivado de Boost, fornece a identidade visual, os layouts e a navegação que encaminha ao catálogo; o plugin permite descoberta sem login, apresenta uma página pública de detalhes e entrega a matrícula e o acesso ao fluxo nativo do Moodle.

## Escopo da primeira versão

### Jornada de descoberta

1. Visitantes e usuários autenticados chegam ao catálogo na página inicial.
2. A pessoa pesquisa, filtra por categoria e, quando configurado, por nível.
3. A seleção de um curso abre sua página pública de detalhes.
4. A ação **Acessar curso** abre a página nativa do curso, onde o Moodle aplica login, matrícula e permissões.

Usuários autenticados também veem navegação para **Meus cursos** e o menu nativo de perfil. Visitantes veem **Entrar**. A marca institucional retorna à página inicial e o cabeçalho oferece **Validar certificado**, apontando para o serviço nativo `tool_certificate`.

### Cursos elegíveis

O catálogo e a página de detalhes só apresentam cursos nativos que estejam visíveis e disponíveis para estudantes. Cursos ocultos, indisponíveis ou em preparação não são revelados.

Essa regra vale para qualquer formato de curso. Cursos nos formatos Tópicos, Multitopic e One Topic podem apresentar uma ementa; cursos de outros formatos continuam sendo apresentados com seus dados disponíveis.

Uma URL direta de detalhes para um curso inexistente ou não elegível retorna 404, sem expor título, categoria, tópicos ou metadados.

### Catálogo

- Busca textual por nome e resumo do curso.
- Filtro por categoria nativa, listando apenas categorias com cursos elegíveis e preservando o caminho hierárquico. Uma categoria-pai inclui subcategorias.
- Filtro por nível apenas se o mapeamento correspondente estiver configurado e houver valores disponíveis.
- Até 12 cursos por página, com busca, filtros e página preservados na URL.
- Ordenação estável por nome completo, de A a Z.
- Sem área de destaques, “mais procurados”, “novidades”, ranking automático ou seletor de ordenação nesta versão.
- Sem resultados: mensagem clara e ação **Limpar filtros**. Sem cursos elegíveis: mensagem de catálogo ainda indisponível, sem cartões fictícios.

Cada cartão usa imagem nativa do curso quando houver. Sem imagem, o tema exibe placeholder institucional neutro; nunca reutiliza a imagem de outro curso.

### Página de detalhes

A página pública de detalhes contém, quando disponíveis:

- imagem de apresentação, nome e categoria do curso;
- resumo genérico do curso, formatado pelas APIs do Moodle;
- metadados opcionais, como duração, nível, público, certificado e tutor;
- ementa de seções para cursos nos formatos Tópicos, Multitopic e One Topic;
- ação **Acessar curso**.

A ementa mostra título e resumo das seções, inclusive Geral, visíveis e disponíveis para visitante anónimo. Não exibe quantidades, nomes, links ou conteúdo de atividades, recursos e arquivos. Seções bloqueadas por data, grupo, conclusão ou outra regra não são exibidas.

Nos formatos Multitopic e One Topic, subtópicos e subseções disponíveis são apresentados sob seus tópicos correspondentes, sem numeração de tópico principal.

Não são exibidos indicadores de vagas, prazo de inscrição ou disponibilidade promocional: esses estados pertencem aos métodos nativos de matrícula.

## Administração do tema e do catálogo

Somente administradores do site configuram o tema e o Catálogo reutilizável pelas áreas nativas de configurações do Moodle. Não haverá painel editorial paralelo nem uma nova capacidade na primeira versão.

As configurações do tema incluem:

- marca completa, marca compacta e favicon por upload via File API;
- título e rótulo do hero como texto simples;
- texto de apoio do hero e conteúdo institucional via editor HTML nativo;
- imagem do hero por upload, com texto alternativo quando ela transmitir informação;

As configurações do Catálogo reutilizável incluem:

- mapeamento opcional, por `shortname`, para duração, nível, público, certificado e tutor;
- a quantidade de cursos por Página de resultados e a URL pública de detalhes.

O tema sugere os `shortnames` já usados pela instalação, mas nenhum deles é obrigatório. Administradores podem alterar ou desativar cada mapeamento sem impedir o catálogo.

A marca oficial completa existente em `pix/logo-uems-uemsvirtual-govms.png` é a referência inicial para desktop. Até uma variante compacta aprovada ser fornecida, ela permanece responsiva no mobile.

## Identidade, idioma e acessibilidade

- A interface é apresentada em português do Brasil, com strings do Moodle e arquivo-base em inglês para compatibilidade e tradução futura.
- Somente ativos oficiais aprovados pela UEMS podem compor a identidade visual.
- A implementação atende WCAG 2.2 AA: semântica, teclado, foco visível, contraste, rótulos, mensagens de formulário e alternativas textuais adequadas.
- Paginação, filtros e busca funcionam sem JavaScript; JavaScript pode apenas aprimorar a experiência.

## Arquitetura e limites

- `theme_moocuems`, derivado de `theme_boost`, contém apenas identidade visual, layouts, uploads editoriais e navegação.
- `local_catalogo_publico` contém regras do catálogo, consultas a cursos e categorias, páginas públicas, filtros, detalhes, metadados, formatação, disponibilidade e templates neutros de tema.
- O tema chega ao catálogo e aos detalhes somente pelas URLs públicas de `local_catalogo_publico`; o plugin não exige `theme_moocuems` nem contém identidade visual dele.
- Ambos usam APIs nativas do Moodle e não dependem de `local_catalogo_eaduems`. O plugin pode ler campos personalizados já existentes apenas como dados opcionais.
- A validação de certificado é fornecida exclusivamente pelo serviço nativo `tool_certificate`; a instalação deve permitir a verificação por visitantes.
- Mudanças em visibilidade, disponibilidade, categoria, imagem ou conteúdo de um curso refletem no catálogo e nos detalhes na próxima requisição, sem depender de cron.

## Fora de escopo

- Curadoria de destaques, popularidade, novidades ou métricas inferidas.
- Novo validador de certificados.
- Novo fluxo de matrícula, login ou permissões.
- Exposição de atividades, arquivos ou conteúdo protegido na página pública de detalhes.
- Dependência do catálogo anterior, do `theme_moocuems` ou de plugins de terceiros.

## Critérios de aceite

1. Visitantes veem somente cursos elegíveis e podem abrir seus detalhes sem login.
2. Cursos não elegíveis não aparecem em resultados e retornam 404 por URL direta.
3. Busca, filtros, categorias hierárquicas e paginação funcionam com URLs compartilháveis e sem JavaScript.
4. O filtro de nível desaparece ou fica indisponível quando não estiver mapeado ou não houver dados.
5. A página de detalhes mantém resumo genérico e somente a ementa publicamente disponível de cursos nos formatos Tópicos, Multitopic e One Topic.
6. A ação de acesso delega autenticação e matrícula ao Moodle nativo.
7. Administradores editam conteúdo e uploads pelas configurações nativas do tema e configuram metadados nas configurações nativas do Catálogo reutilizável.
8. A navegação inclui catálogo, entrada/perfil conforme sessão, Meus cursos após login e validação pública de certificado.
9. A interface atende os critérios de acessibilidade definidos e se adapta a desktop e mobile.
