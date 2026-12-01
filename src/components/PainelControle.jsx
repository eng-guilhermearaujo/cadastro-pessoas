import { useEffect, useState } from 'react';
import {
  listarPessoas,
  buscarPessoas,
  criarPessoa,
  atualizarPessoa,
  excluirPessoa,
} from '../services/api';
import TabelaPessoas from './TabelaPessoas';

const formVazio = { nome: '', idade: '', cpf: '' };

function PainelControle() {
  const [pessoas, setPessoas] = useState([]);
  const [form, setForm] = useState(formVazio);
  const [editandoId, setEditandoId] = useState(null);
  const [termo, setTermo] = useState('');
  const [mensagem, setMensagem] = useState('');

  async function carregar() {
    const dados = await listarPessoas();
    setPessoas(dados);
  }

  useEffect(() => {
    carregar();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.nome || !form.idade || !form.cpf) {
      setMensagem('Preencha todos os campos.');
      return;
    }

    const pessoa = {
      nome: form.nome,
      idade: Number(form.idade),
      cpf: form.cpf,
    };

    if (editandoId) {
      await atualizarPessoa(editandoId, pessoa);
      setMensagem('Registro atualizado com sucesso!');
    } else {
      await criarPessoa(pessoa);
      setMensagem('Registro inserido com sucesso!');
    }

    setForm(formVazio);
    setEditandoId(null);
    carregar();
  }

  function handleEditar(pessoa) {
    setForm({ nome: pessoa.nome, idade: pessoa.idade, cpf: pessoa.cpf });
    setEditandoId(pessoa.id);
    setMensagem(`Editando o registro #${pessoa.id}`);
  }

  function cancelarEdicao() {
    setForm(formVazio);
    setEditandoId(null);
    setMensagem('');
  }

  async function handleExcluir(id) {
    if (!window.confirm('Deseja realmente excluir este registro?')) return;
    await excluirPessoa(id);
    setMensagem('Registro excluído com sucesso!');
    carregar();
  }

  async function handlePesquisar(e) {
    e.preventDefault();
    if (termo.trim() === '') {
      carregar();
      return;
    }
    const dados = await buscarPessoas(termo);
    setPessoas(dados);
  }

  function limparPesquisa() {
    setTermo('');
    carregar();
  }

  return (
    <main className="container">
      <h1>Painel de Controle</h1>
      <p className="subtitulo">Área restrita — inserir, pesquisar, editar e excluir registros.</p>
      {mensagem && <p className="alerta">{mensagem}</p>}

      <div className="painel-grid">
        <form className="cartao" onSubmit={handleSubmit}>
          <h2>{editandoId ? 'Editar pessoa' : 'Nova pessoa'}</h2>

          <label htmlFor="nome">Nome</label>
          <input
            id="nome"
            name="nome"
            value={form.nome}
            onChange={handleChange}
            placeholder="Ex.: Maria Silva"
          />

          <label htmlFor="idade">Idade</label>
          <input
            id="idade"
            name="idade"
            type="number"
            min="0"
            value={form.idade}
            onChange={handleChange}
            placeholder="Ex.: 30"
          />

          <label htmlFor="cpf">CPF</label>
          <input
            id="cpf"
            name="cpf"
            value={form.cpf}
            onChange={handleChange}
            placeholder="000.000.000-00"
            maxLength="14"
          />

          <div className="botoes">
            <button type="submit" className="btn btn-salvar">
              {editandoId ? 'Atualizar (PUT)' : 'Inserir (POST)'}
            </button>
            {editandoId && (
              <button type="button" className="btn btn-cancelar" onClick={cancelarEdicao}>
                Cancelar
              </button>
            )}
          </div>
        </form>

        <form className="cartao" onSubmit={handlePesquisar}>
          <h2>Pesquisar</h2>

          <label htmlFor="termo">Nome, idade ou CPF</label>
          <input
            id="termo"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            placeholder="Digite para pesquisar"
          />

          <div className="botoes">
            <button type="submit" className="btn btn-pesquisar">Pesquisar (GET)</button>
            <button type="button" className="btn btn-cancelar" onClick={limparPesquisa}>
              Limpar
            </button>
          </div>
        </form>
      </div>

      <TabelaPessoas
        pessoas={pessoas}
        onEditar={handleEditar}
        onExcluir={handleExcluir}
      />
    </main>
  );
}

export default PainelControle;