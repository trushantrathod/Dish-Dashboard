import type { Request, Response, NextFunction } from "express";
import {
  getAllDishes,
  toggleDishPublishedStatus
} from "../services/dishService";
import type { ApiErrorResponse, ApiResponse, Dish } from "../types/dish";

export const getDishes = async (
  _request: Request,
  response: Response<ApiResponse<Dish[]>>,
  next: NextFunction
): Promise<void> => {
  try {
    const dishes = await getAllDishes();

    response.status(200).json({
      success: true,
      data: dishes
    });
  } catch (error) {
    next(error);
  }
};

export const toggleDish = async (
  request: Request<{ dishId: string }>,
  response: Response<ApiResponse<Dish> | ApiErrorResponse>,
  next: NextFunction
): Promise<void> => {
  try {
    const { dishId } = request.params;

    if (!dishId.trim()) {
      response.status(400).json({
        success: false,
        message: "Dish ID is required."
      });
      return;
    }

    const updatedDish = await toggleDishPublishedStatus(dishId);

    if (!updatedDish) {
      response.status(404).json({
        success: false,
        message: "Dish was not found."
      });
      return;
    }

    response.status(200).json({
      success: true,
      data: updatedDish,
      message: `${updatedDish.dishName} is now ${
        updatedDish.isPublished ? "published" : "unpublished"
      }.`
    });
  } catch (error) {
    next(error);
  }
};
