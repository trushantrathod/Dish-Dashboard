import { CheckCircle2, Clock3 } from "lucide-react";

interface StatusBadgeProps {
  isPublished: boolean;
}

export const StatusBadge = ({ isPublished }: StatusBadgeProps) => {
  const Icon = isPublished ? CheckCircle2 : Clock3;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black uppercase tracking-normal ${
        isPublished
          ? "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20"
          : "bg-amber-100 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20"
      }`}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {isPublished ? "Published" : "Unpublished"}
    </span>
  );
};
