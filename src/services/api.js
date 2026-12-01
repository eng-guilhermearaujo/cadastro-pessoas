const API_URL = 'http://localhost:3001/pessoas';

// GET: lista todas as pessoas
export async function listarPessoas() {
  const resposta = await fetch(API_URL);
  return resposta.json();
}

// GET com filtro: pesquisa por nome, idade ou CPF
export async function buscarPessoas(termo) {
  const resposta = await fetch(`${API_URL}?q=${encodeURIComponent(termo)}`);
  return resposta.json();
}

// POST: insere uma nova pessoa
export async function criarPessoa(pessoa) {
  const resposta = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pessoa),
  });
  return resposta.json();
}

// PUT: atualiza os dados de uma pessoa
export async function atualizarPessoa(id, pessoa) {
  const resposta = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pessoa),
  });
  return resposta.json();
}

// DELETE: exclui uma pessoa pelo id
export async function excluirPessoa(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
}