import { memo } from "react";
import { motion } from "framer-motion";
import { CalendarClock, Hash, Loader2, Power } from "lucide-react";
import type { Dish } from "../types/dish";
import { StatusBadge } from "./StatusBadge";

export type ViewMode = "grid" | "list";

interface DishCardProps {
  dish: Dish;
  isUpdating: boolean;
  viewMode: ViewMode;
  onToggle: (dishId: string) => void;
}

const formatUpdatedAt = (value?: string) => {
  if (!value) {
    return "Awaiting first update";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Recently updated";
  }

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
};

const DishCardComponent = ({
  dish,
  isUpdating,
  viewMode,
  onToggle
}: DishCardProps) => {
  const isList = viewMode === "list";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.32, ease: "easeOut" }}
      className={`group relative overflow-hidden rounded-2xl border bg-white/78 shadow-soft backdrop-blur-xl transition dark:bg-slate-900/72 ${
        dish.isPublished
          ? "border-emerald-200/70 dark:border-emerald-400/18"
          : "border-amber-200/80 dark:border-amber-400/18"
      } ${isList ? "grid gap-0 md:grid-cols-[240px_1fr]" : ""}`}
    >
      <div
        className={`absolute inset-x-0 top-0 h-1 ${
          dish.isPublished
            ? "bg-gradient-to-r from-basil to-teal-300"
            : "bg-gradient-to-r from-saffron to-tomato"
        }`}
      />

      <div
        className={`relative overflow-hidden bg-slate-100 dark:bg-slate-800 ${
          isList ? "aspect-[16/10] md:aspect-auto" : "aspect-[4/3]"
        }`}
      >
        <img
          src={dish.imageUrl}
          alt={dish.dishName}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent opacity-80" />
        <div className="absolute left-4 top-4">
          <StatusBadge isPublished={dish.isPublished} />
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-5 p-5">
        <div className="min-w-0">
          <h2 className="truncate text-xl font-black tracking-normal text-ink dark:text-white">
            {dish.dishName}
          </h2>
          <div className="mt-3 grid gap-2 text-sm font-semibold text-muted dark:text-slate-400 sm:grid-cols-2">
            <span className="inline-flex min-w-0 items-center gap-2">
              <Hash className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{dish.dishId}</span>
            </span>
            <span className="inline-flex min-w-0 items-center gap-2">
              <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{formatUpdatedAt(dish.updatedAt)}</span>
            </span>
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium leading-6 text-muted dark:text-slate-400">
            {dish.isPublished
              ? "Visible to customers in the live menu."
              : "Hidden from the live menu until published."}
          </p>
          <motion.button
            type="button"
            onClick={() => onToggle(dish.dishId)}
            disabled={isUpdating}
            whileTap={{ scale: 0.96 }}
            className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 text-sm font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow focus:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-70 ${
              dish.isPublished
                ? "bg-gradient-to-r from-tomato to-red-500 focus-visible:ring-red-200"
                : "bg-gradient-to-r from-saffron to-amber-500 focus-visible:ring-amber-200"
            }`}
            aria-label={`${dish.isPublished ? "Unpublish" : "Publish"} ${dish.dishName}`}
          >
            {isUpdating ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Power className="h-4 w-4" aria-hidden="true" />
            )}
            {isUpdating ? "Updating" : dish.isPublished ? "Unpublish" : "Publish"}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
};

export const DishCard = memo(DishCardComponent);
