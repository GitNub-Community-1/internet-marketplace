import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { productAPI } from '../services/api';
import '../styles/Home.css';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [topRatedProducts, setTopRatedProducts] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [loadingTopRated, setLoadingTopRated] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const data = await productAPI.getFeaturedProducts();
        setFeaturedProducts(data.slice(0, 6));
      } catch (err) {
        console.error('Ошибка при загрузке рекомендуемых товаров:', err);
      } finally {
        setLoadingFeatured(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  useEffect(() => {
    const fetchTopRatedProducts = async () => {
      try {
        const data = await productAPI.getTopProducts();
        setTopRatedProducts(data.slice(0, 4));
      } catch (err) {
        console.error('Ошибка при загрузке топ товаров:', err);
      } finally {
        setLoadingTopRated(false);
      }
    };

    fetchTopRatedProducts();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Добро пожаловать в Blazer</h1>
          <p>Лучшие компьютеры и комплектующие по конкурентным ценам</p>
          <div className="hero-buttons">
            <Link to="/catalog" className="btn btn-hero-primary">
              Смотреть каталог →
            </Link>
            <a href="#featured" className="btn btn-hero-secondary">
              Узнать больше ↓
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="features-container">
          <div className="feature-card">
            <span className="feature-icon">🚚</span>
            <h3>Быстрая доставка</h3>
            <p>Доставка по всему Таджикистану за 1-3 дня</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">✅</span>
            <h3>Гарантия качества</h3>
            <p>Все товары имеют официальную гарантию производителя</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">👨‍💻</span>
            <h3>Техподдержка</h3>
            <p>Профессиональная консультация и техническая поддержка</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">💰</span>
            <h3>Низкие цены</h3>
            <p>Конкурентные цены на все товары в ассортименте</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section" id="featured">
        <div className="section-header">
          <h2>Рекомендуемые товары</h2>
          <p>Популярные компьютеры, которые выбирают наши покупатели</p>
        </div>
        {loadingFeatured ? (
          <p style={{ textAlign: 'center', padding: '20px' }}>⏳ Загрузка товаров...</p>
        ) : (
          <>
            <div className="products-grid">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="section-footer">
              <Link to="/catalog" className="btn btn-view-all">
                Смотреть все товары →
              </Link>
            </div>
          </>
        )}
      </section>

      {/* Top Rated Section */}
      <section className="top-rated-section">
        <div className="section-header">
          <h2>⭐ Топ по рейтингу</h2>
          <p>Самые высокооцененные компьютеры наших клиентов</p>
        </div>
        {loadingTopRated ? (
          <p style={{ textAlign: 'center', padding: '20px' }}>⏳ Загрузка товаров...</p>
        ) : (
          <div className="products-grid">
            {topRatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="section-header">
          <h2>Выбирайте по категориям</h2>
          <p>Найдите подходящий компьютер для ваших задач</p>
        </div>
        <div className="categories-grid">
          <Link to="/catalog" className="category-card gaming">
            <span className="category-icon">🎮</span>
            <h3>Для игр</h3>
            <p>Мощные ПК для современных игр</p>
          </Link>
          <Link to="/catalog" className="category-card office">
            <span className="category-icon">💼</span>
            <h3>Для офиса</h3>
            <p>Надежные системы для работы</p>
          </Link>
          <Link to="/catalog" className="category-card creative">
            <span className="category-icon">🎨</span>
            <h3>Для творчества</h3>
            <p>Рабочие станции для дизайна и видео</p>
          </Link>
          <Link to="/catalog" className="category-card server">
            <span className="category-icon">🖥️</span>
            <h3>Серверы</h3>
            <p>Серверные решения для бизнеса</p>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Остались вопросы?</h2>
          <p>Свяжитесь с нашей командой для консультации</p>
          <div className="cta-buttons">
            <button className="btn btn-cta-primary" onClick={() => alert('Позвоните: +992 700 800 900')}>
              📞 Позвонить
            </button>
            <a href="mailto:blazer@gmail.com" className="btn btn-cta-secondary">
              ✉️ Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
