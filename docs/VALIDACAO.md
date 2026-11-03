# Verificação da versão 1.0

## Executado nesta entrega

- Verificação de sintaxe dos módulos com `npm run check`.
- Nove testes automatizados de domínio aprovados: diárias de hotel, lotação por noite, liberação na saída, capacidade da creche, conflito de horário, vínculo tutor/pet, pagamentos parciais/limites, caixa por data de pagamento e datas inválidas.
- Build estático concluído com `npm run build`.
- Prévia aberta no navegador em desktop: acesso cliente, tela inicial, seleção de pet, seleção de serviço, data/horário, revisão e envio de solicitação.
- Alternância para acesso administrativo: solicitação do cliente exibida, confirmação e geração de conta a receber verificadas.
- Pagamento parcial de R$ 25 em uma conta de R$ 75 verificado no navegador: saldo R$ 50, caixa atualizado e movimento registrado.
- Revisão visual da tela inicial desktop com logo, cards, navegação e ilustrações locais.

## Limites

Não foi realizada uma auditoria WCAG completa nem medição de performance. Responsividade foi implementada em CSS, mas não houve ensaio físico em iPhone/Android nem inspeção em viewport móvel nesta entrega. Os demais fluxos possuem implementação e validação de domínio quando aplicável, mas não foram todos percorridos manualmente de ponta a ponta.

## Roteiro antes de uma apresentação

1. Testar 390 px, 768 px e 1440 px: menu inferior do cliente, gaveta administrativa, formulários e rolagem das tabelas.
2. Navegar por teclado: botões, links, campos, foco do dialog e fechamento com Escape.
3. Criar/editar pet e cliente, buscar e verificar campos vazios.
4. Solicitar reserva de hotel com saída igual à entrada; conferir erro. Testar lotação e reagendamento.
5. Publicar foto/texto na hospedagem; abrir pelo cliente no mesmo navegador.
6. Registrar receita/despesa, pagamento parcial/total e tentar valor acima do saldo.
7. Exportar CSV/JSON e conferir arquivo. Restaurar demonstração após salvar o que desejar manter.
8. Abrir a URL pública após o deploy e atualizar uma rota interna.

A semente do ZIP não contém alterações do teste de navegador: novos visitantes recebem o estado inicial.
