import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import SortFilter from '../components/SortFilter';
import ProductGrid from '../components/ProductGrid';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortOrder, setSortOrder] = useState('default');

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

  const { products, categories, loading, error, retry } =
    useProducts(selectedCategory);

  function handleCategoryChange(category) {
    setSelectedCategory(category);
    const nextParams = new URLSearchParams(searchParams);
    if (category === 'all') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', category);
    }
    setSearchParams(nextParams, { replace: true });
  }

  function handleSearchChange(value) {
    setSearchQuery(value);
    const nextParams = new URLSearchParams(searchParams);
    if (value.trim()) {
      nextParams.set('search', value);
    } else {
      nextParams.delete('search');
    }
    setSearchParams(nextParams, { replace: true });
  }

  function handleClearFilters() {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortOrder('default');
    setSearchParams({}, { replace: true });
  }

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let list = products.filter((product) =>
      product.title.toLowerCase().includes(query)
    );

    if (sortOrder === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortOrder === 'rating-desc') {
      list = [...list].sort(
        (a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0)
      );
    }

    return list;
  }, [products, searchQuery, sortOrder]);

  const hasActiveFilters =
    selectedCategory !== 'all' || searchQuery.trim() !== '' || sortOrder !== 'default';

  return (
    <div>
      {/* Section A: Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-card">
            <div>
              <span className="hero-eyebrow">NUVORA — Curated Essentials</span>
              <h1 className="hero-title">Find Your Next Favourite.</h1>
              <p className="hero-subtitle">
                Explore thoughtfully selected products for everyday living.
                Minimalist design, dependable quality, and effortless shopping.
              </p>
              <div className="hero-actions">
                <a href="#shop" className="btn btn-primary">
                  Shop Now
                </a>
                <a href="#categories" className="btn btn-secondary">
                  Browse Categories
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="hero-visual-grid">
                <div className="hero-visual-tile">
                  <span className="hero-visual-label">Collection</span>
                  <span className="hero-visual-value">Everyday Objects</span>
                </div>
                <div className="hero-visual-tile">
                  <span className="hero-visual-label">Shipping</span>
                  <span className="hero-visual-value">Complimentary</span>
                </div>
                <div className="hero-visual-tile">
                  <span className="hero-visual-label">Selection</span>
                  <span className="hero-visual-value">Live Catalog</span>
                </div>
                <div className="hero-visual-tile">
                  <span className="hero-visual-label">Standard</span>
                  <span className="hero-visual-value">Choose Better.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section B: Categories */}
      <section id="categories" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Shop by Category</h2>
              <p className="section-subtitle">
                Select a category to narrow your view.
              </p>
            </div>
          </div>

          <div className="category-grid">
            <button
              type="button"
              className={`category-card ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('all')}
            >
              <span className="category-card-label">Collection</span>
              <span className="category-card-name">All Products</span>
            </button>

            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`category-card ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryChange(category)}
              >
                <span className="category-card-label">Category</span>
                <span className="category-card-name">{category}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section C–G: Product Listing, Search, Filters, Sorting */}
      <section id="shop" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                {selectedCategory === 'all'
                  ? 'All Products'
                  : selectedCategory}
              </h2>
              <p className="section-subtitle">
                Discover More. Choose Better.
              </p>
            </div>
          </div>

          <div className="toolbar">
            <div className="toolbar-controls">
              <SearchBar
                value={searchQuery}
                onChange={handleSearchChange}
                onClear={() => handleSearchChange('')}
              />
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategoryChange}
              />
              <SortFilter value={sortOrder} onChange={setSortOrder} />
            </div>

            <div className="toolbar-meta">
              <span className="product-count">
                {loading
                  ? 'Loading...'
                  : `${filteredProducts.length} ${
                      filteredProducts.length === 1 ? 'product' : 'products'
                    }`}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={handleClearFilters}
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <Loading count={8} />
          ) : error ? (
            <ErrorMessage
              title="Unable to load products"
              message={error}
              onRetry={retry}
            />
          ) : filteredProducts.length === 0 ? (
            <div className="state-box">
              <h3 className="state-box-title">No matching products found</h3>
              <p className="state-box-text">
                Try adjusting your search term or clearing your active filters.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleClearFilters}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <ProductGrid products={filteredProducts} />
          )}
        </div>
      </section>
    </div>
  );
}
