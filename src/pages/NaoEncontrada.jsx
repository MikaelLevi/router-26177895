import { useLocation, Link } from 'react-router-dom';

// Não recebe props; usa useLocation para exibir o caminho inválido digitado pelo usuário
export default function NaoEncontrada() {
  const location = useLocation();

  return (
    <section className="card">
      <h2>404 — Página não encontrada</h2>
      <p style={{ margin: '1rem 0' }}>
        O caminho <code>{location.pathname}</code> não existe neste sistema.
      </p>
      <Link to="/" className="btn">
        Voltar para a Home
      </Link>
    </section>
  );
}