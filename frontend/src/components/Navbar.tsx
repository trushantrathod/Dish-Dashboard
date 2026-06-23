import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  UserRound,
  X
} from "lucide-react";
import { LiveSyncBadge } from "./LiveSyncBadge";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  realtimePulse: number;
}

export const Navbar = ({
  searchQuery,
  onSearchChange,
  isDarkMode,
  onToggleDarkMode,
  realtimePulse
}: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const renderSearchInput = (id: string) => (
    <label className="relative block w-full" aria-label="Search dishes">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted dark:text-slate-400"
        aria-hidden="true"
      />
      <input
        id={id}
        data-dish-search="true"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search dishes..."
        className="h-11 w-full rounded-lg border border-slate-200/80 bg-white/75 pl-10 pr-4 text-sm font-medium text-ink outline-none transition placeholder:text-slate-400 focus:border-saffron focus:ring-4 focus:ring-amber-100 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-white dark:focus:ring-amber-500/10"
      />
    </label>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/75 backdrop-blur-2xl dark:border-slate-800/80 dark:bg-slate-950/72">
      <nav className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#dashboard"
          className="group flex shrink-0 items-center gap-3 rounded-lg outline-none focus-visible:ring-4 focus-visible:ring-amber-200 dark:focus-visible:ring-amber-500/20"
          aria-label="Dish Dashboard home"
        >
          <motion.div
            className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-lg bg-ink text-white shadow-glow dark:bg-white dark:text-ink"
            animate={{ rotate: [0, -4, 4, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="absolute inset-0 bg-gradient-to-br from-saffron via-amber-300 to-basil opacity-90" />
            <Sparkles className="relative h-5 w-5" aria-hidden="true" />
          </motion.div>
          <div>
            <p className="text-base font-black tracking-normal text-ink dark:text-white">
              Dish Dashboard
            </p>
            <p className="hidden text-xs font-semibold text-muted dark:text-slate-400 sm:block">
              Menu operations suite
            </p>
          </div>
        </a>

        <div className="ml-auto hidden w-full max-w-md lg:block">
          {renderSearchInput("dish-search")}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <LiveSyncBadge realtimePulse={realtimePulse} />
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200/80 bg-white/75 text-slate-600 transition hover:-translate-y-0.5 hover:text-ink hover:shadow-soft focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white dark:focus-visible:ring-amber-500/20"
            aria-label="View notifications"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200/80 bg-white/75 text-slate-600 transition hover:-translate-y-0.5 hover:text-ink hover:shadow-soft focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white dark:focus-visible:ring-amber-500/20"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-lg bg-gradient-to-br from-slate-900 to-slate-700 text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 dark:from-white dark:to-slate-200 dark:text-ink"
            aria-label="Open user menu"
          >
            <UserRound className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="ml-auto grid h-11 w-11 place-items-center rounded-lg border border-slate-200 bg-white text-ink shadow-sm focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white lg:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-200/70 px-4 pb-4 dark:border-slate-800 lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-3 pt-4">
              {renderSearchInput("dish-search-mobile")}
              <div className="flex items-center justify-between gap-3">
                <LiveSyncBadge realtimePulse={realtimePulse} />
                <button
                  type="button"
                  onClick={onToggleDarkMode}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-bold text-ink shadow-sm focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  {isDarkMode ? (
                    <Sun className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Moon className="h-4 w-4" aria-hidden="true" />
                  )}
                  {isDarkMode ? "Light" : "Dark"}
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
};
