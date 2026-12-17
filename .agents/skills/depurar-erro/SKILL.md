---
name: depurar-erro
description: "Investigar falha reproduzível em código, terminal ou automação quando houver mensagem de erro ou resultado inesperado."
---

# Depurar erro

1. Registre esperado, observado, versão e menor entrada que reproduz o problema. Remova dados privados de logs. Reproduza localmente quando possível.

2. Separe as etapas. Em uma Action que gera um SVG, confira também o conteúdo do SVG. Uma execução verde sozinha não comprova que o gráfico é válido.

3. Liste até três hipóteses em ordem de probabilidade. Teste uma variável por vez, registrando como cada evidência altera o diagnóstico.

4. Se autorizado a modificar, aplique a correção mínima e repita o caso original e um caso de controle. Entregue causa confirmada ou hipótese restante, arquivos e teste.
