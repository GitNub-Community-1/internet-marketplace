import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { productAPI } from '../services/api';
import '../styles/Catalog.css';

export default function Catalog() {
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [priceRange, setPriceRange] = useState([0, 180000]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  // Получить категории
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const result = await productAPI.getCategories();
        if (result.success) {
          setCategories([
            { value: 'all', label: 'Все товары' },
            ...result.data.map(cat => ({
              value: cat,
              label: cat.charAt(0).toUpperCase() + cat.slice(1)
            }))
          ]);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  // Загрузить товары
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {
          sort: sortBy,
          minPrice: priceRange[0],
          maxPrice: priceRange[1],
          limit: 100
        };

        if (selectedCategory !== 'all') {
          params.category = selectedCategory;
        }

        const result = await productAPI.getAllProducts(params);
        if (result.success) {
          setFilteredProducts(result.data);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [selectedCategory, sortBy, priceRange]);

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <h1>Каталог компьютеров</h1>
        <p>Выберите идеальный компьютер для ваших нужд</p>
      </div>

      <div className="catalog-container">
        <aside className="filters-sidebar">
          <h2>Фильтры</h2>

          <div className="filter-group">
            <h3>Категория</h3>
            <div className="category-buttons">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  className={`category-btn ${selectedCategory === cat.value ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.value)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h3>Цена</h3>
            <div className="price-inputs">
              <input
                type="number"
                placeholder="От"
                value={priceRange[0]}
                onChange={(e) => {
                  const raw = parseInt(e.target.value);
                  const from = isNaN(raw) ? 0 : Math.max(0, raw);
                  const to = Math.max(from, priceRange[1]);
                  setPriceRange([from, to]);
                }}
                className="price-input"
              />
              <span>-</span>
              <input
                type="number"
                placeholder="До"
                value={priceRange[1]}
                onChange={(e) => {
                  const raw = parseInt(e.target.value);
                  const to = isNaN(raw) ? priceRange[1] : Math.max(0, raw);
                  const from = Math.min(priceRange[0], to);
                  setPriceRange([from, to]);
                }}
                className="price-input"
              />
            </div>
            <p className="price-range-display">
              {priceRange[0].toLocaleString()} - {priceRange[1].toLocaleString()} сомони
            </p>
          </div>

          <div className="filter-group">
            <h3>Сортировка</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="name">По названию</option>
              <option value="price-asc">Цена: от низких</option>
              <option value="price-desc">Цена: от высоких</option>
              <option value="rating">По рейтингу</option>
            </select>
          </div>
        </aside>

        <div className="products-section">
          <div className="results-info">
            <p>Найдено товаров: <strong>{filteredProducts.length}</strong></p>
          </div>

          {loading ? (
            <div className="loading">
              <p>⏳ Загрузка товаров...</p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="no-products">
              <p>🔍 К сожалению, товары не найдены.</p>
              <p>Измените фильтры и попробуйте снова.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
