import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';

export default function Cart() {
  const { cart, removeFromCart, updateCartQuantity, getTotalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Ваша корзина пуста</h2>
          <p>Добавьте компьютеры в корзину для оформления заказа</p>
          <Link to="/catalog" className="btn btn-primary">
            Перейти в каталог
          </Link>
        </div>
      </div>
    );
  }

  const handleBuyClick = () => {
    alert(`Для оформления заказа позвоните: +992 700 800 900`);
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Корзина покупок</h1>

        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="item-image" />

                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-price">{item.price.toLocaleString()} сомони за шт.</p>
                </div>

                <div className="item-quantity">
                  <button
                    onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                    className="qty-btn"
                  >
                    −
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                    className="qty-btn"
                  >
                    +
                  </button>
                </div>

                <div className="item-total">
                  <span className="total-price">
                    {(item.price * item.quantity).toLocaleString()} сомони
                  </span>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                  title="Удалить из корзины"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Итого</h2>

            <div className="summary-row">
              <span>Товары ({cart.length}):</span>
              <span>{getTotalPrice().toLocaleString()} сомони</span>
            </div>

            <div className="summary-row">
              <span>Доставка:</span>
              <span>Рассчитается при заказе</span>
            </div>

            <div className="summary-total">
              <span>Сумма:</span>
              <span className="total-amount">{getTotalPrice().toLocaleString()} сомони</span>
            </div>

            <div className="promo-code">
              <input type="text" placeholder="Введите промокод" className="promo-input" />
              <button className="promo-btn">Применить</button>
            </div>

            <button className="btn btn-checkout" onClick={handleBuyClick}>
              💳 Оформить заказ
            </button>

            <button className="btn btn-continue-shopping">
              <Link to="/catalog">Продолжить покупки</Link>
            </button>

            <button className="btn btn-clear-cart" onClick={clearCart}>
              🗑️ Очистить корзину
            </button>

            <div className="payment-methods">
              <h4>Способы оплаты:</h4>
              <p>💳 Карты банков Таджикистана</p>
              <p>📱 Мобильные платежи (Кабул, Фаворит)</p>
              <p>💰 Наличный расчет при доставке</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
