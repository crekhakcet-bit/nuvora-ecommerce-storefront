import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../services/productService';

export default function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const itemTotal = item.price * item.quantity;

  return (
    <article className="cart-item">
      <Link to={`/product/${item.id}`} className="cart-item-img-wrap">
        <img src={item.image} alt={item.title} className="cart-item-img" />
      </Link>

      <div className="cart-item-info">
        <Link to={`/product/${item.id}`} className="cart-item-title">
          {item.title}
        </Link>
        <div className="cart-item-price">{formatPrice(item.price)} each</div>

        <div className="cart-item-controls">
          <div className="quantity-selector" aria-label={`Quantity for ${item.title}`}>
            <button
              type="button"
              className="quantity-btn"
              onClick={() => decreaseQuantity(item.id)}
              aria-label={`Decrease quantity of ${item.title}`}
            >
              −
            </button>
            <span className="quantity-value">{item.quantity}</span>
            <button
              type="button"
              className="quantity-btn"
              onClick={() => increaseQuantity(item.id)}
              aria-label={`Increase quantity of ${item.title}`}
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="cart-remove-btn"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      </div>

      <div className="cart-item-total">{formatPrice(itemTotal)}</div>
    </article>
  );
}
