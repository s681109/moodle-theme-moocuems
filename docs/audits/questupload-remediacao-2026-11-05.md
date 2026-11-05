# Remediação do Questupload auditado

**Data:** 5 de novembro de 2026
**Cópia corrigida:** `.audit/questupload`
**Base:** `MOODLE_404_STABLE`, revisão `125931cc3539a2b6512353856279e24095ff8ee6`
**Nova versão do fork:** `2026110500`

## Escopo protegido

As alterações foram feitas somente na cópia isolada de auditoria. O diretório
instalado em `D:\wamp64\www\moodle45clean\mod\questupload` não foi modificado.

## Correções realizadas

1. **API móvel:** `externallib.php` agora exige que `userid` seja o usuário
   autenticado, valida que atividade/formulário correspondem ao módulo e rejeita
   uma resposta (`rid`) que pertença a outro usuário. A gravação usa sempre
   `$USER->id`.
2. **Privacidade:** o arquétipo Estudante foi removido de
   `mod/questupload:readallresponses`. A rotina de upgrade cria `Impedir` para
   essa capacidade no papel Estudante, preservando decisões já explícitas de
   impedir/proibir.
3. **CSRF:** exclusão/restauração de perguntas, remoção/exclusão de seções de
   feedback, exclusão de respostas e exportação/relatório com envio por e-mail
   passam a exigir `sesskey`. As confirmações foram convertidas para POST; os
   botões POST do Moodle inserem o `sesskey` automaticamente.
4. **Validação de entrada:** a leitura direta de `$_REQUEST['resume']` foi
   substituída por `optional_param(..., PARAM_BOOL)`.
5. **Internacionalização:** o literal `Text for` foi substituído pela string
   `textfor`, com versões em inglês e português brasileiro.
6. **Regressões:** foram adicionados um teste PHPUnit para impedir envio móvel
   com o ID de outro aluno e um cenário Behat que garante que Estudante não vê
   **View all responses** por padrão.

## Validações concluídas

- `php -l` passou nos arquivos modificados e no novo teste.
- Não há mais acesso direto a `$_GET`, `$_POST`, `$_REQUEST`, `$_COOKIE` ou
  `$_FILES` no código PHP do fork.
- Os caminhos destrutivos identificados têm `require_sesskey()`.
- O diretório do plugin instalado na instância limpa está sem alterações.

## Próxima validação necessária

O ambiente atual não possui executáveis PHPUnit/Behat instalados. Antes de
instalar o fork corrigido em qualquer ambiente persistente, use uma instância
descartável para:

1. instalar o fork e executar a atualização Moodle;
2. executar os testes PHPUnit e Behat do módulo;
3. testar manualmente a atividade com dois alunos, docente e aplicativo móvel;
4. confirmar que uma URL de exclusão sem `sesskey` é rejeitada;
5. confirmar que respostas e anexos não podem ser alterados por outro aluno.

Até essa validação dinâmica, este fork deve ser tratado como candidato de
correção, não como pacote pronto para produção.
