import { AnimatePresence, motion } from "framer-motion";

interface ProgressBarProps {
  active: boolean;
}

export const ProgressBar = ({ active }: ProgressBarProps) => (
  <AnimatePresence>
    {active ? (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-x-0 top-0 z-50 h-1 bg-amber-100 dark:bg-slate-900"
        aria-hidden="true"
      >
        <motion.div
          className="h-full bg-gradient-to-r from-saffron via-basil to-saffron"
          initial={{ x: "-100%" }}
          animate={{ x: ["-100%", "15%", "100%"] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    ) : null}
  </AnimatePresence>
);
