
"use client";
import React, { useEffect, useState } from "react";
import { useFilters } from "../context/FilterContext";
import ProductCard from "../components/ProductCard";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
};

export default function ProductsPage() {
  const { filters } = useFilters();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        let url = "https://fakestoreapi.com/products";
        if (filters.category) {
          url = `https://fakestoreapi.com/products/category/${filters.category}`;
        }

        const res = await fetch(url);
        let data: Product[] = await res.json();

        // Local search filter
        if (filters.search) {
          const q = filters.search.toLowerCase();
          data = data.filter((p) => p.title.toLowerCase().includes(q));
        }

        setProducts(data);
      } catch (err) {
        console.error("Failed to load products", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [filters]);

  if (loading) return <p className="p-6 text-center">Loading...</p>;

  return (
    <main className="max-w-7xl mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </main>
  );
}
