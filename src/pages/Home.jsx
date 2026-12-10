import { Link } from 'react-router-dom';

// As props nomeSistema, nomeAluno e totalPacotes vêm do App.jsx
export default function Home({ nomeSistema, nomeAluno, totalPacotes }) {
  return (
    <section className="card">
      <h1>{nomeSistema}</h1>
      <p style={{ marginTop: '0.75rem' }}>
        Desenvolvido por: <strong>{nomeAluno}</strong>
      </p>
      <p style={{ marginTop: '0.5rem', marginBottom: '1.25rem' }}>
        Total de pacotes cadastrados no momento: <strong>{totalPacotes}</strong>
      </p>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <Link to="/pacotes" className="btn">
          Ver Pacotes
        </Link>
        <Link to="/pacotes/novo" className="btn">
          Cadastrar Novo Pacote
        </Link>
      </div>
    </section>
  );
}