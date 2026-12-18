import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../services/productService';
import CartItem from '../components/CartItem';

export default function Cart() {
  const { cartItems, cartCount, cartSubtotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container cart-page">
        <div className="state-box">
          <h1 className="state-box-title">
            Your cart is waiting for something special.
          </h1>
          <p className="state-box-text">
            Explore our curated catalog and add items to your bag.
          </p>
          <Link to="/" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <div className="page-header">
        <h1 className="page-title">Shopping Cart</h1>
        <p className="page-subtitle">
          {cartCount} {cartCount === 1 ? 'item' : 'items'} in your bag
        </p>
      </div>

      <div className="cart-layout">
        <div className="cart-items-list">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <aside className="order-summary" aria-label="Order summary">
          <h2 className="summary-title">Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(cartSubtotal)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span className="summary-free">Free</span>
          </div>

          <div className="summary-row total">
            <span>Grand Total</span>
            <span>{formatPrice(cartSubtotal)}</span>
          </div>

          <div className="summary-actions">
            <Link to="/checkout" className="btn btn-primary">
              Proceed to Checkout
            </Link>
            <Link to="/" className="btn btn-secondary">
              Continue Shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
