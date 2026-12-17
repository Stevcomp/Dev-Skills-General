---
name: git-direto
description: "Publicar alterações validadas com commit e push na branch atual quando solicitado ou habilitado em AGENTS.md. Não usar em revisões somente leitura."
---

## Git direto na branch atual

Quando este fluxo estiver ativo, após cada tarefa ou correção relevante concluída e validada, faça commit e push automaticamente na branch atual. Nunca crie ou troque branches. Não publique diagnósticos sem alterações. Respeite pedidos de somente leitura, de não publicar e as aprovações exigidas antes de editar.

1. Antes de trabalhar, confira git status --short --branch, git branch --show-current, git remote -v e git branch -vv. Registre as mudanças preexistentes e não as misture. Pare em HEAD destacado, conflitos, remoto incerto ou destino divergente.
2. Execute testes adequados e examine alterações rastreadas e arquivos novos. Não inclua segredos, artefatos ou trabalho alheio. Se já houver alterações preparadas alheias, pare sem desfazê-las. Se um arquivo misturar trabalho de outras pessoas e da tarefa, isole os trechos com segurança ou pare.
3. Na raiz, use git add . apenas quando todas as mudanças pertencerem à tarefa e já tiverem sido revisadas. Caso contrário use git add -- seguido dos caminhos específicos. Confira git diff --cached --check e git diff --cached. Não crie commits vazios.
4. Execute git commit -m "tipo: descrição" substituindo o exemplo por uma mensagem real, como "fix: corrige total de rendimentos". Execute git push se o upstream corresponder à mesma branch e ao remoto esperado. Sem upstream, se origin for o destino confirmado e a criação da referência remota estiver autorizada, use git push -u origin HEAD. Se não, informe a pendência.
5. Se falhar validação, autenticação, proteção de branch ou push, informe o erro sem forçar, reescrever histórico ou contornar proteções. Confirme o resultado com git status -sb e git log -1 --oneline. Informe branch, hash e se o push foi concluído.
