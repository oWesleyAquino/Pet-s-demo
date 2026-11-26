---
tipo: design-system
produto: pets
data: 2026-11-21
status: implementado-validado-localmente
---
# Design System Pet’s

## Fontes e propósito

Fonte normativa: [[06 - Recursos/Diretriz_Design_System_SaaS]]. Complementos: [[06 - Recursos/UX_Leis_e_Principios_Diretriz]], [[04 - Conhecimento/Estudos/Branding/Golden Circle/03 - Golden Circle - branding e UX]], `ESCOPO-V1.md`, `PERSONALIZACAO.md` e código existente. Leitura e aplicação em 2026-11-21; descrição em paráfrase, sem atribuir resultados de pesquisa com usuários.

**WHY:** facilitar a solicitação e o acompanhamento de cuidados, com uma operação administrativa compreensível. **HOW:** etapas explícitas, status textuais, formulários nativos e uma base compartilhada local. **WHAT:** experiência do tutor e painel administrativo da mesma aplicação `Dev/pets-demo`.

## Foundations implementadas

Fonte única em `src/tokens.css`. `src/config.js` continua permitindo personalizar as três cores da marca; o contrato de configuração foi preservado. Não compartilhar tokens de marca com o Fluxora.

| Fundação | Definição |
| --- | --- |
| Marca preservada | Mostarda `#F2AA20`, vinho `#481F22`, creme `#FFF8EE`; arquivo original do símbolo preservado |
| Superfícies | `--canvas`, `--surface`, `--surface-subtle`, `--line`, `--border-control` |
| Texto e foco | `--ink`, `--muted`, `--on-primary`, `--focus` |
| Estados | `--success`, `--warning`, `--info`, `--danger` e fundos correspondentes |
| Apoios | Pêssego, menta, lilás e amarelo suave; agrupamento de serviços preservado |
| Tipografia | Manrope para títulos e DM Sans para leitura; fallback do sistema preservado |
| Escala | 12, 14, 16, 20 e 28–38 px; marca mantém sua composição própria |
| Espaçamento | 4, 8, 12, 16, 20, 24, 32 e 48 px |
| Geometria | Campos 14 px, cards 24 px e botões cápsula |
| Elevação | `--shadow` e `--shadow-overlay` |
| Motion | 140, 200 e 280 ms; curvas standard e enter; transições de etapas consomem os tokens |
| Grid | Colunas flexíveis; pontos de adaptação existentes em 760, 1150 e 1440 px; ajuste compacto em 360 px |
| Tema | Claro. O produto não tinha modo escuro; sua criação não é necessária para completar as jornadas existentes |

## Biblioteca e estados

`src/ui.js` reúne as primitivas compartilhadas: `button`, `field`, `select`, `chip`, `empty`, `icon` e escape de texto. `src/accessibility.js` associa erros aos campos, marca e limpa erros nativos, leva o foco ao erro de domínio e adiciona rótulos às células responsivas. As telas mantêm domínio e persistência em `domain.js` e `store.js`, sem dependências novas.

| Componente | Variantes e comportamento |
| --- | --- |
| Botão | primary, ghost, danger, icon e text; hover, foco, active, disabled e busy |
| Campo e select | Rótulo nativo, required, limites existentes, focus, `aria-invalid`, descrição de erro e preservação da entrada |
| Status | Aguardando confirmação, confirmado, em atendimento, concluído e cancelado; texto e tom semântico |
| Card | Serviço, pet, agendamento, atualização e indicador; elevação aplicada conforme função |
| Tabela | Semântica preservada; células rotuladas em cards no mobile e tabela no desktop |
| Etapas | Pet, serviços, datas e revisão; uma única etapa com `aria-current="step"`; valores preservados ao voltar |
| Modal | `dialog` nativo, Escape, fundo inerte, contenção de foco, rolagem e retorno ao acionador |
| Menu administrativo mobile | Modal com os mesmos destinos da sidebar e saída da conta; indicador de expansão |
| Notificações | Dados locais existentes; sem push ou mensagens externas |
| Vazio e erro | Orientação contextual, contraste e região de aviso; erros de domínio recebem foco |
| Calendário | Seletores nativos de data e horário; disponibilidade validada sobre a base local, sem promessa de tempo real |

## Jornadas e decisões de UX

Tutor: entrar → cadastrar/editar pet → escolher um ou mais serviços → escolher datas e horários → revisar → solicitar → acompanhar status/histórico. Administração: entrar → encontrar solicitação na agenda/data → confirmar → iniciar/concluir → registrar atualização local. Creche e hotel mantêm períodos e capacidade próprios. Financeiro conserva os registros manuais demonstrativos e suas regras.

A navegação inferior permanece própria do cliente mobile. A administração abre um menu modal, com Escape e saída da conta. Tabelas deixam de exigir rolagem horizontal no smartphone. Títulos, metadados, estimativas e status usam hierarquia consistente. Conteúdo de configuração técnica foi retirado dos textos de tarefa; instruções de personalização continuam nos documentos originais.

Não foram criadas autenticação real, sincronização entre dispositivos, cobrança online, comunicação automática ou disponibilidade remota. Nenhuma estrutura de dados ou regra de domínio foi migrada. `domain.js`, `store.js`, marca e catálogo originais permanecem preservados.

## Validação e limites

Evidências e resultados desta execução ficam em [[02 - Projetos/Design System Fluxora e Pets/2026-11-21 - Relatorio consolidado]]. As capturas e testes de navegador usam dados sintéticos em contextos novos. Emulação de tela não equivale a teste físico em iPhone ou auditoria WCAG completa.

Hipótese: hierarquia mais clara, metadados legíveis e etapas acessíveis reduzem fricção. Essa hipótese ainda depende de pesquisa com pessoas usuárias; testes técnicos não medem satisfação nem eficiência real.

Validação executada em 2026-11-21: sintaxe de seis módulos, nove testes de domínio, build estático, 12 verificações de navegador e teste do build servido por HTTP. As verificações incluem cadastro, solicitação, confirmação, recebimento parcial, atualização, conclusão, múltiplos serviços, creche em dois dias, hotel, retorno entre etapas, rotas em quatro larguras, menu/foco/teclado, redução de movimento, estados vazios e contraste mínimo 4,5:1 nos cinco status. Nenhum erro de JavaScript ou console foi registrado nesses cenários. Nove recursos do build foram comparados por SHA-256 com a fonte, e ambos os perfis foram abertos no build.
