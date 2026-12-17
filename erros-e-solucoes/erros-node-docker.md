# Quando o projeto não inicia
- **Missing script** — confira a pasta com Get-Location e liste scripts com npm run. Em um projeto dividido, confira o package.json de frontend e backend separadamente.
- **EADDRINUSE** — localize o processo com `Get-NetTCPConnection -LocalPort 3000`. Confirme o proprietário antes de encerrar algo ou escolha uma porta livre e atualize a URL usada pelo cliente.
- **ECONNREFUSED** — confirme se o serviço está rodando e se a URL faz sentido de onde o cliente executa. Consulte o [guia Docker](../tecnologias/docker/diagnostico.md).

Depois da mudança, repita o comando original e confira uma resposta da aplicação.
