import React from 'react';
import { SHOP_INFO } from '../data/products';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>📍 {SHOP_INFO.name}</h3>
          <p>Адрес: {SHOP_INFO.address}</p>
          <p>Email: {SHOP_INFO.email}</p>
          <p>Телефон: {SHOP_INFO.phone}</p>
          <p>Время работы: {SHOP_INFO.workingHours}</p>
        </div>

        <div className="footer-section">
          <h3>О нас</h3>
          <p>{SHOP_INFO.description}</p>
          <p>Мы предлагаем лучшие компьютеры и комплектующие с гарантией качества.</p>
        </div>

        <div className="footer-section">
          <h3>Быстрые ссылки</h3>
          <ul>
            <li><a href="/">Главная</a></li>
            <li><a href="/catalog">Каталог</a></li>
            <li><a href="/about">О магазине</a></li>
            <li><a href="/contacts">Контакты</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Свяжитесь с нами</h3>
          <p>
            <strong>Телефон:</strong><br />
            {SHOP_INFO.phone}
          </p>
          <p>
            <strong>Email:</strong><br />
            {SHOP_INFO.email}
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 {SHOP_INFO.name}. Все права защищены.</p>
      </div>
    </footer>
  );
}
