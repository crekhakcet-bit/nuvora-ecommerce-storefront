import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../services/productService';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  postalCode: '',
};

export default function Checkout() {
  const { cartItems, cartSubtotal, clearCart } = useCart();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validateForm() {
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[0-9+\-\s()]{7,15}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.address.trim()) nextErrors.address = 'Street address is required.';
    if (!formData.city.trim()) nextErrors.city = 'City is required.';
    if (!formData.state.trim()) nextErrors.state = 'State is required.';
    if (!formData.postalCode.trim()) {
      nextErrors.postalCode = 'Postal code is required.';
    }
    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const orderSummary = {
      orderId: `NUV-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: formData.fullName,
      email: formData.email,
      total: cartSubtotal,
    };

    clearCart();
    setOrderPlaced(orderSummary);
  }

  if (orderPlaced) {
    return (
      <div className="container checkout-page">
        <div className="confirmation-card">
          <div className="confirmation-badge" aria-hidden="true">
            ✓
          </div>
          <h1 className="confirmation-title">Order Confirmed</h1>
          <p className="confirmation-text">
            Thank you, {orderPlaced.customerName}. Your simulated order has been
            received and a confirmation has been prepared for{' '}
            <strong>{orderPlaced.email}</strong>.
          </p>
          <div className="confirmation-meta">
            <div>
              <strong>Order Reference:</strong> {orderPlaced.orderId}
            </div>
            <div>
              <strong>Total Paid:</strong> {formatPrice(orderPlaced.total)}
            </div>
          </div>
          <Link to="/" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container checkout-page">
        <div className="state-box">
          <h1 className="state-box-title">Your cart is empty</h1>
          <p className="state-box-text">
            Add items to your cart before proceeding to checkout.
          </p>
          <Link to="/" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container checkout-page">
      <div className="page-header">
        <h1 className="page-title">Checkout</h1>
        <p className="page-subtitle">
          Complete your shipping details to place your order.
        </p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form-card" onSubmit={handleSubmit} noValidate>
          <h2 className="checkout-section-title">Shipping Information</h2>

          <div className="form-grid">
            <div className="form-group full">
              <label htmlFor="fullName" className="form-label">
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                className={`form-input ${errors.fullName ? 'error' : ''}`}
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Jane Doe"
              />
              {errors.fullName && (
                <span className="form-error">{errors.fullName}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@example.com"
              />
              {errors.email && (
                <span className="form-error">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className={`form-input ${errors.phone ? 'error' : ''}`}
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 555 234 5678"
              />
              {errors.phone && (
                <span className="form-error">{errors.phone}</span>
              )}
            </div>

            <div className="form-group full">
              <label htmlFor="address" className="form-label">
                Address
              </label>
              <input
                id="address"
                name="address"
                type="text"
                className={`form-input ${errors.address ? 'error' : ''}`}
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Market Street, Apt 4B"
              />
              {errors.address && (
                <span className="form-error">{errors.address}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="city" className="form-label">
                City
              </label>
              <input
                id="city"
                name="city"
                type="text"
                className={`form-input ${errors.city ? 'error' : ''}`}
                value={formData.city}
                onChange={handleChange}
                placeholder="San Francisco"
              />
              {errors.city && <span className="form-error">{errors.city}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="state" className="form-label">
                State
              </label>
              <input
                id="state"
                name="state"
                type="text"
                className={`form-input ${errors.state ? 'error' : ''}`}
                value={formData.state}
                onChange={handleChange}
                placeholder="CA"
              />
              {errors.state && (
                <span className="form-error">{errors.state}</span>
              )}
            </div>

            <div className="form-group full">
              <label htmlFor="postalCode" className="form-label">
                Postal Code
              </label>
              <input
                id="postalCode"
                name="postalCode"
                type="text"
                className={`form-input ${errors.postalCode ? 'error' : ''}`}
                value={formData.postalCode}
                onChange={handleChange}
                placeholder="94103"
              />
              {errors.postalCode && (
                <span className="form-error">{errors.postalCode}</span>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '24px' }}
          >
            Place Order
          </button>
        </form>

        <aside className="order-summary" aria-label="Checkout order summary">
          <h2 className="summary-title">Order Summary</h2>

          <div className="checkout-items-preview">
            {cartItems.map((item) => (
              <div key={item.id} className="checkout-preview-item">
                <span className="checkout-preview-name">
                  {item.quantity} &times; {item.title}
                </span>
                <span className="checkout-preview-price">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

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
        </aside>
      </div>
    </div>
  );
}
