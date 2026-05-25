import { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LabelList } from 'recharts';

function TopLargePropertiesChart({ data }) {
  const chartData = useMemo(() => {
    return (data || [])
      .map((item) => ({
        label: `${String(item.property_id || 'Unknown')} (${String(item.city || 'Unknown')})`,
        area: Number(item.area_sqft || 0),
      }))
      .sort((a, b) => b.area - a.area)
      .slice(0, 5);
  }, [data]);

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Largest properties</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Top 5 by floor area</h3>
        </div>
        <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-700 shadow-sm dark:bg-slate-950 dark:text-slate-200">
          {chartData.length} properties
        </div>
      </div>
      <div className="h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} layout="vertical" margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.25} horizontal={false} />
            <XAxis type="number" tickLine={false} axisLine={false} tick={{ fill: '#475569', fontSize: 12 }} />
            <YAxis type="category" dataKey="label" tickLine={false} axisLine={false} tick={{ fill: '#475569', fontSize: 12 }} width={170} />
            <Tooltip
              formatter={(value) => [`${Math.round(value)} sqft`, 'Area']}
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid rgba(148, 163, 184, 0.24)',
                borderRadius: 12,
                color: '#e2e8f0',
                boxShadow: '0 18px 40px rgba(15, 23, 42, 0.18)',
              }}
            />
            <Bar dataKey="area" fill="#8b5cf6" radius={[12, 12, 12, 12]}>
              <LabelList dataKey="area" position="right" formatter={(value) => `${Math.round(value)} sqft`} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default TopLargePropertiesChart;
