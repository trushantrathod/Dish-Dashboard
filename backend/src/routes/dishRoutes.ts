import { Router } from "express";
import { getDishes, toggleDish } from "../controllers/dishController";

export const dishRouter = Router();

dishRouter.get("/", getDishes);
dishRouter.patch("/:dishId/toggle", toggleDish);
