# Dev Skills General

**Felipe Stevanato Ribeiro · Desenvolvimento de Sistemas · SENAI-SP**

Biblioteca pessoal de programação. Cada entrada deve me ajudar a resolver um problema, verificar a solução e explicá-la em uma entrevista.

## Versão 2 · Aplicação em projetos

| Procedimento | Como começar |
|---|---|
| [Evoluir portfólio](.agents/skills/evoluir-portfolio/SKILL.md) | `$evoluir-portfolio Analise o Rendfy e aguarde aprovação.` |
| [Configurar gitignore](.agents/skills/configurar-gitignore/SKILL.md) | `$configurar-gitignore Ignore apenas /cache-local/ e verifique o índice.` |
| [Git direto](.agents/skills/git-direto/SKILL.md) | `$git-direto Publique a correção validada na branch atual.` |

[Prompt para o Rendfy](agentes-ia/prompts/evoluir-portfolio.md) · [Guia de .gitignore](git-github/gitignore.md) · [Modelo de aprovação](agentes-ia/modelos-agents-md/AGENTS-portfolio.md)

**Ativação no Rendfy** — Copie as pastas de skills desejadas, incluindo references, para .agents/skills/ do Rendfy. Mescle [aprovação](agentes-ia/modelos-agents-md/AGENTS-portfolio.md) no AGENTS.md da raiz. Se quiser publicar automaticamente, incorpore também [Git direto](agentes-ia/modelos-agents-md/AGENTS-git-direto.md), substituindo regras conflitantes. Essa política mantém a branch atual, inclusive main se ela for a atual. Não use em projetos que exigem PR para toda alteração. Os exemplos de branches no guia de Git são exercícios separados.

**Atualização da biblioteca** — Se já usa a versão anterior, compare os arquivos e preserve suas edições pessoais. O ZIP não contém histórico Git. Não substitua a pasta .git.

## Primeira sessão · 30 minutos
1. **5 min** — Uma posição custou R$ 100 no total e paga R$ 0,10 por cota em 10 cotas. Outra custou R$ 300 no total e paga R$ 0,30 por cota em 5 cotas. Preveja a renda e o percentual mensal da carteira antes de abrir o [exercício Rendfy](tecnologias/javascript-node/rendfy.test.mjs).
2. **10 min** — Na raiz, use Python 3.9+ e Node.js 20+. Execute `py validar.py` no Windows ou `python3 validar.py` no Linux. Sem bibliotecas externas. Para rodar só o JavaScript use `node --test tecnologias/javascript-node/rendfy.test.mjs`.
3. **10 min** — Em uma cópia, substitua a soma dos rendimentos por uma soma sem multiplicar pelas cotas. Qual teste falha? Restaure a fórmula. Explique por que o custo total não deve ser multiplicado.
4. **5 min** — Registre a conclusão no [diário](diario.md). Tente explicar o cálculo sem consultar o código amanhã.

<details>
<summary>Conferir o raciocínio</summary>

R$ 1,00 + R$ 1,50 = R$ 2,50. Sobre R$ 400, isso equivale a 0,625%. A média simples dos dois percentuais daria peso igual a posições de tamanhos diferentes. Neste exercício, custo zero devolve null para percentual indefinido. O Rendfy original usa zero. Decida como exibir esse caso antes de alterar o PHP.

</details>

## IA aplicada ao trabalho
[AGENTS.md](AGENTS.md) orienta o trabalho neste repositório. As skills abaixo descrevem tarefas específicas. Os prompts são textos para colar manualmente. O comportamento de cada ferramenta pode variar.

| Tarefa no Codex | Exemplo |
|---|---|
| [Revisar código](.agents/skills/revisar-codigo/SKILL.md) | `$revisar-codigo Compare o painel e a tela de detalhes do Rendfy. Só liste os achados.` |
| [Depurar](.agents/skills/depurar-erro/SKILL.md) | `$depurar-erro O build passou, mas a página não carrega. Investigue sem publicar.` |
| [Refatorar](.agents/skills/refatorar-com-testes/SKILL.md) | `$refatorar-com-testes Centralize o cálculo de rendimento sem alterar a interface.` |
| [Estudar](.agents/skills/ensinar-programacao/SKILL.md) | `$ensinar-programacao Faça uma pergunta por vez sobre LEFT JOIN no exemplo Tenken.` |

Para aplicar ao Rendfy, copie a pasta completa de cada skill desejada para `.agents/skills/` dentro do clone do Rendfy. Preserve pastas existentes. Mescle as orientações de [PHP e MySQL](agentes-ia/modelos-agents-md/AGENTS-php-mysql.md) com o AGENTS.md da raiz. Abra uma nova sessão do Codex nesse projeto e confira a lista de skills com `/skills` na CLI. A biblioteca sozinha não altera os demais projetos.

Outros modelos para adaptar: [Node](agentes-ia/modelos-agents-md/AGENTS-node.md) · [React e Next.js](agentes-ia/modelos-agents-md/AGENTS-react-nextjs.md) · [Git direto sob pedido](agentes-ia/modelos-agents-md/AGENTS-git-direto.md).

Prompts para qualquer chat: [revisão](agentes-ia/prompts/revisao-de-codigo.md) · [depuração](agentes-ia/prompts/depuracao-de-erros.md) · [refatoração](agentes-ia/prompts/refatoracao.md).

## Próximas três sessões
- **Git** — Faça uma branch de estudo, edite o diário e revise o diff. [Comandos](git-github/cheatsheet.md) · [Commits](git-github/conventional-commits.md) · [Modelo de PR](.github/pull_request_template.md) · [Erros Git](erros-e-solucoes/erros-git.md).
- **SQL** — No [laboratório Tenken](tecnologias/banco-de-dados/tenken.sql), explique por que a terceira turma tem zero alunos. Troque LEFT JOIN por INNER JOIN e rode o [validador](validar.py). Restaure a consulta. O exercício usa SQLite em memória e dados fictícios, sem modificar o MySQL do projeto.
- **Interface e diagnóstico** — Teste os [quatro estados em React](tecnologias/react-nextjs/estados.jsx) em um projeto React existente. Simule uma API indisponível. [Docker](tecnologias/docker/diagnostico.md) · [Erros Node e Docker](erros-e-solucoes/erros-node-docker.md).

## Consulta rápida
- Modelos para mesclar no .gitignore do projeto: [Node](git-github/modelos-gitignore/node.gitignore) · [React](git-github/modelos-gitignore/react.gitignore) · [PHP](git-github/modelos-gitignore/php.gitignore). Verifique arquivos já rastreados separadamente.
- [VS Code](ferramentas/extensoes-recomendadas.md) · [Preferências](ferramentas/vscode-settings.json) · [PowerShell](ferramentas/atalhos-powershell.md).
- [Guia visual](design-systems/modern-tech/guia-cores-e-fontes.md) · [CSS](design-systems/modern-tech/globals.css).

## Como ampliar
Registre um caso real por semana. Transforme uma rotina repetida em skill quando conseguir explicar o gatilho, os passos e o critério de conclusão. Para praticar em seguida, use um orçamento fictício do Wattron ou um carrinho do MagicMerch. Nunca publique credenciais ou registros de clientes.

Referências: [AGENTS.md](https://developers.openai.com/codex/guides/agents-md/) · [Skills](https://developers.openai.com/codex/skills/) · [Git](https://git-scm.com/docs) · [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/).
