import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export const ErrorState = ({ message, onRetry }: ErrorStateProps) => (
  <motion.section
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    className="grid min-h-[28rem] place-items-center rounded-[2rem] border border-red-200 bg-red-50/80 px-6 py-12 text-center shadow-soft backdrop-blur dark:border-red-400/20 dark:bg-red-950/20"
    role="alert"
  >
    <div className="max-w-lg">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-red-100 text-tomato dark:bg-red-400/10">
        <AlertTriangle className="h-8 w-8" aria-hidden="true" />
      </div>
      <h2 className="mt-6 text-2xl font-black text-red-900 dark:text-red-200">
        Unable to load dishes
      </h2>
      <p className="mt-3 text-sm leading-6 text-red-700 dark:text-red-200/80">
        {message}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 text-sm font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-red-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-red-200"
      >
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        Retry
      </button>
    </div>
  </motion.section>
);
