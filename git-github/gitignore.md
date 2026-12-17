# Ignorar sem perder arquivos locais
Na raiz do projeto, edite ou crie .gitignore. Escolha apenas as linhas úteis. A barra inicial ancora o caminho na raiz e a final identifica diretórios.

```gitignore
/nome-do-arquivo.ext
/pasta/subpasta/nome-do-arquivo.ext
/minha-pasta/
.env
.env.*
!.env.example
```

Confira a regra e o rastreamento separadamente:
```sh
git check-ignore -v --no-index -- nome-do-arquivo.ext
git ls-files -- nome-do-arquivo.ext
```
Se o segundo comando listar o arquivo e você quiser removê-lo do próximo commit mantendo a cópia local, use `git rm --cached -- nome-do-arquivo.ext`. Para uma pasta inteira, use `git rm -r --cached -- minha-pasta/`. Confira `git diff --cached` antes de confirmar. Arquivos antigos permanecem no histórico. Revogue segredos expostos.

[Manual do Git](https://git-scm.com/docs/gitignore)
