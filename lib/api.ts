import axios from "axios";
import { Product, Order } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get("/products");
  return response.data;
};

export const getProductById = async (id: number): Promise<Product> => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const getProductsByCategory = async (
  category: string
): Promise<Product[]> => {
  const response = await api.get(`/products?category=${category}`);
  return response.data;
};

export const createOrder = async (order: Order): Promise<Order> => {
  const response = await api.post("/orders", order);
  return response.data;
};
