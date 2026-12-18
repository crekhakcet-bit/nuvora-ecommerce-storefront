# NUVORA — E-Commerce Storefront

**Tagline:** *Discover More. Choose Better.*

## Project Overview

NUVORA is a responsive, minimalist e-commerce storefront built with React and Vite for **Milestone Project 2**. It integrates with the [Fake Store API](https://fakestoreapi.com) to dynamically fetch products and categories, and uses React Context API with `localStorage` persistence for local shopping cart management.

## Objectives

- Build a clean, commercial-grade e-commerce frontend using React and custom CSS.
- Demonstrate core React concepts: functional components, props, `useState`, `useEffect`, `useContext`, Context API, custom hooks, conditional rendering, list rendering, and dynamic routing.
- Provide a complete shopping flow from product discovery and filtering to cart management and simulated checkout.

## Features

- **Responsive Sticky Navbar:** Brand logo, navigation links, dynamic category dropdown, search bar, live cart badge, and mobile drawer menu.
- **Homepage:** Editorial hero section, dynamic category cards, product grid with ratings, real-time title search, category filter, price/rating sorting, loading skeletons, error handling with retry, and empty states.
- **Product Details (`/product/:id`):** Dynamic route fetching product by ID, quantity selector, Add to Cart with toast notification, and invalid product handling.
- **Shopping Cart (`/cart`):** Global cart state via Context API, increase/decrease quantity, remove item, USD currency formatting, free shipping summary, empty cart state, and `localStorage` persistence.
- **Checkout (`/checkout`):** Frontend-only shipping form with validation, order summary, simulated order confirmation, and automatic cart clearing.
- **404 Page (`*`):** Custom Not Found page with a Return Home action.

## Tech Stack

- **Frontend:** React, Vite, JavaScript (ES6+)
- **Routing:** React Router DOM
- **State Management:** React Context API (`CartContext`), `useState`, `useEffect`, `useContext`, Custom Hook (`useProducts`)
- **Styling:** Custom CSS3 (no UI component libraries)
- **Data:** Fetch API + `localStorage`

## Role of React Hooks & Context API

- **`useState`:** Manages local UI state such as search queries, selected category, sort order, product quantity, and checkout form inputs/errors.
- **`useEffect`:** Triggers API requests on mount or route/category changes, syncs cart items to `localStorage`, and resets scroll position on navigation.
- **`useContext` & Context API (`CartContext`):** Provides global cart state (`cartItems`, `cartCount`, `cartSubtotal`) and actions (`addToCart`, `increaseQuantity`, `decreaseQuantity`, `removeFromCart`, `clearCart`) across Navbar, ProductCard, ProductDetails, Cart, and Checkout without prop drilling.
- **Custom Hook (`useProducts`):** Encapsulates product and category fetching, loading state, error handling, and retry logic.

## API Endpoints Used

Base URL: `https://fakestoreapi.com`

- `GET /products` — Fetch all products
- `GET /products/:id` — Fetch a single product by ID
- `GET /products/categories` — Fetch all product categories
- `GET /products/category/:categoryName` — Fetch products by category

## Folder Structure

```text
Milestone-Project-2-Ecommerce/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CartItem.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── Footer.jsx
│   │   ├── Loading.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SortFilter.jsx
│   │   └── Toast.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── hooks/
│   │   └── useProducts.js
│   ├── pages/
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── ProductDetails.jsx
│   ├── services/
│   │   └── productService.js
│   ├── styles/
│   │   ├── cart.css
│   │   ├── checkout.css
│   │   ├── global.css
│   │   ├── home.css
│   │   ├── navbar.css
│   │   └── product.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## Installation & Run Instructions

```bash
cd Milestone-Project-2-Ecommerce
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Screenshots

*(Add screenshots of the Homepage, Product Details, Cart, and Checkout pages here before final submission.)*

## GitHub Repository

*(Add your GitHub repository URL here after pushing.)*

## Live Deployment URL

*(Add your Vercel deployment URL here after deploying.)*

## Vercel Deployment Steps

1. Push the `Milestone-Project-2-Ecommerce` repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Ensure **Framework Preset** is set to `Vite`, **Build Command** is `npm run build`, and **Output Directory** is `dist`.
5. Click **Deploy**.

## AI Usage Disclosure

AI assistance was used to scaffold the project structure, design system, React components, and documentation, with all code reviewed and verified locally.
