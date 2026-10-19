# 02: Configurar conteúdo editorial e ativos do tema

**What to build:** configurações administrativas nativas para que administradores do site personalizem o conteúdo editorial e os ativos da página inicial sem editar código.

**Blocked by:** 01: Estruturar o tema autónomo e a navegação pública.

**Status:** resolved

## Answer

Foram adicionadas as abas nativas **Identidade visual** e **Conteúdo da página inicial** às configurações do tema. Elas oferecem upload pela File API para marca completa, marca compacta, favicon e imagem do hero; rótulo e título do hero como texto simples; e os campos de texto rico nativos para apoio do hero e conteúdo institucional.

O layout público usa esses dados, com fallback para a marca local existente e para os textos iniciais. A imagem do hero só é exibida quando enviada e recebe o texto alternativo configurado. O callback `theme_moocuems_pluginfile()` serve exclusivamente as áreas de arquivo permitidas no contexto do sistema.

- [x] Administradores podem definir rótulo e título do hero como texto simples.
- [x] Administradores podem editar texto de apoio do hero e conteúdo institucional com editor HTML nativo do Moodle.
- [x] Administradores podem enviar marca completa, marca compacta, favicon e imagem do hero pela File API do Moodle.
- [x] Imagem informativa do hero possui configuração de texto alternativo; conteúdo e arquivos não dependem de caminhos externos.
