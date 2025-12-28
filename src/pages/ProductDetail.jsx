import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { productAPI } from '../services/api';
import '../styles/ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, addToWishlist, isInWishlist } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showNotification, setShowNotification] = useState(false);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productAPI.getProductById(parseInt(id));
        setProduct(data);
        setError(null);
      } catch (err) {
        console.error('Ошибка при загрузке товара:', err);
        setError('Не удалось загрузить информацию о товаре');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="product-detail-page">
        <div className="error-container">
          <h1>⏳ Загрузка товара...</h1>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-page">
        <div className="error-container">
          <h1>{error || 'Товар не найден'}</h1>
          <button onClick={() => navigate('/catalog')}>Вернуться в каталог</button>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  const handleBuyClick = () => {
    alert(`Для заказа позвоните: ${'+992 700 800 900'}`);
  };

  return (
    <div className="product-detail-page">
      {showNotification && (
        <div className="notification-large">✓ Добавлено в корзину!</div>
      )}

      <div className="product-detail-container">
        <div className="product-images">
          <div className="main-image">
            <img
              src={product.images && product.images[selectedImage] ? product.images[selectedImage] : product.image}
              alt={product.name}
            />
            {product.stock === 0 && <div className="out-of-stock-overlay">Нет в наличии</div>}
          </div>
          {product.images && product.images.length > 1 && (
            <div className="image-thumbnails">
              {product.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${product.name} ${idx + 1}`}
                  className={`thumbnail ${selectedImage === idx ? 'active' : ''}`}
                  onClick={() => setSelectedImage(idx)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="product-details">
          <h1>{product.name}</h1>

          <div className="rating-section">
            <span className="rating">⭐ {product.rating}</span>
            <span className="reviews-count">({product.reviews} отзывов)</span>
          </div>

          <div className="price-section">
            <span className="price">{product.price.toLocaleString()} сомони</span>
            {product.stock > 0 ? (
              <span className="stock stock-available">✓ В наличии ({product.stock})</span>
            ) : (
              <span className="stock stock-unavailable">✗ Нет в наличии</span>
            )}
          </div>

          <p className="description">{product.description}</p>

          <div className="quantity-section">
            <label htmlFor="quantity">Количество:</label>
            <div className="quantity-input">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={product.stock === 0}
              >
                −
              </button>
              <input
                type="number"
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                min="1"
                max={product.stock}
                disabled={product.stock === 0}
              />
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                disabled={product.stock === 0}
              >
                +
              </button>
            </div>
          </div>

          <div className="action-buttons">
            <button
              className="btn btn-add-to-cart"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              🛒 Добавить в корзину
            </button>
            <button className="btn btn-buy" onClick={handleBuyClick}>
              💳 Заказать (+992 700 800 900)
            </button>
            <button
              className={`btn btn-wishlist ${inWishlist ? 'active' : ''}`}
              onClick={() => addToWishlist(product)}
            >
              {inWishlist ? '❤️ В избранном' : '🤍 В избранное'}
            </button>
          </div>

          <div className="shipping-info">
            <p>✓ Доставка по всему Таджикистану</p>
            <p>✓ Гарантия качества на все товары</p>
            <p>✓ Профессиональная техническая поддержка</p>
          </div>
        </div>
      </div>

      <div className="specs-section">
        <h2>Технические характеристики</h2>
        <div className="specs-grid">
          <div className="spec-item">
            <strong>Процессор (CPU):</strong>
            <p>{product.specs.cpu}</p>
          </div>
          <div className="spec-item">
            <strong>Видеокарта (GPU):</strong>
            <p>{product.specs.gpu}</p>
          </div>
          <div className="spec-item">
            <strong>Оперативная память (RAM):</strong>
            <p>{product.specs.ram}</p>
          </div>
          <div className="spec-item">
            <strong>Накопитель (SSD):</strong>
            <p>{product.specs.ssd}</p>
          </div>
          <div className="spec-item">
            <strong>Материнская плата:</strong>
            <p>{product.specs.motherboard}</p>
          </div>
          <div className="spec-item">
            <strong>Охлаждение процессора:</strong>
            <p>{product.specs.cooling}</p>
          </div>
          <div className="spec-item">
            <strong>Блок питания:</strong>
            <p>{product.specs.psu}</p>
          </div>
          <div className="spec-item">
            <strong>Корпус:</strong>
            <p>{product.specs.case}</p>
          </div>
          <div className="spec-item">
            <strong>Монитор:</strong>
            <p>{product.specs.monitor}</p>
          </div>
          <div className="spec-item">
            <strong>Операционная система:</strong>
            <p>{product.specs.os}</p>
          </div>
        </div>
        {product.specsText && (
          <div className="specs-text-block">
            <h3>Полные характеристики</h3>
            <pre className="specs-text">{product.specsText}</pre>
          </div>
        )}
      </div>

      <div className="similar-products">
        <h2>Похожие товары</h2>
        <button onClick={() => navigate('/catalog')} className="btn btn-secondary">
          Смотреть все товары →
        </button>
      </div>
    </div>
  );
}
