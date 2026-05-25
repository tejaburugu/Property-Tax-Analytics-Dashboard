import { MessageSquare, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

function AIChat({ tenant, city }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/80"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950">
          <MessageSquare className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">AI Insight</p>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Smart Property Guidance</h2>
        </div>
      </div>

      <div className="mt-6 space-y-4 rounded-3xl bg-slate-50 p-5 text-sm text-slate-600 dark:bg-slate-950/80 dark:text-slate-300">
        <p>
          Viewing data for <strong>{city}</strong> and tenant <strong>{tenant}</strong>. KPI cards and charts refresh instantly based on the selected city filter.
        </p>
        <p className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
          <Sparkles className="h-4 w-4" />
          Monitor approved, rejected, and pending collections across city locations to discover the strongest tax recovery regions.
        </p>
      </div>
    </motion.div>
  );
}

export default AIChat;
