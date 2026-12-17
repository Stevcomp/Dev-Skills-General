---
name: configurar-gitignore
description: "Criar ou ajustar o .gitignore e verificar se um arquivo local continua rastreado pelo Git."
---

# Ignorar arquivos locais
1. Confirme o caminho relativo à raiz com git rev-parse --show-toplevel. Confira git status --short e git ls-files -- CAMINHO. Não abra nem imprima segredos.
2. Preserve regras existentes. Crie .gitignore na raiz se necessário e inclua o padrão mais específico, sem duplicação. Use /nome.ext para a raiz, /pasta/sub/arquivo.ext para caminho exato ou /pasta/ para diretório inteiro. Preserve .env.example se for um modelo sem segredos.
3. Confira git check-ignore -v --no-index -- CAMINHO e teste também um vizinho que deve continuar visível. Verifique git diff e git status.
4. Se o alvo estiver rastreado, explique que ignorar não altera o índice. Somente se o pedido incluir parar de versionar, use git rm --cached -- CAMINHO (para diretório, acrescente -r). Preserve o arquivo local e revise git diff --cached. Não limpe todo o índice. Se houver segredo publicado, oriente revogação e substituição. O histórico anterior permanece.
