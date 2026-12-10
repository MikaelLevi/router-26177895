import { useParams, Link } from 'react-router-dom';

// Recebe o array pacotes via props do App.jsx e usa useParams para localizar o item pelo id
export default function Detalhes({ pacotes }) {
  const { id } = useParams();
  const pacote = pacotes.find((item) => String(item.id) === id);

  if (!pacote) {
    return (
      <section className="card">
        <h2>Pacote não encontrado</h2>
        <p style={{ margin: '1rem 0' }}>
          Não encontramos nenhum pacote com o identificador <strong>{id}</strong>.
        </p>
        <Link to="/pacotes" className="btn">
          Voltar para Pacotes
        </Link>
      </section>
    );
  }

  return (
    <section className="card">
      <h2 style={{ marginBottom: '1rem' }}>{pacote.destino}</h2>
      <p><strong>Valor:</strong> R$ {Number(pacote.valor).toFixed(2)}</p>
      <p><strong>Transporte:</strong> {pacote.transporte}</p>
      <p><strong>Data de saída:</strong> {pacote.dataSaida}</p>
      <p style={{ marginBottom: '1.25rem' }}><strong>ID do registro:</strong> {pacote.id}</p>

      <Link to="/pacotes" className="btn">
        Voltar para a lista
      </Link>
    </section>
  );
}