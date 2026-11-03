# Item 5 — Responsividade e navegadores

Data: 03/11/2026  
Ambiente: Moodle45 atual (`http://moodle45.test`)

## Responsividade

Foram aprovados 21 cenários automatizados em 320 px, 375 px, 600 px, 768 px, 801 px, 1024 px, 1280 px e 1440 px.

As verificações cobriram:

- largura máxima e ausência de rolagem horizontal;
- composição dos filtros ativos em desktop e empilhamento em telas menores;
- cartões, metadados e links de mídia nas duas superfícies do catálogo;
- navegação secundária por teclado;
- rodapé institucional e rodapé padrão do Moodle;
- equivalência de estilos entre a vitrine na página inicial e o catálogo independente.

O botão opcional “Voltar ao topo” do rodapé estava desativado na configuração atual. A suíte agora valida esse elemento quando habilitado, sem tratá-lo como obrigatório quando a configuração o oculta.

## Navegadores

| Navegador | Resultado | Método |
| --- | --- | --- |
| Chrome | Aprovado | Automação funcional em desktop e 375 px. |
| Edge | Aprovado | Automação funcional em desktop e 375 px. |
| Firefox | Aprovado visualmente | Capturas headless em 1366 px e 375 px. |
| Safari | Pendente | Não disponível no ambiente local. |

O Firefox instalado não é compatível com o protocolo exigido pela versão local do Playwright; as capturas nativas mostraram o catálogo, filtros e cartões sem quebra visual nas duas larguras verificadas.

## Limite

Todos os testes devem ser repetidos na instalação limpa prevista no item 2. A validação em Safari requer dispositivo ou serviço externo antes da aprovação definitiva para produção.
