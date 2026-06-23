const skeletonItems = Array.from({ length: 8 }, (_, index) => index);

export const LoadingSkeleton = () => (
  <section
    className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
    aria-label="Loading dishes"
  >
    {skeletonItems.map((item) => (
      <article
        key={item}
        className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 shadow-soft backdrop-blur dark:border-slate-800 dark:bg-slate-900/72"
      >
        <div className="skeleton-shimmer aspect-[4/3] bg-slate-200 dark:bg-slate-800" />
        <div className="space-y-5 p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="skeleton-shimmer h-6 w-40 rounded-lg bg-slate-200 dark:bg-slate-800" />
              <div className="skeleton-shimmer h-4 w-28 rounded bg-slate-200 dark:bg-slate-800" />
            </div>
            <div className="skeleton-shimmer h-7 w-24 rounded-full bg-slate-200 dark:bg-slate-800" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="skeleton-shimmer h-4 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="skeleton-shimmer h-4 rounded bg-slate-200 dark:bg-slate-800" />
          </div>
          <div className="skeleton-shimmer h-11 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </article>
    ))}
  </section>
);
