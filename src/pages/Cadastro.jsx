import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LIMITE_DESTINO = 30;

// A prop adicionarPacote vem do App.jsx e permite atualizar o estado global sem passar setPacotes direto
export default function Cadastro({ adicionarPacote }) {
  const [destino, setDestino] = useState('');
  const [valor, setValor] = useState('');
  const [transporte, setTransporte] = useState('Aéreo');
  const [dataSaida, setDataSaida] = useState('');
  const [erro, setErro] = useState('');

  const navigate = useNavigate();

  // Valida os campos obrigatórios e a regra B=8 (máximo 30 caracteres no campo principal)
  function handleSubmit(e) {
    e.preventDefault();

    if (!destino.trim() || !valor || !transporte || !dataSaida.trim()) {
      setErro('Todos os campos são obrigatórios.');
      return;
    }

    if (destino.trim().length > LIMITE_DESTINO) {
      setErro(`O destino deve ter no máximo ${LIMITE_DESTINO} caracteres.`);
      return;
    }

    const novoPacote = {
      id: Date.now(),
      destino: destino.trim(),
      valor: Number(valor),
      transporte,
      dataSaida,
    };

    console.log('1. [Cadastro] Enviando novo pacote pela prop adicionarPacote:', novoPacote);
    adicionarPacote(novoPacote);
    navigate('/pacotes');
  }

  return (
    <section className="card">
      <h2 style={{ marginBottom: '1rem' }}>Cadastrar Novo Pacote</h2>

      {erro && <div className="erro-msg">{erro}</div>}

      <form onSubmit={handleSubmit}>
        <div className="grupo-campo">
          <div className="linha-label">
            <label htmlFor="destino">Destino</label>
            <span
              className={`contador-chars ${
                destino.length > LIMITE_DESTINO ? 'limite' : ''
              }`}
            >
              {destino.length}/{LIMITE_DESTINO}
            </span>
          </div>
          <input
            id="destino"
            type="text"
            placeholder="Ex.: Gramado - RS"
            value={destino}
            onChange={(e) => setDestino(e.target.value)}
          />
        </div>

        <div className="grupo-campo">
          <label htmlFor="valor">Valor (R$)</label>
          <input
            id="valor"
            type="number"
            step="0.01"
            placeholder="Ex.: 1500"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
          />
        </div>

        <div className="grupo-campo">
          <label htmlFor="transporte">Transporte</label>
          <select
            id="transporte"
            value={transporte}
            onChange={(e) => setTransporte(e.target.value)}
          >
            <option value="Aéreo">Aéreo</option>
            <option value="Rodoviário">Rodoviário</option>
            <option value="Marítimo">Marítimo</option>
          </select>
        </div>

        <div className="grupo-campo">
          <label htmlFor="dataSaida">Data de saída</label>
          <input
            id="dataSaida"
            type="date"
            value={dataSaida}
            onChange={(e) => setDataSaida(e.target.value)}
          />
        </div>

        <button type="submit" className="btn">
          Salvar Pacote
        </button>
      </form>
    </section>
  );
}