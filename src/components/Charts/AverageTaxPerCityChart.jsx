import { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LabelList } from 'recharts';
import { formatCurrency } from '../../utils/dataHelpers.js';

function AverageTaxPerCityChart({ data }) {
  const chartData = useMemo(() => {
    const cityStats = (data || []).reduce((acc, item) => {
      const city = String(item.city || 'Unknown').trim();
      if (!city) return acc;
      acc[city] = acc[city] || { totalTax: 0, count: 0 };
      acc[city].totalTax += Number(item.annual_tax_inr || 0);
      acc[city].count += 1;
      return acc;
    }, {});

    return Object.entries(cityStats)
      .map(([city, stats]) => ({ city, averageTax: stats.count ? stats.totalTax / stats.count : 0 }))
      .sort((a, b) => b.averageTax - a.averageTax);
  }, [data]);

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Average Tax</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Average tax per city</h3>
        </div>
        <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-700 shadow-sm dark:bg-slate-950 dark:text-slate-200">
          {chartData.length} cities
        </div>
      </div>
      <div className="h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.25} vertical={false} />
            <XAxis dataKey="city" tickLine={false} axisLine={false} tick={{ fill: '#475569', fontSize: 12 }} />
            <YAxis tickFormatter={(value) => `₹${Math.round(value / 1000)}k`} tickLine={false} axisLine={false} tick={{ fill: '#475569', fontSize: 12 }} />
            <Tooltip
              formatter={(value) => formatCurrency(value)}
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid rgba(148, 163, 184, 0.24)',
                borderRadius: 12,
                color: '#e2e8f0',
                boxShadow: '0 18px 40px rgba(15, 23, 42, 0.18)',
              }}
            />
            <Bar dataKey="averageTax" fill="#14b8a6" radius={[12, 12, 0, 0]}>
              <LabelList dataKey="averageTax" position="top" formatter={(value) => formatCurrency(value)} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AverageTaxPerCityChart;
