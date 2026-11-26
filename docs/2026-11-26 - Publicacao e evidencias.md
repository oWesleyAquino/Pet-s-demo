---
tipo: case-publicacao
data: 2026-11-26
status: local-validado-producao-protegida
---
# Pets Demo — Publicação e evidências

Aprovação visual informada pelo usuário na Fase 04. Direção: Cuidado acolhedor e orientação gradual.

## Experiência implementada

Pet selecionado acompanha o agendamento, progresso deriva da etapa, seleção tem destaque e rodapé preserva acesso às ações; indicador decorativo não intercepta o checkbox.

## Estado observado

- Commit de código validado: `4b84ae839df9a731978d375fa4eb7ebb4c7f5b2a`.
- Branch de produção configurada: `main`; histórico e branch local de modernização preservados.
- Produção permanece com autenticação Vercel. Build protegido pronto; acesso público e smoke remoto não declarados concluídos. Autorização específica de mudança de proteção pendente.
- Deployment preparado: `dpl_4731yuaEzbrNSHR2oaY4HPSChy7V`.
- Smoke local: 1 rota(s), sem achados axe, imagens quebradas, erros HTTP da origem ou exceções de página no escopo executado.
- Reflow na primeira rota: 390, 768, 1024 e 1440 px. As quatro larguras não foram executadas em todas as rotas por esse smoke.
- Três cenários de interação: desktop normal, mobile normal e mobile com movimento reduzido; cenário de jornada composto. Testes desta fase em Chromium/Chrome. Resultados anteriores em Firefox/WebKit permanecem históricos; WebKit não equivale a Safari real.
- Métricas exploratórias sem throttling não são Core Web Vitals de campo.

## Capturas

![Pets Demo — local-fase04, 390 px](case-fase04/local-fase04-390.png)

![Pets Demo — local-fase04, 1440 px](case-fase04/local-fase04-1440.png)

## Execução independente

Consultar o comando do README e o script local existente. No Second Brain, também é possível usar:

```powershell
node "C:/Users/weles.AVELL_W/Documents/Second Brain/Dev/Referências/QA-Fase03/iniciar.mjs" pets
```

URL local: http://127.0.0.1:4308/#/agendar . Next exige dependências e build.

## Limites e pendências

Dados fictícios e reservas locais demonstrativas. Para abrir a rota, entrar na conta demonstrativa de tutor.

Safari real, dispositivos físicos, leitores de tela, métricas reais de usuários e direitos/licenças de ativos permanecem pendentes. Os testes não certificam conformidade completa ou operação comercial real.

## Rollback

Conferir o commit anterior e o deployment anterior READY no relatório consolidado da Fase 04. Usar rollback apenas no projeto/equipe conferidos e validar novamente a URL. Reverter código com commit, sem force push. Não há garantia de rollback instantâneo onde não existia produção anterior READY.

Fonte: pedido do usuário, código e ensaios registrados em 26/11/2026; síntese do Codex. Evidências completas, vídeos e tentativas anteriores permanecem no Second Brain, no painel local da Fase 04.
