# Auditoria do Questupload para Moodle 4.5

**Data:** 5 de novembro de 2026  
**Objeto auditado:** `mod_questupload`, branch `MOODLE_404_STABLE`  
**Revisão auditada:** `125931cc3539a2b6512353856279e24095ff8ee6`  
**Versão declarada:** `2026060808` (`requires` Moodle `2024042204`, 4.4.4)  
**Método:** análise estática orientada pelas guardrails da skill
`moodle-development`; nenhuma alteração foi feita no código instalado nem nos
dados da instância limpa.

## Conclusão executiva

O plugin possui elementos relevantes de maturidade — estrutura de atividade
Moodle, arquivo de esquema, atualizações versionadas, backup/restauração,
provider de privacidade, testes PHPUnit/Behat e uso predominante da API `$DB`.
Ele **não está, porém, conforme para uso em produção sem correções**. Foram
identificados três problemas prioritários de segurança e privacidade.

| Prioridade | Achado | Efeito |
| --- | --- | --- |
| Crítica | API móvel aceita um `userid` fornecido pelo cliente | Um usuário com permissão de envio pode gravar/alterar uma resposta em nome de outro usuário. |
| Alta | Papel Estudante recebe `readallresponses` por padrão | Dependendo da configuração da atividade, alunos podem acessar resumos/respostas de colegas. |
| Alta | Operações administrativas destrutivas por URL não validam `sesskey` | Um docente autenticado pode sofrer CSRF que remova perguntas ou seções de feedback. |

## Achados

### A-01 — API móvel confia no identificador de usuário enviado pelo cliente

**Severidade: crítica**  
**Arquivos:** `externallib.php:86-128`, `questupload.class.php:4137-4168`

`submit_questupload_response()` recebe `userid` como parâmetro externo,
valida o contexto e a capacidade `mod/questupload:submit`, mas não confirma
que esse valor é o usuário autenticado. Em seguida, encaminha o valor recebido
para `save_mobile_data()`, que persiste a resposta para o `userid` informado.

**Correção recomendada:** remover `userid` dos parâmetros públicos, usar
`$USER->id` no serviço e validar que qualquer resposta identificada por `rid`
pertença ao usuário atual. Criar teste de serviço web que tente enviar uma
resposta com o ID de outro aluno e espere uma exceção de permissão.

### A-02 — Privacidade de respostas de alunos não é segura por padrão

**Severidade: alta**  
**Arquivos:** `db/access.php:177-187`, `view.php:145-150`

A capacidade `mod/questupload:readallresponses` é concedida ao arquétipo
legado `student`. `view.php` exibe **Ver todas as respostas** quando a
capacidade e as regras de exibição da atividade permitem.

O comportamento foi reproduzido na homologação e corrigido apenas na instância
limpa por uma substituição de papel: **Estudante → Impedir** para essa
capacidade. A cobertura Behat existente testa cenários de professor, mas não
protege o caso de estudante com a configuração padrão.

**Correção recomendada:** retirar `student => CAP_ALLOW` de
`readallresponses`, manter a substituição de papel documentada até uma versão
corrigida e adicionar cenário Behat que garanta que estudante não vê nem acessa
o relatório geral.

### A-03 — Ações destrutivas administrativas sem proteção CSRF

**Severidade: alta**  
**Arquivos:** `questions.php:85-145`, `fbsections.php:101-110,253-280`

As operações de exclusão de pergunta (`delq`, `delpermanentlyq`) e de remoção
de questão/seção de feedback são acionadas por parâmetros de URL. Elas exigem
capacidade administrativa, mas os respectivos caminhos não usam
`require_sesskey()` ou `confirm_sesskey()` antes da mutação.

**Correção recomendada:** trocar operações destrutivas para POST submetido por
`moodleform` ou confirmação Moodle com `sesskey`; exigir `require_sesskey()`
no ponto em que a exclusão é efetivada; criar teste Behat para URL sem sesskey
ser recusada.

### A-04 — Leitura direta de `$_REQUEST`

**Severidade: baixa**  
**Arquivo:** `classes/question/fileupload.php:109`

O parâmetro `resume` é lido diretamente de `$_REQUEST`, em vez de
`optional_param('resume', ..., PARAM_BOOL)`. Embora o uso observado só altere
o fluxo de preparação da área de rascunho, foge ao padrão Moodle de validação
centralizada.

**Correção recomendada:** receber o estado previamente validado pela página ou
usar `optional_param()` com o tipo apropriado.

### A-05 — Texto não internacionalizável

**Severidade: baixa**  
**Arquivo:** `classes/question/radio.php:148`

Há o texto literal `Text for ` na interface. Ele não passa pelo sistema de
strings de idioma do Moodle.

**Correção recomendada:** criar string em `lang/en/questupload.php`, fornecer
traduções e obter o texto por `get_string()`.

## Verificações aprovadas

- Todos os arquivos PHP da cópia auditada passaram no `php -l` do PHP 8.3.
- Não foram encontrados drivers SQL diretos (`mysqli`, `PDO`, `mysql_*` ou
  equivalentes); o acesso usa predominantemente a API `$DB` do Moodle.
- Parâmetros de páginas analisadas usam majoritariamente
  `required_param()`/`optional_param()` com `PARAM_*`.
- Páginas analisadas usam login/contexto/capacidades Moodle; por exemplo,
  `myreport.php` impede explicitamente que um aluno consulte o `userid` de
  outra pessoa.
- Há `db/install.xml`, `db/upgrade.php` com `upgrade_mod_savepoint()`,
  backup/restauração e provider de privacidade com exportação e remoção de
  dados.
- Existem testes PHPUnit e um conjunto Behat amplo, inclusive de respostas e
  permissões.

## Limites da auditoria

Esta revisão foi estática e não executou PHPUnit, Behat ou PHPCS: a cópia local
do Moodle não possui os executáveis Composer correspondentes. Também não foi
explorada a API móvel com dados reais, para não modificar a instância limpa.

Antes de produção, as correções A-01 a A-03 devem ser implementadas em uma
branch própria, cobertas por testes e validadas em uma instalação descartável.
Até isso ocorrer, o Questupload não deve ser adotado em produção para coleta de
respostas ou anexos sensíveis.
