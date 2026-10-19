# Handoff — Tema Moodle `moocuems`

## Próximo foco

Iniciar o desenvolvimento do tema `theme_moocuems` para Moodle 5.1, com catálogo de cursos nativo e tomando o protótipo abaixo como referência visual.

## Contexto confirmado

- O destino do projeto é `D:\\wamp64\\www\\moodle_teste\\public\\theme\\moocuems`.
- A solução será um plugin do tipo **tema**, derivado de `theme_boost`, compatível com Moodle 5.1 e sem dependências de plugins de terceiros.
- O catálogo deve apresentar cursos já cadastrados na instalação Moodle local.
- O documento de referência visual atual é `D:\\wamp64\\www\\moodle_teste\\public\\theme\\eaduems\\prototype\\catalogo-cursos.html`.
- A referência visual prevê: cabeçalho institucional, hero com busca, filtros de área e nível, cartões responsivos de curso, metadados, chamadas de ação e orientação para novos estudantes.

## Limites técnicos iniciais

- Reaproveitar dados nativos: nome, resumo, categoria, imagem do curso e URL.
- Tratar carga horária, nível, público e similares como campos personalizados opcionais do Moodle; o catálogo não pode depender de eles estarem preenchidos.
- A experiência visual deve ser implementada com templates Mustache, SCSS do Boost e APIs do core Moodle.
- Não copiar textos, imagens ou identidade visual dos portais usados como inspiração.

## Decisões pendentes

1. Verificar a versão exata e a estrutura da instalação Moodle no diretório de destino.
2. Converter o protótipo em uma especificação de telas, componentes e dados.
3. Definir a arquitetura do catálogo: página inicial do tema, página de listagem e página de detalhe/curso.
4. Estabelecer a fonte e a política de ordenação para “destaques”, “novidades” e “mais procurados”.
5. Configurar a metodologia de Matt Pocock para este novo repositório/diretório antes de mudanças estruturais.

## Artefatos existentes

- Protótipo de referência: `D:\\wamp64\\www\\moodle_teste\\public\\theme\\eaduems\\prototype\\catalogo-cursos.html`.
- Tema anterior de referência: `D:\\wamp64\\www\\moodle_teste\\public\\theme\\eaduems`.

## Skills sugeridas

- `setup-matt-pocock-skills`: configurar rastreador e documentação de domínio no repositório correto.
- `grill-with-docs`: consolidar requisitos de produto, glossário e ADRs.
- `domain-modeling`: estabelecer termos como catálogo, curso, destaque e trilhas.
- `research`: validar APIs e padrões oficiais do Moodle 5.1.
- `prototype`: evoluir ou testar variações do layout antes de incorporar ao tema.
- `codebase-design`: definir fronteiras entre renderização do tema, consulta do catálogo e configuração administrativa.
- `tdd`: conduzir a implementação em fatias pequenas e verificáveis.
- `code-review`: revisar aderência ao Moodle, ao Boost e à especificação antes de cada marco.

## Próximo passo sugerido

Inspecionar o diretório `moocuems` e a raiz da instalação Moodle, confirmar se é um repositório Git independente e iniciar uma sessão `grill-with-docs` para transformar esta visão em uma especificação implementável.
