import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Rodape from './components/Rodape';
import Home from './pages/Home';
import Cadastro from './pages/Cadastro';
import Visualizacao from './pages/Visualizacao';
import Detalhes from './pages/Detalhes';
import NaoEncontrada from './pages/NaoEncontrada';

const CHAVE_STORAGE = 'pacotes_viagem_26177895';

// 3 registros iniciais obrigatórios (um deles contendo o RA 26177895)
const PACOTES_INICIAIS = [
  {
    id: 1,
    destino: 'Recife - RA 26177895',
    valor: 1850,
    transporte: 'Aéreo',
    dataSaida: '2026-07-15',
  },
  {
    id: 2,
    destino: 'Campos do Jordão',
    valor: 620,
    transporte: 'Rodoviário',
    dataSaida: '2026-08-10',
  },
  {
    id: 3,
    destino: 'Cruzeiro Costa Brasileira',
    valor: 3400,
    transporte: 'Marítimo',
    dataSaida: '2026-12-20',
  },
];

export default function App() {
  const nomeSistema = 'Agência de viagens Mikael';

  // Estado centralizado com persistência no localStorage (Opcional 06)
  const [pacotes, setPacotes] = useState(() => {
    const salvos = localStorage.getItem(CHAVE_STORAGE);
    return salvos ? JSON.parse(salvos) : PACOTES_INICIAIS;
  });

  // Atualiza o localStorage sempre que o array de pacotes mudar
  useEffect(() => {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(pacotes));
  }, [pacotes]);

  // Função passada via props para o Cadastro adicionar um novo registro de forma imutável
  function adicionarPacote(novoPacote) {
    console.log('2. [App] Recebeu o pacote e atualizou o estado (useState):', novoPacote);
    setPacotes((anterior) => [...anterior, novoPacote]);
  }

  // Função passada via props para a Visualização remover um registro (Opcional 03)
  function removerPacote(id) {
    setPacotes((anterior) => anterior.filter((pacote) => pacote.id !== id));
  }

  return (
    <div className="layout-app">
      <Navbar nomeSistema={nomeSistema} totalPacotes={pacotes.length} />

      <main className="conteudo-principal">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                nomeSistema={nomeSistema}
                nomeAluno="Mikael Henrik Levi"
                totalPacotes={pacotes.length}
              />
            }
          />
          <Route
            path="/pacotes/novo"
            element={<Cadastro adicionarPacote={adicionarPacote} />}
          />
          <Route
            path="/pacotes"
            element={
              <Visualizacao
                title="Pacotes de Viagem Cadastrados"
                pacotes={pacotes}
                removerPacote={removerPacote}
              />
            }
          />
          {/* Rota de detalhes (Opcional 02) */}
          <Route
            path="/pacotes/:id"
            element={<Detalhes pacotes={pacotes} />}
          />
          {/* Rota coringa para caminhos inexistentes */}
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>

      <Rodape />
    </div>
  );
}