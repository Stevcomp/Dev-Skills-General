# Diagnosticar um serviço
Na pasta que contém o Compose de um projeto confiável, rode:
```sh
docker compose config --quiet
docker compose config --services
docker compose ps -a
docker compose logs --tail 40 NOME_DO_SERVICO
```
Substitua o nome pela saída do segundo comando. Confira qual serviço encerrou primeiro e o primeiro erro útil. O endereço localhost dentro de um contêiner aponta para ele mesmo. Entre serviços da mesma rede use o nome do serviço e a porta interna. Não compartilhe logs com segredos.

**Prática** — Descreva por que o navegador pode usar localhost e a API em outro contêiner pode precisar de db. Não remova volumes para depurar uma falha de conexão.
