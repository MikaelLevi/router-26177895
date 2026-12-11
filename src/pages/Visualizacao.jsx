import { useState } from 'react';
import { Link } from 'react-router-dom';

const OPCOES_TRANSPORTE = ['Aéreo', 'Rodoviário', 'Marítimo'];

// Recebe a constante title, o estado pacotes e a função removerPacote via props do App.jsx
export default function Visualizacao({ title, pacotes, removerPacote }) {
  // Estado local para o campo de busca (Opcional 05)
  const [busca, setBusca] = useState('');

  console.log('3. [Visualizacao] Recebeu os pacotes via props. Total:', pacotes.length);

  // Filtra os pacotes pelo destino enquanto o usuário digita
  const pacotesFiltrados = pacotes.filter((pacote) =>
    pacote.destino.toLowerCase().includes(busca.toLowerCase())
  );

  if (pacotes.length === 0) {
    return (
      <section className="card">
        <h2>{title}</h2>
        <p style={{ margin: '1rem 0' }}>Nenhum pacote cadastrado ainda.</p>
        <Link to="/pacotes/novo" className="btn">
          Cadastrar primeiro pacote
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className="card">
        <h2 style={{ marginBottom: '1rem' }}>{title}</h2>

        <div className="grupo-campo" style={{ marginBottom: 0 }}>
          <label htmlFor="busca">Buscar por destino:</label>
          <input
            id="busca"
            type="text"
            placeholder="Digite o nome do destino..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
      </div>

      {/* Formato C=3: Agrupado pelo campo de seleção (Transporte) */}
      {OPCOES_TRANSPORTE.map((tipo) => {
        const itensDoGrupo = pacotesFiltrados.filter(
          (pacote) => pacote.transporte === tipo
        );

        return (
          <div key={tipo} className="grupo-transporte">
            <h3>{tipo} ({itensDoGrupo.length})</h3>

            {itensDoGrupo.length === 0 ? (
              <p style={{ color: '#666', fontSize: '0.95rem' }}>
                Nenhum pacote nesta categoria.
              </p>
            ) : (
              <ul className="lista-grupo">
                {itensDoGrupo.map((pacote) => (
                  <li key={pacote.id} className="item-pacote">
                    <div>
                      <Link to={`/pacotes/${pacote.id}`} className="link-detalhe">
                        {pacote.destino}
                      </Link>
                      <p style={{ fontSize: '0.9rem', color: '#555' }}>
                        Valor: R$ {Number(pacote.valor).toFixed(2)} | Saída:{' '}
                        {pacote.dataSaida}
                      </p>
                    </div>

                    <button
                      type="button"
                      className="btn btn-perigo"
                      onClick={() => removerPacote(pacote.id)}
                    >
                      Remover
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </section>
  );
}