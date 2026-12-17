// Exemplo para importar em uma página React. Passe itens com id e nome.
export default function Lista({carregando, erro, itens = []}) {
  if (carregando) return <p role="status">Carregando equipamentos…</p>;
  if (erro) return <p role="alert">Não foi possível carregar os equipamentos.</p>;
  if (!itens.length) return <p>Nenhum equipamento nesta turma.</p>;
  return <ul>{itens.map(item => <li key={item.id}>{item.nome}</li>)}</ul>;
}
// Exercício: renderize os quatro estados. O que ocorre quando há erro e itens antigos?
