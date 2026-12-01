import { Link } from 'react-router-dom';

function NaoEncontrada() {
  return (
    <main className="container centro">
      <h1>404</h1>
      <p>Página não encontrada.</p>
      <Link to="/">Voltar para a Home</Link>
    </main>
  );
}

export default NaoEncontrada;