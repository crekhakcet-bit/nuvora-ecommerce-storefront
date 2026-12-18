import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getCategories } from '../services/productService';

export default function Navbar() {
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    let active = true;
    getCategories()
      .then((list) => {
        if (active) setCategories(list);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function handleCategoryNavigate(category) {
    setDropdownOpen(false);
    setMobileOpen(false);
    const query = category === 'all' ? '' : `?category=${encodeURIComponent(category)}`;
    navigate(`/${query}#shop`);
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    setMobileOpen(false);
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/?search=${encodeURIComponent(trimmed)}#shop`);
    } else {
      navigate('/#shop');
    }
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" onClick={() => setMobileOpen(false)}>
          NUVORA
        </Link>

        <nav className="navbar-links" aria-label="Main navigation">
          <NavLink to="/" end className="navbar-link">
            Home
          </NavLink>
          <a href="/#shop" className="navbar-link">
            Shop
          </a>

          <div className="nav-dropdown" ref={dropdownRef}>
            <button
              type="button"
              className="nav-dropdown-trigger"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
            >
              Categories <span aria-hidden="true">▾</span>
            </button>

            {dropdownOpen && (
              <div className="nav-dropdown-menu" role="menu">
                <button
                  type="button"
                  className="nav-dropdown-item"
                  onClick={() => handleCategoryNavigate('all')}
                  role="menuitem"
                >
                  All Products
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className="nav-dropdown-item"
                    onClick={() => handleCategoryNavigate(cat)}
                    role="menuitem"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="navbar-actions">
          <form className="nav-search-form" onSubmit={handleSearchSubmit} role="search">
            <input
              type="search"
              className="nav-search-input"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search products"
            />
          </form>

          <Link
            to="/cart"
            className="nav-icon-btn"
            aria-label={`Shopping cart with ${cartCount} items`}
            onClick={() => setMobileOpen(false)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          <li>
            <Link
              to="/"
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <a
              href="/#shop"
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              Shop All
            </a>
          </li>
          {categories.map((cat) => (
            <li key={cat}>
              <button
                type="button"
                className="mobile-nav-link"
                onClick={() => handleCategoryNavigate(cat)}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>

        <form onSubmit={handleSearchSubmit} role="search">
          <input
            type="search"
            className="search-input"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Mobile search products"
          />
        </form>
      </div>
    </header>
  );
}
