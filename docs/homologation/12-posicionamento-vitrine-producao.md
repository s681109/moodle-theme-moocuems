# Posicionamento da vitrine na página inicial de produção

Use este procedimento na implantação do portal UEMS Virtual em Moodle 4.5.

## Momento de execução

Execute o posicionamento da vitrine durante a janela de implantação, depois de:

1. Copiar `local_catalogo_publico`, `block_catalogo_publico` e `theme_moocuems` para a instalação Moodle.
2. Executar a atualização do Moodle.
3. Selecionar o tema **UEMS Virtual**.
4. Limpar os caches.

O posicionamento deve ocorrer antes da validação de fumaça e antes de desativar o modo de manutenção.

## Procedimento recomendado

No diretório raiz da instalação Moodle de produção, execute:

```sh
php blocks/catalogo_publico/cli/add_to_frontpage.php
php admin/cli/purge_caches.php
```

O primeiro comando adiciona o bloco **Vitrine do catálogo público de cursos** à página inicial, na região `catalogo` do tema. Ele é idempotente: se já existir uma instância do bloco nessa posição, informa o estado e não cria duplicidade.

## Configuração complementar da página inicial

1. Em Administração do site, pesquise por **Itens da página inicial**.
2. Configure os itens para visitantes e usuários autenticados como **Nenhum**. Isso evita a lista nativa “Cursos disponíveis”.
3. Ative o modo de edição na página inicial e confirme que a região `catalogo` contém somente a vitrine.
4. Caso algum bloco nativo esteja nessa região, mova-o para `side-pre` ou retire-o da página inicial. Não remova o bloco `catalogo_publico`.

## Alternativa pela interface

É possível adicionar o bloco pela página inicial, com o modo de edição ativo, escolhendo **Vitrine do catálogo público de cursos**. Depois, em **Configurar bloco**, defina a região como `catalogo`.

O script CLI é preferível em produção porque atribui a região correta automaticamente.

## Verificação final

Em janela anônima, abra a página inicial e confirme:

- hero e vitrine visíveis;
- busca, filtros e paginação operando;
- ausência de blocos Navegação, Administração e da lista nativa “Cursos disponíveis”.
