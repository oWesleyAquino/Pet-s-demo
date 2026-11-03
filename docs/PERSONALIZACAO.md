# Personalização comercial

## Troca rápida por empresa

1. Altere `brand.name`, `brand.tagline`, `brand.slogan`, `brand.primary`, `brand.ink` e `brand.cream` em `src/config.js`.
2. Substitua o componente `logo()` em `src/app.js` por uma imagem oficial em `public/assets/`. Atualmente o símbolo usa recorte CSS do arquivo de referência e a assinatura usa texto.
3. Ajuste os tons auxiliares e estados de hover em `src/styles.css`. Confira contraste dos textos e foco após trocar a paleta.
4. Troque o título, descrição e theme-color em `index.html`, e o favicon.
5. Atualize `services`, `staff` e `brand.hours` em `src/config.js`. Mantenha IDs dos serviços ou ajuste os fluxos específicos de creche/hotel em `src/domain.js`.
6. Ajuste a semente em `src/store.js`; restaure a demonstração em Configurações para carregar a nova semente. Alterar a semente não apaga registros já salvos.
7. Ajuste imagens, textos e nomenclaturas por negócio. Conteúdos são locais e fictícios; não há WhatsApp de terceiros configurado.
8. Execute check, test e build; revise desktop/mobile antes de publicar.

## Visual definido

Amarelo mostarda #F2AA20, vinho #481F22, creme #FFF8EE, apoio pêssego/menta/lilás/amarelo suave. Fontes Manrope nos títulos e DM Sans no corpo, com fallback system-ui. Cards 20–28 px, botões cápsula, campos 14 px, bordas suaves. Cliente usa navegação inferior mobile e menu lateral desktop. Administração usa menu lateral desktop e gaveta mobile.

Hovers só em elementos interativos; foco visível, rótulos de campos, status por texto e cor, botões com áreas de toque a partir de 44 px. Dialog nativo, navegação por teclado, região de aviso e preferência de movimento reduzido.

## Rotas

`#/login-cliente`, `#/login-admin`, `#/inicio`, `#/agendar`, `#/pets`, `#/conta`, `#/agendamentos`, `#/estadia`.

Administração: `#/admin`, `#/agenda`, `#/clientes`, `#/pets-admin`, `#/hotel`, `#/financeiro`, `#/servicos`, `#/config`.

As rotas administrativas redirecionam para a área do perfil quando não correspondem à sessão. Isso é navegação de demonstração e não equivale a segurança real.
