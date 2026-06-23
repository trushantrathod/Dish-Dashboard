import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import { Navbar } from "./components/Navbar";
import { LoadingSkeleton } from "./components/LoadingSkeleton";
import { ErrorState } from "./components/ErrorState";
import { DishGrid } from "./components/DishGrid";
import { HeroSection } from "./components/HeroSection";
import {
  DashboardControls,
  type FilterMode,
  type SortMode
} from "./components/DashboardControls";
import { FloatingActions } from "./components/FloatingActions";
import { ProgressBar } from "./components/ProgressBar";
import type { ViewMode } from "./components/DishCard";
import { useDishes } from "./hooks/useDishes";

export const App = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterMode>("all");
  const [sort, setSort] = useState<SortMode>("az");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.localStorage.getItem("dish-dashboard-theme") === "dark";
  });
  const [showScrollTop, setShowScrollTop] = useState(false);

  const {
    dishes,
    isLoading,
    isError,
    error,
    refetch,
    toggleDish,
    togglingDishId,
    isToggling,
    realtimePulse
  } = useDishes();

  const publishedCount = dishes.filter((dish) => dish.isPublished).length;
  const unpublishedCount = dishes.length - publishedCount;

  const visibleDishes = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return dishes
      .filter((dish) => {
        if (filter === "published" && !dish.isPublished) {
          return false;
        }

        if (filter === "unpublished" && dish.isPublished) {
          return false;
        }

        if (!normalizedSearch) {
          return true;
        }

        return (
          dish.dishName.toLowerCase().includes(normalizedSearch) ||
          dish.dishId.toLowerCase().includes(normalizedSearch)
        );
      })
      .sort((firstDish, secondDish) => {
        const comparison = firstDish.dishName.localeCompare(secondDish.dishName);
        return sort === "az" ? comparison : -comparison;
      });
  }, [dishes, filter, searchQuery, sort]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    window.localStorage.setItem(
      "dish-dashboard-theme",
      isDarkMode ? "dark" : "light"
    );
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 520);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const focusSearch = () => {
    const searchInputs = Array.from(
      document.querySelectorAll<HTMLInputElement>("[data-dish-search='true']")
    );
    const visibleSearchInput =
      searchInputs.find((input) => input.offsetParent !== null) ??
      searchInputs[0];

    visibleSearchInput?.focus();
  };

  const explainCreateDish = () => {
    toast("Create is intentionally handled through Firestore seed data in this build.", {
      icon: "Info"
    });
  };

  return (
    <div className="min-h-screen bg-porcelain text-ink transition-colors dark:bg-slate-950 dark:text-white">
      <ProgressBar active={isLoading || isToggling} />
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((enabled) => !enabled)}
        realtimePulse={realtimePulse}
      />

      <main
        id="dashboard"
        className="relative mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(135deg,rgba(245,158,11,0.12),rgba(248,250,252,0.92)_34%,rgba(16,185,129,0.08)_70%,#F8FAFC)] dark:bg-[linear-gradient(135deg,rgba(245,158,11,0.12),#020617_34%,rgba(16,185,129,0.08)_72%,#0F172A)]" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <HeroSection
            total={dishes.length}
            published={publishedCount}
            unpublished={unpublishedCount}
          />

          <DashboardControls
            filter={filter}
            onFilterChange={setFilter}
            sort={sort}
            onSortChange={setSort}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            resultCount={visibleDishes.length}
          />

          {isLoading ? (
            <LoadingSkeleton />
          ) : isError ? (
            <ErrorState
              message={
                error instanceof Error
                  ? error.message
                  : "The backend or Firestore connection returned an error."
              }
              onRetry={() => void refetch()}
            />
          ) : (
            <DishGrid
              dishes={visibleDishes}
              togglingDishId={togglingDishId}
              isToggling={isToggling}
              viewMode={viewMode}
              onToggle={toggleDish}
              onCreateFirstDish={explainCreateDish}
            />
          )}
        </motion.div>
      </main>

      <FloatingActions
        showScrollTop={showScrollTop}
        onScrollTop={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        onFocusSearch={focusSearch}
        onCreateDish={explainCreateDish}
      />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3200,
          style: {
            border: "1px solid rgba(226, 232, 240, 0.85)",
            borderRadius: "16px",
            boxShadow: "0 18px 45px rgba(15, 23, 42, 0.14)",
            color: "#0F172A",
            fontWeight: 800
          }
        }}
      />
    </div>
  );
};
