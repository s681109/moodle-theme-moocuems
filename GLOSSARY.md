# Catálogo público do tema moocuems

Vocabulário de produto do tema Moodle `moocuems`, que apresenta formações da UEMS para descoberta antes da autenticação.

## Linguagem

**Catálogo público**:
A página de descoberta de cursos acessível sem autenticação. A consulta ao catálogo não concede acesso ao conteúdo nem efetiva matrícula.
_Evitar_: área logada, vitrine privada

**Curso elegível para o catálogo**:
Curso nativo do Moodle que está visível e disponível para estudantes, independentemente do formato do curso. Cursos ocultos, indisponíveis ou em preparação ficam fora do catálogo; metadados personalizados apenas enriquecem sua apresentação.
_Evitar_: curso publicado, curso listado

**Página de detalhes do curso**:
Página pública do tema que apresenta um curso elegível antes de levar a pessoa ao fluxo nativo de acesso ou matrícula do Moodle. Sua ação principal aponta para a página nativa do curso. Mostra o resumo genérico e uma ementa com seções visíveis, sem expor nomes, links ou quantidades de atividades e materiais internos.
_Evitar_: página do curso, ficha privada

**Ementa de tópicos**:
Apresentação pública formada pelos títulos e resumos das seções visíveis e disponíveis para visitante anónimo em cursos nos formatos Tópicos, Multitopic ou One Topic, incluindo a seção Geral. Não é exibida para outros formatos de curso.
_Evitar_: conteúdo do curso, lista de atividades

**Descoberta do catálogo**:
Busca textual pelo nome e resumo do curso, filtro pela categoria nativa do Moodle e, quando configurado, filtro opcional por nível. Carga horária, público e certificado apenas complementam a apresentação.
_Evitar_: pesquisa avançada, filtro obrigatório de metadados

**Métricas editoriais**:
Classificações como “mais procurados” e “novidades”. Elas não são exibidas nem inferidas sem uma fonte de dados institucional confiável.
_Evitar_: popularidade presumida, novidade presumida

**Destaque de curso**:
Área editorial que promove uma seleção de cursos no catálogo. Não faz parte da primeira versão.
_Evitar_: curso recomendado, curso popular

**Página de resultados**:
Conjunto paginado de até 12 cursos elegíveis que corresponde aos filtros e à busca atuais. Seus parâmetros ficam na URL para preservar compartilhamento e funcionamento sem JavaScript.
_Evitar_: rolagem infinita, resultados carregados apenas no cliente

**Página inicial pública**:
Ponto de entrada de visitantes quando o tema `moocuems` está ativo. Exibe o catálogo público e conduz à página de detalhes do curso.
_Evitar_: portal secundário, landing page desconectada

**Jornada autenticada**:
Experiência de quem já fez login. Mantém o catálogo como página inicial e oferece navegação explícita para “Meus cursos” e perfil.
_Evitar_: portal de aluno separado, redirecionamento automático ao painel

**Marca institucional**:
Assinatura visual oficial usada no cabeçalho do tema. A versão completa é a padrão no desktop e permanece responsiva no mobile até existir uma variante compacta aprovada.
_Evitar_: marca do protótipo, identidade de referência

**Validação pública de certificado**:
Verificação de autenticidade de certificados acessível sem login, fornecida pelo serviço nativo `tool_certificate` do Moodle. O tema apenas oferece o link de navegação para esse serviço.
_Evitar_: validador do tema, certificado público

**Tema autónomo**:
Tema que fornece identidade visual, layouts e navegação sem conter regras ou consultas do Catálogo público. Pode encaminhar ao Catálogo reutilizável pela URL pública dele.
_Evitar_: tema que implementa catálogo, extensão do catálogo anterior

**Catálogo reutilizável**:
Plugin local `local_catalogo_publico` que concentra descoberta, elegibilidade, filtros, detalhes e metadados de cursos. Funciona com qualquer tema Moodle e não contém identidade visual ou regras de um tema específico.
_Evitar_: catálogo do tema, extensão visual do tema

**Vitrine incorporável do catálogo**:
Superfície reutilizável fornecida pelo Catálogo reutilizável para apresentar a Descoberta do catálogo dentro de uma Página inicial pública. O tema fornece somente a região e a composição visual; critérios, filtros, paginação e cartões continuam pertencendo ao plugin.
_Evitar_: catálogo duplicado no tema, consulta de cursos pelo tema

**Mapeamento de metadados**:
Configuração administrativa do tema que associa rótulos de apresentação, como duração e nível, aos `shortnames` de campos personalizados do curso. Cada associação pode ser alterada ou desativada sem impedir o funcionamento do catálogo.
_Evitar_: campos obrigatórios do tema, esquema fixo de metadados

**Conteúdo editorial configurável**:
Textos e ativos da página inicial administrados nas configurações do tema. Textos de apoio e blocos institucionais usam editor HTML; títulos curtos usam texto simples; logo, logo compacta, favicon e imagem do hero usam upload pela File API do Moodle.
_Evitar_: textos no template, arquivos externos

**Imagem de apresentação do curso**:
Imagem nativa associada ao curso e exibida no cartão e na página de detalhes. Quando ausente, o tema mostra um placeholder institucional neutro, sem reutilizar imagem de outro curso.
_Evitar_: imagem obrigatória, imagem de curso semelhante

**Estado vazio do catálogo**:
Resposta para uma busca sem resultados ou para a inexistência de cursos elegíveis. Não revela cursos ocultos ou indisponíveis e oferece a limpeza de filtros quando aplicável.
_Evitar_: cartões fictícios, resultado parcial oculto

**Ação de acesso ao curso**:
Chamada neutra da página de detalhes que encaminha para a página nativa do curso. Não promete vagas, prazos ou matrícula, porque essas condições pertencem aos métodos de inscrição do Moodle.
_Evitar_: inscrição garantida, curso disponível

**Filtro de categoria**:
Filtro baseado na hierarquia nativa de categorias do Moodle. Mostra somente categorias com cursos elegíveis; selecionar uma categoria-pai inclui suas subcategorias.
_Evitar_: categorias vazias, categoria isolada

**Ordenação do catálogo**:
Ordenação estável dos cursos elegíveis pelo nome completo, de A a Z. A primeira versão não oferece ordenação por popularidade, data ou outro critério inferido.
_Evitar_: relevância presumida, ranking automático

**Detalhe inacessível**:
Resposta 404 para uma URL de detalhes que referencia curso inexistente ou não elegível. Não revela título, categoria, tópicos ou metadados.
_Evitar_: detalhe parcial, curso privado identificado

**Atualização do catálogo**:
Reflexo das mudanças administrativas relevantes na próxima requisição ao catálogo ou à página de detalhes. Não depende de cron nem admite conteúdo público desatualizado.
_Evitar_: atualização noturna, cache editorial persistente

**Administração do tema**:
Gestão de conteúdo editorial, uploads, mapeamento de metadados e aparência pelas configurações nativas do Moodle, restrita a administradores do site.
_Evitar_: painel editorial paralelo, permissão de curadoria específica
