import { useState, useEffect, useCallback } from 'react';
import {
  getAllProducts,
  getCategories,
  getProductsByCategory,
} from '../services/productService';

export function useProducts(selectedCategory = 'all') {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadCategories = useCallback(async () => {
    try {
      const list = await getCategories();
      setCategories(list);
    } catch {
      // Categories will still fall back gracefully if products load
    }
  }, []);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data =
        selectedCategory && selectedCategory !== 'all'
          ? await getProductsByCategory(selectedCategory)
          : await getAllProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || 'Unable to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [selectedCategory]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return {
    products,
    categories,
    loading,
    error,
    retry: loadProducts,
  };
}
