import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Plus, Search } from "lucide-react";

interface FloatingActionsProps {
  showScrollTop: boolean;
  onScrollTop: () => void;
  onFocusSearch: () => void;
  onCreateDish: () => void;
}

export const FloatingActions = ({
  showScrollTop,
  onScrollTop,
  onFocusSearch,
  onCreateDish
}: FloatingActionsProps) => (
  <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-3">
    <motion.button
      type="button"
      onClick={onCreateDish}
      whileHover={{ y: -3, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-saffron to-amber-500 p-4 text-white shadow-glow focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200"
      aria-label="Create first dish"
    >
      <Plus className="h-5 w-5" aria-hidden="true" />
    </motion.button>

    <motion.button
      type="button"
      onClick={onFocusSearch}
      whileHover={{ y: -3, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className="grid h-14 w-14 place-items-center rounded-2xl border border-slate-200 bg-white/85 p-4 text-ink shadow-soft backdrop-blur focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 dark:border-slate-700 dark:bg-slate-900/85 dark:text-white"
      aria-label="Focus search"
    >
      <Search className="h-5 w-5" aria-hidden="true" />
    </motion.button>

    <AnimatePresence>
      {showScrollTop ? (
        <motion.button
          type="button"
          onClick={onScrollTop}
          initial={{ opacity: 0, y: 8, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.94 }}
          whileHover={{ y: -3, scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          className="grid h-14 w-14 place-items-center rounded-2xl border border-slate-200 bg-white/85 p-4 text-ink shadow-soft backdrop-blur focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 dark:border-slate-700 dark:bg-slate-900/85 dark:text-white"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  </div>
);
