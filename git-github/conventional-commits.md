# Mensagens que explicam a mudança
Use `tipo(escopo): ação`. O escopo é opcional.

- `feat(ativos): adiciona filtro por categoria`
- `fix(carteira): inclui a quantidade no rendimento mensal`
- `refactor(calculo): centraliza a fórmula dos cartões`
- `test(carteira): cobre carteira vazia`
- `docs: explica a configuração local`
- `chore: ignora logs locais`

Se a mudança altera o resultado de uma conta errada, escolha fix. Se preserva o resultado e só muda a estrutura, escolha refactor. Confira se o diff sustenta a mensagem.
