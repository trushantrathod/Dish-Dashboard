import { Grid2X2, List, SlidersHorizontal } from "lucide-react";
import type { ViewMode } from "./DishCard";

export type FilterMode = "all" | "published" | "unpublished";
export type SortMode = "az" | "za";

interface DashboardControlsProps {
  filter: FilterMode;
  onFilterChange: (filter: FilterMode) => void;
  sort: SortMode;
  onSortChange: (sort: SortMode) => void;
  viewMode: ViewMode;
  onViewModeChange: (viewMode: ViewMode) => void;
  resultCount: number;
}

const filters: Array<{ label: string; value: FilterMode }> = [
  { label: "All", value: "all" },
  { label: "Published", value: "published" },
  { label: "Unpublished", value: "unpublished" }
];

export const DashboardControls = ({
  filter,
  onFilterChange,
  sort,
  onSortChange,
  viewMode,
  onViewModeChange,
  resultCount
}: DashboardControlsProps) => (
  <section className="glass-panel rounded-2xl p-3" aria-label="Dashboard controls">
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-2 px-2 text-sm font-black text-ink dark:text-white">
          <SlidersHorizontal className="h-4 w-4 text-saffron" aria-hidden="true" />
          {resultCount} results
        </span>
        <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-950/70">
          {filters.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onFilterChange(option.value)}
              className={`rounded-lg px-3 py-2 text-sm font-black transition focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 dark:focus-visible:ring-amber-500/20 ${
                filter === option.value
                  ? "bg-white text-ink shadow-sm dark:bg-slate-800 dark:text-white"
                  : "text-muted hover:text-ink dark:text-slate-400 dark:hover:text-white"
              }`}
              aria-pressed={filter === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm font-bold text-muted dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
          Sort
          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value as SortMode)}
            className="bg-transparent text-sm font-black text-ink outline-none dark:text-white"
            aria-label="Sort dishes"
          >
            <option value="az">A-Z</option>
            <option value="za">Z-A</option>
          </select>
        </label>

        <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-950/70">
          <button
            type="button"
            onClick={() => onViewModeChange("grid")}
            className={`grid h-10 w-11 place-items-center rounded-lg transition focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 dark:focus-visible:ring-amber-500/20 ${
              viewMode === "grid"
                ? "bg-white text-ink shadow-sm dark:bg-slate-800 dark:text-white"
                : "text-muted hover:text-ink dark:text-slate-400 dark:hover:text-white"
            }`}
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
          >
            <Grid2X2 className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("list")}
            className={`grid h-10 w-11 place-items-center rounded-lg transition focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 dark:focus-visible:ring-amber-500/20 ${
              viewMode === "list"
                ? "bg-white text-ink shadow-sm dark:bg-slate-800 dark:text-white"
                : "text-muted hover:text-ink dark:text-slate-400 dark:hover:text-white"
            }`}
            aria-label="List view"
            aria-pressed={viewMode === "list"}
          >
            <List className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </section>
);
