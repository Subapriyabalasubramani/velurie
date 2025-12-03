import { useEffect, useState } from "react";
import type { Product } from "../types/products";

const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const[loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true; 

    const loadProducts = async () => {
      try {
        const response = await fetch("/data/products.json");
        const data: Product[] = await response.json();

        if (isMounted) {
          setProducts(data);
          setLoading(false);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        if (isMounted) setLoading(false);
      }
    };

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  return { products, loading };
};

const filterProducts = (products: Product[], category: string): Product[] => {
  if (!category) return products;
  return products.filter((product) => product.category === category);
};

export { useProducts, filterProducts };