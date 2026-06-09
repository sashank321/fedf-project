import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from 'recharts';
import { CHART_COLORS } from '../../../utils/constants';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  return (
    <div className="glass-card p-3 !bg-black/90 border border-white/10 backdrop-blur-md">
      <p className="text-sm font-bold flex items-center gap-2" style={{ color: data.color }}>
        <span>{data.icon}</span>
        <span>{data.label}</span>
      </p>
      <p className="text-xs text-white mt-1">
        Spent: ₹{data.total.toLocaleString('en-IN')}
      </p>
      <p className="text-[11px] text-neutral-400">
        Transactions count: {data.count}
      </p>
    </div>
  );
};

export default function TopCategoriesChart({ data }) {
  const topData = data.slice(0, 5); // Select top 5 categories

  return (
    <div className="glass-card p-6 flex flex-col justify-between h-[380px]">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white tracking-tight">Top Spending Sectors</h3>
        <p className="text-xs text-neutral-400">Highest volume categories of outflows</p>
      </div>

      <div className="flex-1 h-64 min-h-0">
        {topData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={topData}
              margin={{ top: 10, right: 10, left: 20, bottom: 0 }}
              barSize={12}
            >
              <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val / 1000}K`} />
              <YAxis
                type="category"
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#71717A', fontSize: 10 }}
                width={80}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="total" radius={[0, 4, 4, 0]}>
                {topData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color || CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-xs text-neutral-500">
            No data available
          </div>
        )}
      </div>
    </div>
  );
}
