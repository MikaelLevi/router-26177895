import { NavLink } from 'react-router-dom';

// Recebe o nome do sistema e a quantidade total de pacotes via props vindas do App.jsx
export default function Navbar({ nomeSistema, totalPacotes }) {
  return (
    <header className="navbar">
      <div className="navbar-titulo">{nomeSistema}</div>

      <nav className="navbar-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? 'nav-link ativo' : 'nav-link')}
        >
          Home
        </NavLink>

        <NavLink
          to="/pacotes"
          end
          className={({ isActive }) => (isActive ? 'nav-link ativo' : 'nav-link')}
        >
          Pacotes <span className="badge-contador">{totalPacotes}</span>
        </NavLink>

        <NavLink
          to="/pacotes/novo"
          className={({ isActive }) => (isActive ? 'nav-link ativo' : 'nav-link')}
        >
          Novo Pacote
        </NavLink>
      </nav>
    </header>
  );
}