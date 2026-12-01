import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import PainelControle from './components/PainelControle';
import NaoEncontrada from './components/NaoEncontrada';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/painel-controle" element={<PainelControle />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </>
  );
}

export default App;