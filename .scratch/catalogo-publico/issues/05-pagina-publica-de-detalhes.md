# 05: Entregar a página pública de detalhes do curso

**What to build:** uma Página de detalhes do curso pública no `local_catalogo_publico` para cada curso elegível, com apresentação segura e encaminhamento ao fluxo nativo de acesso do Moodle.

**Blocked by:** 03: Entregar o catálogo público paginado.

**Status:** resolved

- [x] A página mostra imagem de apresentação, nome, categoria e resumo genérico formatado quando disponíveis.
- [x] A Ação de acesso ao curso leva à página nativa do curso, onde login, matrícula e permissões continuam sob controle do Moodle.
- [x] A página não promete vagas, prazo de inscrição ou matrícula garantida.
- [x] Um Detalhe inacessível retorna 404 e não revela qualquer metadado de curso inexistente ou não elegível.

## Validação

- A implementação está no plugin independente `local_catalogo_publico`; os cartões da home e do catálogo independente apontam para a mesma página pública.
- Testes Playwright anônimos, sem JavaScript, verificaram detalhes, resumo, imagem, categoria, clique no acesso nativo e resposta 404 genérica para curso oculto e inexistente. Os quatro cenários de regressão da descoberta também passaram.
- A categoria de testes T04 e seus 15 cursos visíveis foram preservados; foi criado nela um curso oculto identificável `CODEX-T05-OCULTO` para testes de proteção.
- A ementa de tópicos e os metadados opcionais continuam no escopo dos tickets 07 e 06, respectivamente. A compatibilidade visual em outro tema ainda não foi testada.
