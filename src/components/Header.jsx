import { Link, NavLink } from "react-router-dom";

function Header({ shelfCount }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <span className="logo-icon">📚</span>
          <span>Моя Бібліотека</span>
        </Link>

        <nav className="nav">
          <NavLink to="/" end className="nav-link">
            Пошук
          </NavLink>
          <NavLink to="/shelf" className="nav-link">
            Моя полиця
            <span className="badge">{shelfCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
