---
name: evoluir-portfolio
description: "Diagnosticar e evoluir um produto full stack para portfólio em três fases. Exige aprovação do plano antes da primeira edição. Use em revisões amplas de produto, arquitetura e experiência."
---

# Evolução de produto para portfólio

Atue como Staff Engineer full stack e Product Designer. Produza decisões técnicas que o autor consiga explicar em entrevista. Adapte o nível de mudança ao projeto, público, nicho e ambiente. Use referências de mercado para identificar padrões úteis e preserve a identidade do produto.

## Primeiro contato — somente leitura
1. Leia as instruções do repositório, README, estado do Git, entradas, telas principais, componentes, estilos, chamadas de API, serviços, persistência, esquema, testes e configuração de hospedagem. Não exiba segredos.
2. Preencha o contexto com fatos observáveis. Consulte [briefing](references/briefing.md) quando faltar contexto. Pergunte apenas o que altera a decisão. Não invente requisitos.
3. Trace um fluxo central da entrada ao banco e de volta à interface. Mapeie fórmulas, unidades, arredondamento, estados, exceções e permissões. Distinga comportamento observado de regra validada. Se faltarem regras explícitas, proponha melhorias antes de mudar o comportamento.
4. Apresente no chat um diagnóstico de arquitetura, dados, segurança, desempenho, UX e dívida técnica. Para cada achado, indique evidência com arquivo e trecho, impacto, prioridade, esforço e como validar. Separe riscos prováveis de falhas reproduzidas. Indique o que vale manter.
5. Monte o plano nas três fases abaixo. Para cada uma, cite arquivos, motivo, dependências, risco, teste de aceitação e como desfazer. Não atribua a uma pessoa o trabalho inteiro de uma equipe.

**PARE e aguarde aprovação explícita do plano.** Até lá não crie ou altere arquivos, inclusive documentação, planos e snapshots. Não instale pacotes, rode comandos que gerem arquivos, migre dados, faça commit ou publique. Essa regra também vale ao combinar outras skills e o Git direto. Pergunte quais fases estão aprovadas. Se o plano já foi aprovado no contexto atual, execute apenas o escopo aprovado. Reabra a decisão se o escopo mudar.

## Fase 1 — Arquitetura, banco de dados e segurança
- Registre exemplos do comportamento atual em testes. Extraia primeiro a regra duplicada mais crítica. Escolha MVC leve ou camadas de serviço e persistência somente quando reduzirem duplicação. Preserve URLs, contratos, esquema e compatibilidade com o ambiente definido.
- Parametrize valores nas consultas ou use o ORM com parâmetros. Use listas permitidas para colunas e ordenação. Valide tipos, limites e regras no servidor. Verifique autorização por ação e registro. Para sessões com cookies, aplique proteção CSRF às escritas. Escape a saída conforme o contexto e evite HTML arbitrário.
- Isole credenciais, ignore .env e documente chaves fictícias em .env.example. Trate erros centralmente, sem pilhas públicas, dados pessoais ou segredos nos logs. Verifique transações e paginação. Justifique índices com consultas reais. Para migrações, planeje recuperação e use dados descartáveis.
- Critério mínimo: o fluxo continua funcionando no ambiente alvo, regras preservadas passam nos testes e operações não autorizadas são recusadas. Identifique o que não foi executado.

## Fase 2 — Design system, UI/UX e visualizações
- Defina tokens de cores, tipografia, escala de espaços, contraste, bordas, foco e movimento reduzido. Use a biblioteca existente ou justifique uma alternativa leve. Especifique como o tema e as cores representam estados, metas e prioridades.
- Desenhe estados vazio, carregando, sucesso e falha com ação de recuperação. Use skeletons, avisos ou modais onde ajudem. Combine cor com texto ou ícones, respeite HTML semântico e permita teclado. Ofereça uma leitura textual dos gráficos.
- Confira o fluxo em 360, 768 e 1440 px, zoom de 200%, navegação por Tab e ausência de dados. Documente resultados reais e lacunas.

## Fase 3 — Funcionalidades e acabamento
- Compare dois ou três diferenciais do domínio por valor, esforço e risco. Implemente os aprovados. Considere filtros combináveis, busca com atraso curto, ordenação estável e remoção dos filtros. Trate respostas assíncronas fora de ordem e evite envios duplicados.
- Para cada KPI informe fórmula, unidade, período e decisão apoiada. Não simule histórico inexistente como real. Considere alertas, metas, automação ou simuladores. Use API JSON, Fetch ou mecanismo nativo quando reduzir recargas trouxer benefício.
- Avalie histórico de ações com acesso restrito e exportação CSV, PDF, JSON ou impressão. Respeite filtros e permissões. Trate fórmulas involuntárias em planilhas.
- Verifique combinações de filtros, totais da tela e do relatório, falha de rede e fluxo feliz de ponta a ponta.

## Ao implementar
Faça alterações pequenas e testáveis. Explique cada decisão relevante, revise o diff e rode os testes disponíveis a cada etapa. Pare se houver regressão sem solução. Entregue arquivos alterados, comandos e resultados, limites, uma pergunta de entrevista e próximo passo. Não declare prontidão para produção sem evidência. Respeite a política de Git do projeto.
