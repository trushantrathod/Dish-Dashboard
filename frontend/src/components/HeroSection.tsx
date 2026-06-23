import { motion } from "framer-motion";
import { CheckCircle2, ClipboardList, EyeOff } from "lucide-react";
import { CountUp } from "./CountUp";

interface HeroSectionProps {
  total: number;
  published: number;
  unpublished: number;
}

const stats = [
  {
    label: "Total Dishes",
    keyName: "total",
    icon: ClipboardList,
    tone: "from-slate-900 to-slate-700 dark:from-white dark:to-slate-200"
  },
  {
    label: "Published",
    keyName: "published",
    icon: CheckCircle2,
    tone: "from-emerald-500 to-teal-500"
  },
  {
    label: "Unpublished",
    keyName: "unpublished",
    icon: EyeOff,
    tone: "from-amber-500 to-red-500"
  }
] as const;

export const HeroSection = ({ total, published, unpublished }: HeroSectionProps) => {
  const statValues = { total, published, unpublished };

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-white via-amber-50 to-slate-100 p-5 shadow-soft dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/30 sm:p-8 lg:p-10">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(245,158,11,0.18),rgba(16,185,129,0.10),rgba(255,255,255,0.26))] bg-[length:220%_220%] opacity-90 animate-gradient-flow dark:opacity-40" />
      <div className="absolute right-8 top-8 h-24 w-24 rotate-12 rounded-2xl border border-white/70 bg-white/25 backdrop-blur-md animate-float-panel dark:border-white/10 dark:bg-white/5" />
      <div className="absolute bottom-8 left-1/2 h-20 w-32 -rotate-6 rounded-[1.5rem] border border-amber-200/70 bg-amber-100/35 backdrop-blur-md animate-float-panel dark:border-amber-400/10 dark:bg-amber-400/10" />

      <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="inline-flex rounded-full border border-amber-200 bg-white/70 px-3 py-1 text-xs font-black uppercase tracking-normal text-saffron shadow-sm dark:border-amber-400/20 dark:bg-slate-950/40">
            Firestore powered publishing
          </p>
          <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-normal text-ink dark:text-white sm:text-5xl lg:text-6xl">
            Manage every dish from one dashboard
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted dark:text-slate-300 sm:text-lg">
            Publish, monitor and update menu items in real-time with Firestore
            powered synchronization.
          </p>
        </motion.div>

        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.article
                key={stat.keyName}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass-panel rounded-2xl p-4 transition"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-black uppercase tracking-normal text-muted dark:text-slate-400">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-3xl font-black text-ink dark:text-white">
                      <CountUp value={statValues[stat.keyName]} />
                    </p>
                  </div>
                  <div
                    className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${stat.tone} text-white shadow-soft dark:text-ink`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
