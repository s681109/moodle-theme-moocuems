# Histórico de alterações — Moocuems

Este arquivo consolida as alterações entregues nas branches estáveis. O repositório não utiliza tags de distribuição; para auditoria detalhada, consulte também o histórico Git de cada branch.

## Tamanho configurável do rótulo do hero — 18/12/2026

- Adicionada a configuração de tamanho do texto do rótulo-pílula do hero, com validação de unidade CSS antes da compilação do SCSS.
- O tamanho padrão de `0.8rem` preserva a aparência existente; cada instalação pode usar valores como `1rem` ou `18px`.

## Paleta configurável — 17/12/2026

- Adicionada a aba **Cores e identidade visual** ao painel do tema para configurar cor primária, links, botões primários e cores semânticas do Bootstrap.
- Incluída a configuração da largura máxima da marca na barra de navegação.
- Os valores verdes institucionais foram preservados como padrão; configurações inválidas não são inseridas no SCSS.
- Validação focal no Moodle 5.1: compilação SCSS e PHPUnit específico aprovados.

## Consolidação documental — 16/12/2026

- Matriz de distribuição atualizada para Moodle 4.5 e 5.1.
- Documentados os ajustes recentes de filtro hierárquico, ementa opcional, rodapé em largura total e faixa de copyright.
- Referências de instalação, reversão e homologação mantidas em `docs/homologation/`.

## Moodle 5.1 — `MOODLE_501_STABLE`

- Tema `theme_moocuems`: versão `2026121700`, release `0.1.30`.
- Catálogo empacotado `local_catalogo_publico`: versão `2026121602`.
- Vitrine empacotada `block_catalogo_publico`: versão `2026121500`.
- Inclui os formulários públicos de autenticação com identidade institucional, a configuração de links de navegação, rodapé e área opcional de copyright.

## Moodle 4.5 — `MOODLE_405_STABLE`

- Tema `theme_moocuems`: versão `2026121605`, release `0.1.30`.
- Catálogo empacotado `local_catalogo_publico`: versão `2026121602`.
- Vitrine empacotada `block_catalogo_publico`: versão `2026120101`.
- Mantém a mesma experiência funcional compatível com a API do Moodle 4.5.

## Validação mais recente

Em 16/12/2026, a validação focal no Moodle 5.1 confirmou o filtro de categorias hierárquico, a seleção de categorias, a abertura de detalhes do curso e a exibição condicional da faixa de copyright. As configurações temporárias usadas no teste foram restauradas e os caches foram limpos ao final.

Para a implantação, siga obrigatoriamente [08-instalacao-backup-reversao.md](docs/homologation/08-instalacao-backup-reversao.md) e [12-posicionamento-vitrine-producao.md](docs/homologation/12-posicionamento-vitrine-producao.md).
