# Questupload — privacidade das respostas

## Contexto validado

Instância limpa Moodle 4.5, atividade `Formulário com Anexos` (Questupload),
instalada a partir da branch `MOODLE_404_STABLE`.

## Achado

A definição padrão da versão avaliada atribui a capacidade
`mod/questupload:readallresponses` ao papel **Estudante**. Com a configuração
da atividade que permite exibir respostas após o envio, isso disponibiliza o
atalho **Ver todas as respostas** também para alunos.

Isso não é adequado quando os envios devem ser privados entre alunos.

## Correção aplicada na instalação limpa

Foi criada uma substituição no contexto de sistema:

| Papel | Capacidade | Permissão |
| --- | --- | --- |
| Estudante | `mod/questupload:readallresponses` | Impedir |

Após limpar os caches, a capacidade foi validada no contexto do módulo da
atividade:

- `aluno.teste`, `aluno.teste2` e `aluno.teste3`: negada;
- `admin`: permitida.

O próprio `report.php` do Questupload verifica essa capacidade antes de
renderizar o relatório; portanto, o acesso direto pela URL também é recusado
para alunos.

## Procedimento obrigatório em produção

Depois de instalar o Questupload e antes de liberar qualquer atividade:

1. Acesse **Administração do site → Usuários → Permissões → Definir funções**.
2. Abra o papel **Estudante**.
3. Localize `mod/questupload:readallresponses` (Ler resumos de respostas,
   sujeito aos períodos de abertura).
4. Defina a permissão como **Impedir** e salve.
5. Limpe os caches em **Administração do site → Desenvolvimento → Limpar todos
   os caches**.
6. Faça o teste com duas contas de aluno: cada uma pode ver somente suas
   próprias respostas e não deve receber o atalho **Ver todas as respostas**.

Repita a revisão para papéis locais personalizados que representem alunos ou
participantes. Professores e administradores podem permanecer autorizados,
conforme a política institucional.

## Nota de manutenção

Esta é uma configuração de papel do Moodle, não uma alteração no código do
plugin. Assim, ela permanece separada de atualizações futuras do Questupload;
deve, porém, ser revalidada após cada atualização relevante do plugin.
