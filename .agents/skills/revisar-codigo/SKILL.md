---
name: revisar-codigo
description: "Revisar uma alteração ou módulo, priorizando erros funcionais, regressões e manutenção."
---

# Revisar codigo

1. Delimite o arquivo ou fluxo solicitado. Sem escopo explícito, examine git status e os diffs preparados e não preparados. Se não houver diff, indique o módulo analisado.

2. Trace uma entrada até a saída. Compare regra, implementação e testes. Procure um caso que diferencie comportamento correto e incorreto. No Rendfy, use mais de uma cota para detectar a confusão entre valor unitário e total.

3. Ordene os achados por impacto. Para cada um, cite arquivo, linha quando disponível, cenário reproduzível e correção mínima. Identifique hipóteses. Se nada for encontrado, indique o que faltou testar.

4. Em revisão, entregue os achados antes de editar. Se foi solicitada correção, implemente e rode um teste de regressão.
