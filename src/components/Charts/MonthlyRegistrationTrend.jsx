import { useMemo } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

function MonthlyRegistrationTrend({ data }) {
  const chartData = useMemo(() => {
    const totals = (data || []).reduce((acc, item) => {
      const rawDate = item.registration_date;
      const parsed = new Date(rawDate);
      if (Number.isNaN(parsed.getTime())) return acc;

      const monthKey = `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, '0')}`;
      acc[monthKey] = (acc[monthKey] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(totals)
      .map(([key, value]) => {
        const [year, month] = key.split('-');
        const date = new Date(Number(year), Number(month) - 1, 1);
        return {
          month: date.toLocaleString('default', { month: 'short', year: 'numeric' }),
          registrations: value,
          sortKey: date.getTime(),
        };
      })
      .sort((a, b) => a.sortKey - b.sortKey);
  }, [data]);

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Registration Trend</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Monthly registrations</h3>
        </div>
        <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-700 shadow-sm dark:bg-slate-950 dark:text-slate-200">
          {chartData.length} months
        </div>
      </div>
      <div className="h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 18, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.25} vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#475569', fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: '#475569', fontSize: 12 }} />
            <Tooltip
              cursor={{ stroke: '#2563eb', strokeWidth: 2 }}
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid rgba(148, 163, 184, 0.24)',
                borderRadius: 12,
                color: '#e2e8f0',
                boxShadow: '0 18px 40px rgba(15, 23, 42, 0.18)',
              }}
            />
            <Line type="monotone" dataKey="registrations" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default MonthlyRegistrationTrend;
