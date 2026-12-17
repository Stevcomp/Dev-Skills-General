# Diagnóstico Git

| Sintoma | Investigue | Próxima decisão |
|---|---|---|
| non-fast-forward | `git fetch origin` e `git log --oneline --left-right HEAD...@{u}` em Bash, com upstream | Se só o remoto avançou, use `git pull --ff-only`. Se divergiu, reveja os commits antes de integrar. |
| no upstream | `git branch -vv` e `git remote -v` | Para publicar uma branch nova no destino conferido, use `git push -u origin HEAD`. |
| pathspec | `git status -sb`, `git branch -a`, `git ls-files` | Confira grafia e diretório. Use aspas em caminhos com espaços. |

## Caso real do perfil
A Action terminou verde e o SVG gerado exibia “Resource not accessible by integration”. O sintoma estava no próprio arquivo. Retiramos o cartão do README. A causa exata da falha de permissão ficou em aberto. Ao investigar automações, verifique também o conteúdo publicado.
