---
name: refatorar-com-testes
description: "Refatorar código duplicado mantendo contratos e comportamento, com testes antes e depois."
---

# Refatorar com testes

1. Mapeie chamadores e contratos de entrada e saída. Registre valores, arredondamento e tratamento de erros atuais. Identifique divergências antes de juntar funções.

2. Crie testes de caracterização para casos comuns, limites e entradas vazias. Execute antes da mudança. Separe defeitos existentes da refatoração.

3. Extraia uma responsabilidade por vez. Preserve telas, nomes públicos e esquema. Migre os chamadores e procure referências antigas.

4. Rode novamente os testes, examine git diff e apresente o que foi preservado. Se faltar runtime, forneça os comandos e marque explicitamente como pendente.
