const BASE_URL = 'https://fakestoreapi.com';

async function fetchJson(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  const data = await response.json();
  if (data === null || data === undefined) {
    throw new Error('Empty response received from server.');
  }
  return data;
}

export async function getAllProducts() {
  const data = await fetchJson('/products');
  return Array.isArray(data) ? data : [];
}

export async function getProductById(id) {
  if (!id) {
    throw new Error('Product ID is required.');
  }
  const textResponse = await fetch(`${BASE_URL}/products/${id}`);
  if (!textResponse.ok) {
    throw new Error(`Failed to load product (${textResponse.status})`);
  }
  const raw = await textResponse.text();
  if (!raw) {
    throw new Error('Product not found.');
  }
  const product = JSON.parse(raw);
  if (!product || !product.id) {
    throw new Error('Product not found.');
  }
  return product;
}

export async function getCategories() {
  const data = await fetchJson('/products/categories');
  return Array.isArray(data) ? data : [];
}

export async function getProductsByCategory(categoryName) {
  const encoded = encodeURIComponent(categoryName);
  const data = await fetchJson(`/products/category/${encoded}`);
  return Array.isArray(data) ? data : [];
}

export function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(Number(amount) || 0);
}
