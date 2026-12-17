# Ignorar um arquivo ou uma pasta

Abra ou crie .gitignore na raiz. Acrescente apenas as regras que precisa.

```gitignore
# Um arquivo na raiz
/anotacoes.txt
# Um arquivo específico
/backend/config/local.php
# Uma pasta inteira
/cache/
# Configurações locais, mantendo o exemplo
.env
.env.*
!.env.example
```

Confira qual regra se aplica e se o arquivo já está no Git.
```sh
git check-ignore -v --no-index -- anotacoes.txt
git ls-files -- anotacoes.txt
```
Se o segundo comando listar o arquivo e você quiser parar de versioná-lo mantendo a cópia local, use `git rm --cached -- anotacoes.txt`. Confira com `git diff --cached`. Se publicou uma senha, troque-a. Ignorar o arquivo não remove o histórico.
