import { motion } from "framer-motion";
import { Activity } from "lucide-react";

interface LiveSyncBadgeProps {
  realtimePulse: number;
}

export const LiveSyncBadge = ({ realtimePulse }: LiveSyncBadgeProps) => (
  <motion.div
    key={realtimePulse}
    initial={{ scale: 0.98 }}
    animate={{ scale: [1, 1.04, 1] }}
    transition={{ duration: 0.45 }}
    className="inline-flex h-11 items-center gap-2 rounded-lg border border-emerald-200/80 bg-emerald-50/80 px-3 text-sm font-bold text-emerald-700 shadow-sm dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300"
    aria-live="polite"
  >
    <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-basil opacity-60" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-basil" />
    </span>
    <Activity className="h-4 w-4" aria-hidden="true" />
    Live Sync Active
  </motion.div>
);
