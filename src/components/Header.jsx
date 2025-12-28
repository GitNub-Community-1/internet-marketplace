import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { SHOP_INFO } from '../data/products';
import '../styles/Header.css';

export default function Header({ darkMode, setDarkMode }) {
  const { getTotalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">💻</span>
          <span className="logo-text">{SHOP_INFO.name}</span>
        </Link>

        <nav className={`nav ${mobileMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link">
            Главная
          </Link>
          <Link to="/catalog" className="nav-link">
            Каталог
          </Link>
          <Link to="/about" className="nav-link">
            О магазине
          </Link>
          <Link to="/contacts" className="nav-link">
            Контакты
          </Link>
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title="Переключить тему"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          <Link to="/wishlist" className="action-button wishlist-button">
            <span className="icon">❤️</span>
          </Link>

          <Link to="/cart" className="action-button cart-button">
            <span className="icon">🛒</span>
            {getTotalItems() > 0 && (
              <span className="badge">{getTotalItems()}</span>
            )}
          </Link>
        </div>

        <button className="hamburger" onClick={toggleMobileMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
