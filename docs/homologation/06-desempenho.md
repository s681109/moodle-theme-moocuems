# Item 6 — Desempenho

Data: 03/11/2026  
Ambiente: Moodle45 atual (`http://moodle45.test`)

## Linha de base local

Foi medida uma navegação anônima com recursos do navegador inicialmente vazios. Os resultados abaixo são uma referência de desenvolvimento local; não representam uma previsão de capacidade de produção.

| Página | Resposta inicial | DOM pronto | Transferência observada |
| --- | ---: | ---: | ---: |
| Página inicial | 751 ms | 1,509 s | 2,79 MB |
| Catálogo | 643 ms | 678 ms | 921 B* |
| Detalhes do curso | 594 ms | 627 ms | 597 B* |

\* As duas últimas páginas reutilizaram recursos carregados pela página inicial na mesma sessão do navegador. Por isso, não devem ser comparadas como carregamentos inteiramente frios.

Não houve erro HTTP nem bloqueio funcional nas rotas verificadas.

## Configuração revisada

- `debug = 0` e `debugdisplay = 0` já estavam adequados.
- `perfdebug` estava em `7`; foi alterado para `0` no Moodle45 e os caches foram limpos. A depuração de desempenho não deve permanecer ativa em produção.

## Principais custos observados

A página inicial transferiu aproximadamente 2,8 MB no primeiro carregamento. A maior parte vem de ativos compartilhados do Moodle: RequireJS, YUI, folhas de estilo do tema e fonte Font Awesome. Também foi identificada uma requisição para MathJax externo.

## Recomendações para produção

1. Habilitar e validar OPcache no PHP, compressão HTTP e cache de ativos estáticos no servidor web ou CDN.
2. Converter e otimizar imagens institucionais e de cursos para formatos modernos, mantendo dimensões compatíveis com cada uso.
3. Avaliar a necessidade do MathJax: se os cursos não usam fórmulas, desativá-lo evita uma requisição de terceiro; se usam, manter o serviço com política de disponibilidade apropriada.
4. Repetir a medição com cache frio, dados próximos do volume real e a infraestrutura que será usada em produção.
5. Monitorar tempos de resposta, erros e utilização de PHP/MySQL após a publicação.

## Limite

Esta etapa aprova apenas a linha de base e as configurações locais de desenvolvimento. O teste de carga e a medição na instalação limpa do item 2 permanecem obrigatórios antes da aprovação final para produção.
