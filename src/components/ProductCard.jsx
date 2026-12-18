import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../services/productService';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-image-wrap"
        aria-label={`View details for ${product.title}`}
      >
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
          loading="lazy"
        />
      </Link>

      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-title">
          {product.title}
        </Link>

        <div className="product-rating" aria-label={`Rated ${product.rating?.rate || 0} out of 5`}>
          <span className="rating-star" aria-hidden="true">★</span>
          <span>{product.rating?.rate?.toFixed(1) ?? '0.0'}</span>
          <span className="rating-count">({product.rating?.count ?? 0})</span>
        </div>

        <div className="product-footer">
          <div className="product-price">{formatPrice(product.price)}</div>
          <div className="product-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => addToCart(product, 1)}
            >
              Add to Cart
            </button>
            <Link
              to={`/product/${product.id}`}
              className="btn btn-secondary btn-sm"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
