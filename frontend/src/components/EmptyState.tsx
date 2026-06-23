import { motion } from "framer-motion";
import { Plus, Sparkles } from "lucide-react";

interface EmptyStateProps {
  onCreateFirstDish: () => void;
}

export const EmptyState = ({ onCreateFirstDish }: EmptyStateProps) => (
  <motion.section
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-panel grid min-h-[28rem] place-items-center rounded-[2rem] px-6 py-12 text-center"
  >
    <div className="max-w-lg">
      <div className="mx-auto grid h-32 w-32 place-items-center rounded-[2rem] border border-amber-200 bg-gradient-to-br from-amber-100 to-white shadow-glow dark:border-amber-400/20 dark:from-amber-400/10 dark:to-slate-900">
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="grid h-20 w-20 place-items-center rounded-2xl bg-white text-saffron shadow-soft dark:bg-slate-950"
        >
          <Sparkles className="h-9 w-9" aria-hidden="true" />
        </motion.div>
      </div>
      <h2 className="mt-7 text-2xl font-black text-ink dark:text-white">
        No dishes found
      </h2>
      <p className="mt-3 text-sm leading-6 text-muted dark:text-slate-400">
        Your current search or filter has no matching menu items. Add seed data
        or adjust the dashboard filters to bring dishes back into view.
      </p>
      <button
        type="button"
        onClick={onCreateFirstDish}
        className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-saffron to-amber-500 px-5 text-sm font-black text-white shadow-glow transition hover:-translate-y-0.5 hover:scale-[1.02] focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        Create First Dish
      </button>
    </div>
  </motion.section>
);
