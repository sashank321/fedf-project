import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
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

export default function SavingsGrowthChart({ data }) {
  return (
    <div className="glass-card p-6 flex flex-col justify-between h-[380px]">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white tracking-tight">Savings Growth Trajectory</h3>
        <p className="text-xs text-neutral-400">Cumulative build of savings assets over time</p>
      </div>

      <div className="flex-1 h-64 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="savingsGrowthGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#30D158" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#30D158" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val / 1000}K`} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="cumulative"
              name="Capital Savings"
              stroke="#30D158"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#savingsGrowthGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
