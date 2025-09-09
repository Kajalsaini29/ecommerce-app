import axios from "axios";

const API_BASE = "https://fakestoreapi.com";

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

export type Product = {
  id: number;
  title: string;
  price: number;
  description?: string;
  category: string;
  image: string;
  rating?: { rate: number; count: number };
};

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await api.get<Product[]>("/products");
  return res.data;
};

export const fetchProductById = async (
  id: string | number
): Promise<Product> => {
  const res = await api.get<Product>(`/products/${id}`);
  return res.data;
};

export const fetchCategories = async (): Promise<string[]> => {
  const res = await api.get<string[]>("/products/categories");
  return res.data;
};
