import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { FavoritosContext } from '../context/FavoritosContext';
import './Navbar.css';

export function Navbar() {
  const { totalFavoritos } = useContext(FavoritosContext);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🍝 Cantina Bella Massa
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              Início
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/cardapio" className="nav-link">
              Cardápio
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/contato" className="nav-link">
              Contato
            </Link>
          </li>
          <li className="nav-item favoritos">
            <Link to="/cardapio" className="nav-link">
              ❤️ Favoritos ({totalFavoritos})
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
