import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LabelList } from 'recharts';
import { formatCurrency } from '../../utils/dataHelpers.js';

function CityCollectionBarChart({ data }) {
  const chartData = useMemo(() => {
    const totals = (data || []).reduce((acc, item) => {
      const city = String(item.city || item.tenant || 'Unknown').trim();
      if (!city) return acc;
      acc[city] = (acc[city] || 0) + Number(item.collection_inr || 0);
      return acc;
    }, {});

    return Object.entries(totals)
      .map(([city, total]) => ({ city, total }))
      .sort((a, b) => b.total - a.total);
  }, [data]);

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">City Collection</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Total Collection by City</h3>
        </div>
        <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-700 shadow-sm dark:bg-slate-950 dark:text-slate-200">
          {chartData.length} cities tracked
        </div>
      </div>

      <div className="h-[380px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="collectionGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.9} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0.25} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.25} vertical={false} />
            <XAxis dataKey="city" tickLine={false} axisLine={false} tick={{ fill: '#475569', fontSize: 12 }} />
            <YAxis
              tickFormatter={(value) => `${Math.round(value / 100000)}L`}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#475569', fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: 'rgba(37, 99, 235, 0.12)' }}
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.96)',
                border: '1px solid rgba(148, 163, 184, 0.24)',
                borderRadius: 12,
                color: '#e2e8f0',
                boxShadow: '0 18px 40px rgba(15, 23, 42, 0.18)',
              }}
              labelStyle={{ color: '#cbd5e1' }}
              formatter={(value) => formatCurrency(value)}
            />
            <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ color: '#64748b' }} />
            <Bar dataKey="total" name="Total Collection" fill="url(#collectionGradient)" radius={[12, 12, 0, 0]} animationDuration={900} animationEasing="ease-out">
              <LabelList dataKey="total" position="top" formatter={(value) => formatCurrency(value)} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default CityCollectionBarChart;
