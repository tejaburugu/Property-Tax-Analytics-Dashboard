import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { formatCurrency } from '../../utils/dataHelpers.js';

function CollectionChart({ data }) {
  const chartData = data
    .reduce((acc, item) => {
      const existing = acc.find((entry) => entry.ward === item.ward);
      if (existing) {
        existing.collection += item.collection_inr;
        existing.annual += item.annual_tax_inr;
      } else {
        acc.push({ ward: item.ward, collection: item.collection_inr, annual: item.annual_tax_inr });
      }
      return acc;
    }, [])
    .sort((a, b) => a.ward.localeCompare(b.ward));

  return (
    <div className="h-[350px]">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Collection Trend</p>
          <h3 className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">Collection vs Annual Tax by Ward</h3>
        </div>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 28, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="collectionGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="annualGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#16a34a" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#16a34a" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.3} />
          <XAxis dataKey="ward" tickLine={false} axisLine={false} tick={{ fill: '#64748b' }} />
          <YAxis tickFormatter={(value) => `${value / 100000}K`} tickLine={false} axisLine={false} tick={{ fill: '#64748b' }} />
          <Tooltip formatter={(value) => formatCurrency(value)} />
          <Area type="monotone" dataKey="collection" stroke="#2563eb" fill="url(#collectionGradient)" strokeWidth={3} />
          <Area type="monotone" dataKey="annual" stroke="#16a34a" fill="url(#annualGradient)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CollectionChart;
