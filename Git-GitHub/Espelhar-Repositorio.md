# Espelhar um repositório com o histórico

Use para criar uma cópia independente de um projeto que você tem autorização para republicar. Os autores dos commits permanecem os mesmos. Issues, estrelas e comentários de pull requests não acompanham a cópia.

1. Crie no GitHub um repositório **vazio**, sem README, licença ou .gitignore. Confira a visibilidade e se o histórico pode ser compartilhado.
2. Em uma pasta fora de outros projetos, substitua os dois endereços pelos reais. Execute uma linha por vez.

```sh
git clone --bare https://github.com/COLEGA/PROJETO.git copia.git
cd copia.git
git remote add destino https://github.com/Stevcomp/NOVO-REPO.git
git remote -v
git ls-remote destino
```

3. Confira que destino é seu repositório novo. Continue somente se o último comando terminou sem erro e sem listar referências. **O espelhamento pode apagar ou sobrescrever referências no destino.**
4. Confira a prévia antes de executar a segunda linha.

```sh
git push --mirror --dry-run destino
git push --mirror destino
```

5. Compare os hashes e nomes das branches e tags. A ordem pode variar.

```sh
git show-ref --heads --tags
git ls-remote --refs destino "refs/heads/*" "refs/tags/*"
```

Para trabalhar na cópia, clone o novo endereço normalmente em outra pasta. Se o projeto usa Git LFS, siga também as [instruções específicas do GitHub](https://docs.github.com/en/repositories/creating-and-managing-repositories/duplicating-a-repository).
