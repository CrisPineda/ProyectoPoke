import { Link } from 'react-router-dom';

export function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="pokeball-icon" aria-hidden="true" />
          <span>Pokédex TS</span>
        </Link>
      </div>
    </header>
  );
}