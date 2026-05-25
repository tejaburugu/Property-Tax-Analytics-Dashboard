import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { formatCurrency } from '../utils/dataHelpers.js';

function KPIcard({ label, value, icon: Icon, formatter }) {
  const motionValue = useMotionValue(Number(value || 0));
  const springValue = useSpring(motionValue, { stiffness: 120, damping: 18 });
  const [displayValue, setDisplayValue] = useState(Number(value || 0));

  useEffect(() => {
    motionValue.set(Number(value || 0));
  }, [value, motionValue]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayValue(Math.round(latest));
    });
    return () => unsubscribe();
  }, [springValue]);

  const formattedValue = formatter
    ? formatter(displayValue)
    : typeof value === 'number'
    ? new Intl.NumberFormat('en-IN').format(displayValue)
    : value;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="rounded-3xl border border-white/20 bg-white/20 p-6 shadow-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/30 dark:border-slate-700/60 dark:bg-slate-950/50 dark:hover:bg-slate-900/70"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-4 text-3xl font-semibold text-slate-900 dark:text-slate-100">{formattedValue}</p>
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

export default KPIcard;
