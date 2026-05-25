import { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';

function WardHeatmapChart({ data }) {
  const chartData = useMemo(() => {
    const counts = (data || []).reduce((acc, item) => {
      const ward = String(item.ward || 'Unknown').trim();
      if (!ward) return acc;
      acc[ward] = (acc[ward] || 0) + 1;
      return acc;
    }, {});

    const entries = Object.entries(counts).map(([ward, count]) => ({ ward, count }));
    const max = Math.max(0, ...entries.map((entry) => entry.count));

    return entries
      .sort((a, b) => b.count - a.count)
      .map((entry) => ({
        ...entry,
        intensity: max > 0 ? entry.count / max : 0,
        fill: `rgba(37, 99, 235, ${0.4 + (entry.count / (max || 1)) * 0.55})`,
      }));
  }, [data]);

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Ward heatmap</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Ward property density</h3>
        </div>
        <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-700 shadow-sm dark:bg-slate-950 dark:text-slate-200">
          {chartData.length} wards
        </div>
      </div>
      <div className="h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} layout="vertical" margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.18} horizontal={false} />
            <XAxis type="number" tickLine={false} axisLine={false} tick={{ fill: '#475569', fontSize: 12 }} />
            <YAxis dataKey="ward" type="category" tickLine={false} axisLine={false} tick={{ fill: '#475569', fontSize: 12 }} width={100} />
            <Tooltip
              cursor={{ fill: 'rgba(37, 99, 235, 0.08)' }}
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid rgba(148, 163, 184, 0.24)',
                borderRadius: 12,
                color: '#e2e8f0',
                boxShadow: '0 18px 40px rgba(15, 23, 42, 0.18)',
              }}
            />
            <Bar dataKey="count" radius={[10, 10, 10, 10]}>
              {chartData.map((entry) => (
                <Cell key={entry.ward} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default WardHeatmapChart;
