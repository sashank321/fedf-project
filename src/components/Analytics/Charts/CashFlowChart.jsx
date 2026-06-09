import React from 'react';
import {
  LineChart,
  Line,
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

export default function CashFlowChart({ data }) {
  return (
    <div className="glass-card p-6 flex flex-col justify-between h-[380px]">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white tracking-tight">Monthly Cash Flow</h3>
        <p className="text-xs text-neutral-400">Detailed overview of inflows, outflows, and net savings</p>
      </div>

      <div className="flex-1 h-64 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val / 1000}K`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend verticalAlign="bottom" height={36} iconSize={8} iconType="circle" wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="income" name="Inflows" stroke="#30D158" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="expenses" name="Outflows" stroke="#FF453A" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="savings" name="Net Savings" stroke="#0A84FF" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
