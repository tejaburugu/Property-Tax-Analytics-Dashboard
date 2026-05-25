import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const STATUS_COLORS = {
  Active: '#22c55e',
  Pending: '#f59e0b',
  Overdue: '#ef4444',
  Closed: '#64748b',
};

function StatusChart({ data }) {
  const statusData = Object.entries(
    data.reduce((acc, item) => {
      acc[item.status] = (acc[item.status] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  return (
    <div className="h-[350px]">
      <div className="mb-5">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Asset Status</p>
        <h3 className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">Status Distribution</h3>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={70} outerRadius={110} paddingAngle={4}>
            {statusData.map((entry) => (
              <Cell key={entry.name} fill={STATUS_COLORS[entry.name] ?? '#94a3b8'} />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ color: '#64748b' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default StatusChart;
