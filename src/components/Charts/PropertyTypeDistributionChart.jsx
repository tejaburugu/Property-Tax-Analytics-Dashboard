import { useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Tooltip, Cell, Legend } from 'recharts';

const COLORS = ['#2563eb', '#14b8a6', '#f59e0b', '#ec4899', '#8b5cf6', '#ef4444'];

function PropertyTypeDistributionChart({ data }) {
  const chartData = useMemo(() => {
    const counts = (data || []).reduce((acc, item) => {
      const type = String(item.property_type || 'Unspecified').trim();
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(counts).map(([type, value]) => ({ type, value }));
  }, [data]);

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Property Distribution</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Property type mix</h3>
        </div>
        <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-700 shadow-sm dark:bg-slate-950 dark:text-slate-200">
          {chartData.length} types
        </div>
      </div>
      <div className="h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="type"
              innerRadius={70}
              outerRadius={110}
              paddingAngle={4}
              label={(entry) => `${entry.type}: ${entry.value}`}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${entry.type}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => `${value} properties`}
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid rgba(148, 163, 184, 0.24)',
                borderRadius: 12,
                color: '#e2e8f0',
                boxShadow: '0 18px 40px rgba(15, 23, 42, 0.18)',
              }}
            />
            <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ color: '#64748b' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default PropertyTypeDistributionChart;
