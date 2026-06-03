import { useState, useEffect } from 'react';
import { fetchCategories } from "../services/api";
import { Category } from '../types';

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  const loadCategories =
    async () => {
      try {
        const data =
          await fetchCategories();

        setCategories(data);
      } catch (error) {
        console.error(
          "Error fetching categories:",
          error,
        );
      } finally {
        setLoadingCategories(
          false,
        );
      }
    };

  useEffect(() => {
    loadCategories();
  }, []);

  return {
    categoryOptions: categories,
    loadingCategories,
    loadCategories,
  }
}