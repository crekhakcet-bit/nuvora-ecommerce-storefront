import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">NUVORA</div>
            <p className="footer-tagline">Discover More. Choose Better.</p>
            <p className="footer-about">
              NUVORA is a modern, minimalist online storefront curating everyday
              essentials across fashion, electronics, and lifestyle with clarity
              and care.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Shop</h4>
            <ul className="footer-links">
              <li>
                <a href="/#shop" className="footer-link">
                  All Products
                </a>
              </li>
              <li>
                <a href="/?category=electronics#shop" className="footer-link">
                  Electronics
                </a>
              </li>
              <li>
                <a href="/?category=jewelery#shop" className="footer-link">
                  Jewelery
                </a>
              </li>
              <li>
                <Link to="/cart" className="footer-link">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Support</h4>
            <ul className="footer-links">
              <li>
                <Link to="/checkout" className="footer-link">
                  Checkout
                </Link>
              </li>
              <li>
                <a href="/#categories" className="footer-link">
                  Browse Categories
                </a>
              </li>
              <li>
                <Link to="/" className="footer-link">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link to="/" className="footer-link">
                  Returns &amp; Care
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Connect</h4>
            <ul className="footer-links">
              <li>
                <a
                  href="https://fakestoreapi.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-link"
                >
                  Fake Store API
                </a>
              </li>
              <li>
                <span className="footer-link">Instagram</span>
              </li>
              <li>
                <span className="footer-link">X / Twitter</span>
              </li>
              <li>
                <span className="footer-link">LinkedIn</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} NUVORA. All rights reserved.</p>
          <div className="footer-socials">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
