import { AnimatePresence, motion } from "framer-motion";
import type { Dish } from "../types/dish";
import { DishCard, type ViewMode } from "./DishCard";
import { EmptyState } from "./EmptyState";

interface DishGridProps {
  dishes: Dish[];
  togglingDishId?: string;
  isToggling: boolean;
  viewMode: ViewMode;
  onToggle: (dishId: string) => void;
  onCreateFirstDish: () => void;
}

export const DishGrid = ({
  dishes,
  togglingDishId,
  isToggling,
  viewMode,
  onToggle,
  onCreateFirstDish
}: DishGridProps) => {
  if (dishes.length === 0) {
    return <EmptyState onCreateFirstDish={onCreateFirstDish} />;
  }

  return (
    <motion.section
      layout
      className={
        viewMode === "grid"
          ? "grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
          : "grid gap-4"
      }
      aria-label="Dish results"
    >
      <AnimatePresence mode="popLayout">
        {dishes.map((dish) => (
          <DishCard
            key={dish.dishId}
            dish={dish}
            viewMode={viewMode}
            isUpdating={isToggling && togglingDishId === dish.dishId}
            onToggle={onToggle}
          />
        ))}
      </AnimatePresence>
    </motion.section>
  );
};
