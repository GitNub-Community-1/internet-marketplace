import React from 'react';
import { SHOP_INFO } from '../data/products';
import '../styles/Contacts.css';

export default function Contacts() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Спасибо за сообщение, ${formData.name}! Мы свяжемся с вами в ближайшее время.`);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="contacts-page">
      <div className="contacts-header">
        <h1>Контакты</h1>
        <p>Свяжитесь с нами любым удобным способом</p>
      </div>

      <div className="contacts-container">
        <div className="contacts-info">
          <div className="info-section">
            <h2>Основная информация</h2>
            
            <div className="contact-item">
              <span className="icon">📍</span>
              <div>
                <h3>Адрес</h3>
                <p>{SHOP_INFO.address}</p>
              </div>
            </div>

            <div className="contact-item">
              <span className="icon">📞</span>
              <div>
                <h3>Телефон</h3>
                <p>
                  <a href={`tel:${SHOP_INFO.phone}`}>{SHOP_INFO.phone}</a>
                </p>
                <p>Звоните - все вопросы решаются через телефон!</p>
              </div>
            </div>

            <div className="contact-item">
              <span className="icon">✉️</span>
              <div>
                <h3>Email</h3>
                <p>
                  <a href={`mailto:${SHOP_INFO.email}`}>{SHOP_INFO.email}</a>
                </p>
              </div>
            </div>

            <div className="contact-item">
              <span className="icon">🕐</span>
              <div>
                <h3>Время работы</h3>
                <p>{SHOP_INFO.workingHours}</p>
              </div>
            </div>
          </div>

          <div className="services-section">
            <h2>Наши услуги</h2>
            <ul>
              <li>✓ Консультация по выбору компьютера</li>
              <li>✓ Доставка по Таджикистану</li>
              <li>✓ Установка и настройка</li>
              <li>✓ Техническая поддержка</li>
              <li>✓ Ремонт и обслуживание</li>
              <li>✓ Гарантийное обслуживание</li>
            </ul>
          </div>
        </div>

        <div className="contact-form">
          <h2>Отправить сообщение</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Имя *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Ваше имя"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Телефон *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+992 700 000 000"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Сообщение *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Ваше сообщение..."
                rows="6"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-submit">
              Отправить сообщение
            </button>
          </form>
        </div>
      </div>

      <div className="faq-section">
        <h2>Часто задаваемые вопросы</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h3>Как сделать заказ?</h3>
            <p>Позвоните нам по номеру {SHOP_INFO.phone} или оформите заказ через сайт, добавив товары в корзину.</p>
          </div>
          <div className="faq-item">
            <h3>Какие способы оплаты?</h3>
            <p>Мы принимаем карты банков, мобильные платежи (Кабул, Фаворит) и наличный расчет при доставке.</p>
          </div>
          <div className="faq-item">
            <h3>Как долго доставка?</h3>
            <p>Доставка по Душанбе осуществляется за 1-2 дня, в другие города - за 2-3 дня.</p>
          </div>
          <div className="faq-item">
            <h3>Есть ли гарантия?</h3>
            <p>Да, все товары имеют официальную гарантию производителя (1-2 года в зависимости от товара).</p>
          </div>
          <div className="faq-item">
            <h3>Можно ли вернуть товар?</h3>
            <p>Да, вы можете вернуть товар в течение 14 дней, если он не использовался и в оригинальной упаковке.</p>
          </div>
          <div className="faq-item">
            <h3>Есть ли скидки?</h3>
            <p>Мы часто проводим акции и скидки. Следите за обновлениями на нашем сайте!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
