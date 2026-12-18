import { useState, useEffect, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById, formatPrice } from '../services/productService';
import { useCart } from '../context/CartContext';
import ErrorMessage from '../components/ErrorMessage';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProduct = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getProductById(id);
      setProduct(data);
    } catch (err) {
      setError(err.message || 'Could not load this product.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    setQuantity(1);
    loadProduct();
  }, [loadProduct]);

  if (loading) {
    return (
      <div className="container product-details-page">
        <div className="product-details-grid">
          <div className="skeleton" style={{ height: '380px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="skeleton skeleton-line short" />
            <div className="skeleton skeleton-line" style={{ height: '32px' }} />
            <div className="skeleton skeleton-line price" />
            <div className="skeleton skeleton-line" style={{ height: '100px' }} />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container product-details-page">
        <Link to="/" className="breadcrumb-link">
          &larr; Continue Shopping
        </Link>
        <ErrorMessage
          title="Product Unavailable"
          message={error || 'The requested product could not be found.'}
          onRetry={loadProduct}
        />
      </div>
    );
  }

  return (
    <div className="container product-details-page">
      <Link to="/" className="breadcrumb-link">
        &larr; Continue Shopping
      </Link>

      <div className="product-details-grid">
        <div className="product-details-media">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-details-info">
          <span className="product-details-category">{product.category}</span>
          <h1 className="product-details-title">{product.title}</h1>

          <div className="product-details-rating">
            <span className="rating-star" aria-hidden="true">★</span>
            <span>{product.rating?.rate?.toFixed(1) ?? '0.0'}</span>
            <span className="rating-count">
              ({product.rating?.count ?? 0} reviews)
            </span>
          </div>

          <div className="product-details-price">
            {formatPrice(product.price)}
          </div>

          <p className="product-details-description">{product.description}</p>

          <div className="product-details-controls">
            <div className="quantity-selector" aria-label="Select quantity">
              <button
                type="button"
                className="quantity-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="quantity-value">{quantity}</span>
              <button
                type="button"
                className="quantity-btn"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => addToCart(product, quantity)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
