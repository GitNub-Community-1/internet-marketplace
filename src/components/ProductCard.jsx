import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart, addToWishlist, isInWishlist } = useCart();
  const [showNotification, setShowNotification] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, 1);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  const handleAddToWishlist = () => {
    addToWishlist(product);
  };

  const handleBuyClick = () => {
    alert(`Для заказа позвоните: ${'+992 700 800 900'}`);
  };

  return (
    <div className="product-card">
      {showNotification && (
        <div className="notification">✓ Добавлено в корзину</div>
      )}

      <div className="product-image-container">
        <img
          src={product.image || '/images/placeholder.jpg'}
          alt={product.name}
          className="product-image"
        />
        <button
          className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
          onClick={handleAddToWishlist}
          title={inWishlist ? 'Удалить из избранного' : 'Добавить в избранное'}
        >
          ❤️
        </button>
        {product.stock < 5 && product.stock > 0 && (
          <span className="stock-badge">Осталось: {product.stock}</span>
        )}
        {product.stock === 0 && <span className="out-of-stock">Нет в наличии</span>}
      </div>

      <div className="product-info">
        <h3 className="product-name">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>

        <div className="product-rating">
          <span className="stars">⭐ {product.rating}</span>
          <span className="reviews">({product.reviews} отзывов)</span>
        </div>

        <p className="product-description">{product.description}</p>

        <div className="product-price">
          <span className="price">{product.price.toLocaleString()} сомони</span>
        </div>

        <div className="product-actions">
          <button
            className="btn btn-primary"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            🛒 В корзину
          </button>
          <Link to={`/product/${product.id}`} className="btn btn-secondary">
            Подробнее
          </Link>
          <button className="btn btn-outline" onClick={handleBuyClick}>
            Позвонить
          </button>
        </div>
      </div>
    </div>
  );
}
