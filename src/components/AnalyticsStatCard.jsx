import { motion } from 'framer-motion';

function AnalyticsStatCard({ label, value, note, icon: Icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 240, damping: 24 }}
      className="rounded-3xl border border-white/20 bg-white/20 p-6 shadow-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/30 dark:border-slate-700/60 dark:bg-slate-950/50 dark:hover:bg-slate-900/70"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-4 text-3xl font-semibold text-slate-900 dark:text-slate-100">{value}</p>
          {note ? <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{note}</p> : null}
        </div>
        {Icon ? (
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-slate-900 shadow-sm dark:bg-slate-800 dark:text-slate-100">
            <Icon className="h-7 w-7" />
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}

export default AnalyticsStatCard;
