import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatCurrency } from '../../utils/dataHelpers.js';

const STATUS_KEYS = [
  { key: 'approved', label: 'Approved', color: '#22c55e' },
  { key: 'rejected', label: 'Rejected', color: '#ef4444' },
  { key: 'pending', label: 'Pending', color: '#f59e0b' },
];

function CityStatusGroupedBarChart({ data }) {
  const chartData = useMemo(() => {
    const cityTotals = (data || []).reduce((acc, item) => {
      const city = String(item.city || item.tenant || 'Unknown').trim();
      if (!city) return acc;

      const status = String(item.status || 'pending').trim().toLowerCase();
      const amount = Number(item.collection_inr || 0);

      acc[city] = acc[city] || { city, approved: 0, rejected: 0, pending: 0 };

      if (status === 'active' || status === 'approved' || status === 'closed') {
        acc[city].approved += amount;
      } else if (status === 'rejected' || status === 'denied') {
        acc[city].rejected += amount;
      } else {
        acc[city].pending += amount;
      }

      return acc;
    }, {});

    return Object.values(cityTotals).sort((a, b) => b.approved + b.rejected + b.pending - (a.approved + a.rejected + a.pending));
  }, [data]);

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Collection by Status</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Approved / Rejected / Pending by City</h3>
        </div>
        <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-700 shadow-sm dark:bg-slate-950 dark:text-slate-200">
          {chartData.length} cities compared
        </div>
      </div>

      <div className="h-[380px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.32} vertical={false} />
            <XAxis
              dataKey="city"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#475569', fontSize: 12 }}
              interval={0}
              angle={-20}
              textAnchor="end"
              height={70}
            />
            <YAxis
              tickFormatter={(value) => `${Math.round(value / 100000)}L`}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#475569', fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: 'rgba(15, 23, 42, 0.08)' }}
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid rgba(148, 163, 184, 0.24)',
                borderRadius: 14,
                color: '#e2e8f0',
                boxShadow: '0 18px 40px rgba(15, 23, 42, 0.18)',
              }}
              labelStyle={{ color: '#cbd5e1' }}
              formatter={(value) => formatCurrency(value)}
            />
            <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ color: '#64748b' }} />
            {STATUS_KEYS.map((status) => (
              <Bar
                key={status.key}
                dataKey={status.key}
                name={status.label}
                fill={status.color}
                radius={[10, 10, 0, 0]}
                barSize={22}
                animationDuration={900}
                animationEasing="ease-out"
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default CityStatusGroupedBarChart;
