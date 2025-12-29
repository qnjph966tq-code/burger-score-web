import { Link, useLocation } from 'react-router-dom';
import './Header.css';

export function Header() {
  const location = useLocation();

  return (
    <header className="header" role="banner">
      <nav className="header__nav" aria-label="Main navigation">
        <Link to="/" className="header__logo" aria-label="Burger Score Home">
          <h1>🍔 Burger Score</h1>
        </Link>
        <ul className="header__nav-list">
          <li>
            <Link
              to="/"
              className={`header__nav-link ${
                location.pathname === '/' ? 'header__nav-link--active' : ''
              }`}
              aria-current={location.pathname === '/' ? 'page' : undefined}
            >
              Restaurants
            </Link>
          </li>
          <li>
            <Link
              to="/reviews"
              className={`header__nav-link ${
                location.pathname === '/reviews' ? 'header__nav-link--active' : ''
              }`}
              aria-current={location.pathname === '/reviews' ? 'page' : undefined}
            >
              Reviews
            </Link>
          </li>
          <li>
            <Link
              to="/submit-review"
              className={`header__nav-link ${
                location.pathname === '/submit-review'
                  ? 'header__nav-link--active'
                  : ''
              }`}
              aria-current={
                location.pathname === '/submit-review' ? 'page' : undefined
              }
            >
              Submit Review
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

