import React from 'react';
import { SHOP_INFO } from '../data/products';
import '../styles/About.css';

export default function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>О магазине {SHOP_INFO.name}</h1>
        <p>Ваш надежный партнер в мире компьютерных технологий</p>
      </div>

      <div className="about-container">
        <section className="about-section">
          <h2>Кто мы?</h2>
          <p>
            {SHOP_INFO.name} - это ведущий маркетплейс компьютеров и комплектующих в Таджикистане.
            Мы специализируемся на продаже высокопроизводительных систем для всех категорий пользователей:
            от геймеров и стримеров до профессионалов в области дизайна и научных вычислений.
          </p>
        </section>

        <section className="about-section">
          <h2>Наша миссия</h2>
          <p>
            Предоставить каждому клиенту доступ к лучшим компьютерным системам по честным ценам,
            с полной гарантией качества и профессиональной поддержкой.
          </p>
        </section>

        <section className="about-section">
          <h2>Почему выбирают нас?</h2>
          <div className="reasons">
            <div className="reason">
              <span className="reason-icon">✓</span>
              <div>
                <h3>Качество</h3>
                <p>Все товары от официальных дилеров с гарантией производителя</p>
              </div>
            </div>
            <div className="reason">
              <span className="reason-icon">✓</span>
              <div>
                <h3>Цены</h3>
                <p>Конкурентные цены без посредников - выгода для вас</p>
              </div>
            </div>
            <div className="reason">
              <span className="reason-icon">✓</span>
              <div>
                <h3>Опыт</h3>
                <p>Более 10 лет опыта продажи компьютерной техники</p>
              </div>
            </div>
            <div className="reason">
              <span className="reason-icon">✓</span>
              <div>
                <h3>Сервис</h3>
                <p>Быстрая доставка, простой возврат и техническая поддержка</p>
              </div>
            </div>
            <div className="reason">
              <span className="reason-icon">✓</span>
              <div>
                <h3>Ассортимент</h3>
                <p>Более 100+ моделей компьютеров на любой вкус и бюджет</p>
              </div>
            </div>
            <div className="reason">
              <span className="reason-icon">✓</span>
              <div>
                <h3>Помощь</h3>
                <p>Бесплатная консультация при выборе нужной конфигурации</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Наши товары</h2>
          <p>
            Мы предлагаем полный спектр компьютерных систем:
          </p>
          <ul className="product-categories">
            <li>🎮 Игровые компьютеры высокого класса</li>
            <li>💼 Офисные системы для работы</li>
            <li>🎨 Рабочие станции для творчества и дизайна</li>
            <li>🔬 Системы для научных вычислений</li>
            <li>🖥️ Серверные решения для бизнеса</li>
            <li>💻 Компактные системы для путешествий</li>
          </ul>
        </section>

        <section className="about-section contact-info">
          <h2>Контактная информация</h2>
          <div className="contact-details">
            <p>
              <strong>📍 Адрес:</strong><br />
              {SHOP_INFO.address}
            </p>
            <p>
              <strong>📞 Телефон:</strong><br />
              <a href={`tel:${SHOP_INFO.phone}`}>{SHOP_INFO.phone}</a>
            </p>
            <p>
              <strong>✉️ Email:</strong><br />
              <a href={`mailto:${SHOP_INFO.email}`}>{SHOP_INFO.email}</a>
            </p>
            <p>
              <strong>🕐 Время работы:</strong><br />
              {SHOP_INFO.workingHours}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
