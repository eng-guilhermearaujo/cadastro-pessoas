function TabelaPessoas({ pessoas, onEditar, onExcluir }) {
  const mostrarAcoes = Boolean(onEditar && onExcluir);

  if (pessoas.length === 0) {
    return <p className="vazio">Nenhum registro encontrado.</p>;
  }

  return (
    <table className="tabela">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Idade</th>
          <th>CPF</th>
          {mostrarAcoes && <th>Ações</th>}
        </tr>
      </thead>
      <tbody>
        {pessoas.map((pessoa) => (
          <tr key={pessoa.id}>
            <td>{pessoa.id}</td>
            <td>{pessoa.nome}</td>
            <td>{pessoa.idade}</td>
            <td>{pessoa.cpf}</td>
            {mostrarAcoes && (
              <td>
                <div className="acoes">
                  <button
                    type="button"
                    className="btn btn-editar"
                    onClick={() => onEditar(pessoa)}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="btn btn-excluir"
                    onClick={() => onExcluir(pessoa.id)}
                  >
                    Excluir
                  </button>
                </div>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TabelaPessoas;