import axios from "axios";
import type { ApiResponse, Dish } from "../types/dish";

const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error("Missing VITE_API_URL in the frontend environment.");
}

export const api = axios.create({
  baseURL: apiUrl,
  headers: {
    "Content-Type": "application/json"
  }
});

export const fetchDishes = async (): Promise<Dish[]> => {
  const response = await api.get<ApiResponse<Dish[]>>("/api/dishes");
  return response.data.data;
};

export const toggleDish = async (dishId: string): Promise<Dish> => {
  const response = await api.patch<ApiResponse<Dish>>(
    `/api/dishes/${dishId}/toggle`
  );
  return response.data.data;
};
