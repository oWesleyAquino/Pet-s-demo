# Pet’s — Pet Shop • Creche • Hotel

Versão **1.0.0** · Protótipo demonstrativo independente · Wesley Aquino, Designer Full Stack.

Aplicação web responsiva para apresentar uma experiência de atendimento pet: cliente solicita serviços pelo celular; administração acompanha agenda, cadastros, estadias e financeiro no desktop. As duas áreas funcionam também no outro formato de tela.

**Status:** front-end funcional, sem backend, sem autenticação real e sem sincronização entre dispositivos. Use somente dados fictícios. Não representa contratação ou aprovação de um pet shop.

## Executar no VS Code

1. Instale Node.js 20 ou superior.
2. Extraia o ZIP em uma pasta como `C:\Dev\pets-demo`.
3. Abra essa pasta no VS Code e o terminal integrado.
4. Execute:

```bash
npm run dev
```

Abra `http://localhost:5173`. Não abra `index.html` por duplo clique: os módulos JavaScript precisam de um servidor HTTP.

Não há dependências externas de JavaScript para instalar. O projeto utiliza HTML semântico, CSS e módulos JavaScript nativos para simplificar execução e personalização desta primeira versão. É uma decisão diferente da stack preferencial Next.js/TypeScript; uma migração pode reutilizar as regras de domínio e o design system.

## Acessos demonstrativos

| Perfil | E-mail | Senha |
| --- | --- | --- |
| Cliente | cliente@pets.demo | pets123 |
| Administração | admin@pets.demo | admin123 |

A tela inicial oferece os dois acessos e já preenche as credenciais. A cliente demonstrativa é Marina Oliveira, com Bento e Luna. Os demais cadastros representam registros de gestão; criar um cliente não cria um novo login.

Login **simulado** por perfil. Não é controle de acesso de produção. Todo o código e os dados locais podem ser inspecionados pelo visitante.

## Funcionalidades

**Cliente:** início com próximos cuidados, cadastro/edição de pets e foto local, agendamento em quatro passos, validação de disponibilidade, consulta e cancelamento de solicitações, perfil do tutor e diário de creche/hospedagem.

**Administração:** indicadores, agenda diária/semanal, filtros de data/status, criação e reagendamento de atendimento, confirmação/início/conclusão, cadastro de clientes/pets, capacidade de creche/hotel, publicação de diário com foto local, receitas/despesas, pagamentos parciais, formas de pagamento, exportação CSV/JSON e restauração dos dados iniciais.

**Serviços e equipe:** catálogo consultável na interface; preços, duração e profissionais editáveis em `src/config.js`. A capacidade pode ser alterada pela administração. Não inclui estoque, comissões, integrações bancárias, pagamentos online ou mensagens reais.

## Fluxo para demonstrar

1. Entre como cliente e crie um agendamento para uma data futura.
2. Saia e entre como administração, **no mesmo navegador e endereço**.
3. Abra a solicitação na visão geral ou na agenda da data escolhida e confirme.
4. A confirmação cria a conta a receber vinculada ao atendimento.
5. Em Financeiro, registre um recebimento parcial; confira o saldo restante.
6. Abra Creche e hotel e publique uma atualização para a hospedagem da Luna.
7. Volte ao cliente e confira o status e a atualização da estadia.

Duas abas no mesmo navegador/endereço recebem alterações via evento `storage`. Abas têm sessões independentes; dispositivos diferentes não compartilham os dados. Não use modo anônimo se quiser manter as alterações após fechar a sessão.

## Regras de negócio

- Solicitação do cliente nasce pendente; confirmação administrativa gera receita prevista.
- Reservas pendentes também ocupam capacidade, para evitar excesso de solicitações.
- Banho e consulta: um atendimento por serviço/horário. A equipe é vinculada pelo catálogo; esta versão não gerencia múltiplas agendas de profissionais do mesmo serviço.
- Creche: capacidade por dia, sem contagem por turno.
- Hotel: capacidade por noite no intervalo `[entrada, saída)`. Diária calculada pela diferença das datas; sem cobrança adicional por horário.
- Status: pendente → confirmado → em atendimento → concluído. Entrada/saída de estadias utiliza a mesma sequência.
- Cliente pode cancelar pendente/confirmado quando não há pagamento. Cancelamento remove receita não paga e libera a vaga.
- Atendimento em andamento, concluído ou com pagamento exige tratativa fora do fluxo de cancelamento demonstrativo. Não há estornos.
- Reagendamento recalcula hotel e ajusta a conta, sem permitir total inferior ao que já foi pago.
- Financeiro distingue valor previsto, valor liquidado e saldo pendente.
- Caixa mensal considera **data do pagamento**; contas pendentes e tabela consideram **vencimento**.
- Cada pagamento é positivo e limitado ao saldo. Não há processamento de cobrança real.
- Fotos PNG/JPG/WebP até 1 MB são armazenadas em base64 localmente. Muitas fotos podem exceder a capacidade do navegador.
- A redução da capacidade preserva as reservas existentes; novas reservas são bloqueadas quando não há vaga.

## Personalizar para vender

Leia `docs/PERSONALIZACAO.md`. Nome, assinatura, cores principais, acessos demonstrativos, serviços e equipe estão em `src/config.js`. O logo original enviado está preservado em `public/assets/marca-referencia.png`.

A interface exibe apenas um recorte visual do símbolo por CSS e usa o nome/assinatura em texto editável. O arquivo original permanece com a descrição original. Antes da produção, substitua por SVG/PNG oficial aprovado da empresa; não é uma vetorização do logo.

As ilustrações SVG de pets foram desenhadas em código para esta demonstração e são locais, sem dependência de bancos de imagens. A fonte vem de Google Fonts, com fallback para fontes do sistema se não houver conexão.

## Verificações

```bash
npm run check
npm test
npm run build
npm start
```

`check`: sintaxe dos módulos. `test`: regras de hotel, creche, horários, vínculo tutor/pet e financeiro. `build`: copia a aplicação para `dist/`; `start` serve essa pasta. Consulte `docs/VALIDACAO.md` para limites e roteiro manual.

## Publicar no GitHub e Vercel

Crie um repositório chamado `pets-demo` ou outro nome profissional. Na pasta extraída:

```bash
git init
git add .
git commit -m "feat: add pet services demonstration v1"
git branch -M main
```

Adicione a URL do seu novo repositório como remote e envie a branch `main` pelo VS Code. Nunca inclua dados reais ou credenciais de produção.

Na Vercel, importe esse repositório com **Framework Preset: Other**, **Build Command: npm run build** e **Output Directory: dist**. O arquivo `vercel.json` já contém os comandos. Não são necessárias variáveis de ambiente. Todas as rotas são hash routes, evitando erros de refresh em hospedagem estática.

Nenhum repositório ou deploy foi criado automaticamente como parte desta entrega ZIP. Após publicar, confira as duas áreas pelo link público.

## Estrutura

- `index.html`: entrada, metadados e acessibilidade básica.
- `src/app.js`: telas, interações, sessão e formulários.
- `src/config.js`: marca, serviços, equipe e status.
- `src/domain.js`: reservas, datas e financeiro.
- `src/store.js`: dados iniciais e persistência.
- `src/styles.css`: tokens, componentes, responsividade e movimento reduzido.
- `public/assets/`: marca e ilustrações locais.
- `scripts/`: build e servidor local sem dependências.
- `tests/`: testes das regras de domínio.
- `docs/`: escopo, personalização e roteiro de verificação.
- `dist/`: build pronto para hospedagem estática.

## Evolução para produção

Exige backend com banco de dados, autenticação e autorização no servidor, segregação dos tutores, validação de capacidade transacional, upload de fotos, backups e integrações contratadas. Agendamento e financeiro reais não devem depender de localStorage. A demonstração não oferece prontuário médico, emissão fiscal ou contabilidade.

## Referências e créditos

- Direção visual: referência de Pet Shop App fornecida pelo usuário no Figma Community e screenshot de inspiração; princípios adaptados, sem copiar telas.
- https://www.figma.com/community/file/1270738874695001043/pet-shop-app
- https://dribbble.com/shots/26410020-Pet-Shop-Mobile-App-Design
- Marca: imagem fornecida pelo usuário; titularidade não verificada, usada como referência de conceito, sem reivindicação de propriedade.
- Projeto: Wesley Aquino — Designer Full Stack em transição para Front-end.

Não há métricas de conversão ou resultados comerciais comprovados associados ao protótipo.


## QA final e execução independente · 2026-11-25

[Case, execução e checklist de publicação](docs/2026-11-25%20-%20Case%20e%20aprovacao.md).

Comando após build: `node scripts/aprovar-local.mjs`. URL: http://127.0.0.1:4308/ . Cada aplicação tem aprovação separada; os resultados de Chromium, Firefox e WebKit estão no relatório da Fase 03. WebKit não equivale a Safari real. Publicação permanece pendente.


## Publicação aprovada · 2026-11-26

Aprovação visual individual informada pelo usuário na Fase 04. Publicar como demonstração/conceito, mantendo as limitações documentadas. Safari real, dispositivos físicos, leitores de tela, métricas de campo e direitos de ativos continuam pendentes de conferência. Não há confirmação de integração operacional ou resultados comerciais.

<!-- ENTREGA-FASE04 -->
## Entrega da Fase 04 · 2026-11-26

Código aprovado visualmente e validado localmente. Produção continua protegida; acesso público e smoke remoto pendentes da autorização específica de proteção Vercel. [Case atualizado, capturas e limites](docs/2026-11-26%20-%20Publicacao%20e%20evidencias.md). Os registros de pendência datados da Fase 03 abaixo/acima são históricos, anteriores ao aceite informado na Fase 04.
