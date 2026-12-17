## Para automatizar commits no Codex

Acrescente este trecho ao AGENTS.md.

```md
## Git direto
Depois de cada alteração aprovada e testada, faça commit e push na branch atual, sem criar ou trocar branches. Confira o destino e os arquivos. Use git add . somente se todas as mudanças forem da tarefa e estiverem revisadas. Caso contrário, adicione os caminhos específicos. Não inclua segredos nem trabalho alheio. Revise git diff --cached, use uma mensagem no formato "tipo: descrição" e execute git push. Se houver conflito, destino incerto ou falha, pare e informe o motivo. Nunca force o envio. Informe o hash e o resultado.
OBS: não tenha medo de fazer commites, mas também não exagere. 
```
