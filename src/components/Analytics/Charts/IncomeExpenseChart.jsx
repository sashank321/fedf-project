import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3 !bg-black/90 border border-white/10 backdrop-blur-md">
      <p className="text-[11px] font-semibold text-neutral-400 mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm font-bold" style={{ color: entry.color }}>
          {entry.name}: ₹{Number(entry.value).toLocaleString('en-IN')}
        </p>
      ))}
    </div>
  );
};

export default function IncomeExpenseChart({ data }) {
  return (
    <div className="glass-card p-6 flex flex-col justify-between h-[380px]">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white tracking-tight">Income vs Expenses</h3>
        <p className="text-xs text-neutral-400">Side-by-side comparison of inflows and outflows</p>
      </div>

      <div className="flex-1 h-64 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barSize={12}>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val / 1000}K`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend verticalAlign="bottom" height={36} iconSize={8} iconType="circle" wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="income" name="Inflow" fill="#30D158" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" name="Outflow" fill="#FF453A" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
