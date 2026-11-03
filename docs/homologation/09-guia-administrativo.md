# Item 9 — Guia administrativo

Este guia usa somente telas nativas de Administração do site. Todas as alterações exigem a capacidade administrativa `moodle/site:config`.

## Tema UEMS Virtual

Caminho: **Administração do site → Aparência → Temas → UEMS Virtual**.

| Aba | Administração disponível |
| --- | --- |
| Navegação | URL do catálogo usada pelos botões e links do tema. |
| Identidade visual | Logo completa, logo compacta e favicon. |
| Conteúdo da página inicial | Exibição e textos do hero, imagem e texto alternativo, conteúdo institucional, título do catálogo na home e seção “Como funciona”. |
| Catálogo e Como funciona | Título do catálogo na página inicial; exibição, títulos, descrições e ação dos quatro passos. |
| Rodapé | Exibição do rodapé, logo, texto alternativo, botão “Voltar ao topo”, títulos e links das três colunas. |

Após salvar alterações visuais importantes, usar **Administração do site → Desenvolvimento → Limpar todos os caches** e revisar a página inicial em janela anônima.

### Cuidados de conteúdo

- Preencha texto alternativo para logos e imagens quando eles transmitirem informação.
- Mantenha os títulos curtos para evitar quebra excessiva em telas pequenas.
- Use URLs completas e HTTPS nos links do rodapé publicados externamente.
- Desative uma seção por sua caixa de exibição quando ela não for necessária; não é preciso apagar seu conteúdo.

## Catálogo público de cursos

Caminho: **Administração do site → Plugins → Plugins locais → Catálogo público de cursos**.

| Configuração | Efeito |
| --- | --- |
| Título do catálogo | Título usado na página própria do catálogo. |
| Rótulo do campo de busca | Texto mostrado acima da busca; vazio restaura `Buscar...`. |
| Texto do botão de acesso | Rótulo do botão que abre o curso na página de detalhes. |
| Texto do botão de retorno | Rótulo do botão que retorna ao catálogo na página de detalhes. |
| Metadados | Mapeia, por `shortname`, campos personalizados nativos para duração, nível, público, certificado e tutor. Vazio desativa o respectivo metadado. |

Os cursos são gerenciados pelo Moodle normal. Para aparecer publicamente, curso e categoria precisam estar visíveis. Curso ou categoria ocultos deixam de aparecer também por URL direta de detalhes. A imagem do cartão é a imagem de resumo do próprio curso; sem ela, o catálogo mostra um placeholder.

O filtro de nível aparece somente se houver um mapeamento de nível válido e valores nos cursos elegíveis.

## Vitrine do catálogo na página inicial

Caminho: **Administração do site → Plugins → Blocos → Vitrine do catálogo público de cursos**.

- **Exibir título da vitrine** controla o cabeçalho exibido acima dos filtros quando o bloco está na página inicial.
- **Título da vitrine** define esse texto quando a opção está ativa.

Para posicionar a vitrine, ative o modo de edição apenas para mover/adicionar o bloco na região adequada da página inicial. Ao concluir, desligue o modo de edição. O seletor nativo do cabeçalho é o único controle necessário; não há botão adicional de configuração de modo.

## Verificação após mudanças

1. Conferir página inicial deslogada e autenticada.
2. Testar busca, categoria, nível e paginação.
3. Abrir detalhes de um curso visível e confirmar título, imagem, botões e ementa.
4. Verificar celular ou viewport estreito quando houver mudança de textos, imagem ou rodapé.
5. Limpar caches se a alteração não aparecer imediatamente.

## Limites do catálogo

- A página pública não deve expor arquivos, nomes de atividades, links protegidos ou conteúdo de tópicos indisponíveis.
- Ações de acesso, matrícula e permissões continuam no fluxo nativo do Moodle.
- A validação de certificado é fornecida pelo plugin/serviço configurado no Moodle; o tema somente aponta para a rota definida na navegação.
