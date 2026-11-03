# Vitrine do catálogo público de cursos

Bloco Moodle `block_catalogo_publico` que incorpora a superfície de descoberta fornecida por `local_catalogo_publico` na página inicial.

O bloco não replica consultas, filtros ou templates do catálogo. Ele usa o plugin local como fonte única dos resultados e pode ser posicionado em qualquer região de bloco compatível.

## Compatibilidade e dependência

- Moodle 4.5.x
- Versão atual: `2026101903`
- Requer `local_catalogo_publico` `2026101900` ou superior.

## Instalação

1. Instale o `local_catalogo_publico` em `local/catalogo_publico`.
2. Copie este diretório para `blocks/catalogo_publico`.
3. Na raiz do Moodle, execute:

   ```sh
   php admin/cli/upgrade.php --non-interactive
   php admin/cli/purge_caches.php
   ```

## Página inicial do tema Moocuems

Após selecionar o tema, posicione a vitrine na região `catalogo` com:

```sh
php blocks/catalogo_publico/cli/add_to_frontpage.php
php admin/cli/purge_caches.php
```

O script é idempotente: não cria outra instância se a vitrine já estiver na página inicial.

Também é possível usar o modo de edição da página inicial, adicionar o bloco **Vitrine do catálogo público de cursos** e selecionar a região `catalogo`. O script é preferível em produção porque define essa região automaticamente.

## Administração

Em **Administração do site → Plugins → Blocos → Vitrine do catálogo público de cursos**, é possível:

- mostrar ou ocultar o título da vitrine;
- definir o texto desse título.
