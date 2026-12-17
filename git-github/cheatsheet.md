# Ciclo de uma alteração
Em um clone com remoto origin, abra uma branch para um exercício. Faça uma mudança no diário antes do comando add.
```sh
git status -sb
git remote -v
git switch -c estudo/rendimento
git diff
git add -- diario.md
git diff --cached
git commit -m "docs: registra teste de rendimento"
git push -u origin estudo/rendimento
```
A última linha publica e configura o upstream. Confira com `git branch -vv`. O comando `git restore --staged diario.md` retira o arquivo da preparação e mantém a edição. Para desfazer um commit publicado, use `git revert HASH` após conferir o hash em `git log --oneline`.

Em uma branch local ainda não compartilhada, com a árvore limpa, use `git fetch origin` e `git rebase origin/main` se a base for main. Em conflito, resolva e use `git add CAMINHO` seguido de `git rebase --continue`. Para cancelar use `git rebase --abort`.

**Prática** — Retire o diário da preparação. Em qual dos dois diffs aparece a mudança agora?
