import React from 'react';
import {
  RadialBarChart,
  RadialBar,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  return (
    <div className="glass-card p-3 !bg-black/90 border border-white/10 backdrop-blur-md">
      <p className="text-sm font-bold flex items-center gap-2" style={{ color: data.fill }}>
        <span>{data.icon}</span>
        <span>{data.name}</span>
      </p>
      <p className="text-xs text-neutral-300 mt-1">
        Utilized: {data.percentage.toFixed(0)}%
      </p>
      <p className="text-[11px] text-neutral-400">
        Spent: ₹{data.spent.toLocaleString('en-IN')} / ₹{data.limit.toLocaleString('en-IN')}
      </p>
    </div>
  );
};

export default function BudgetChart({ data }) {
  const hasBudgets = data && data.length > 0;

  // Format data for RadialBarChart
  const formattedData = data.map((b, idx) => ({
    name: b.label,
    spent: b.spent,
    limit: b.limit,
    percentage: Math.min((b.spent / b.limit) * 100, 100),
    icon: b.icon,
    // Accent coloring based on budget exhaustion
    fill: b.percentage >= 100 ? '#FF453A' : b.percentage >= 80 ? '#FF9F0A' : '#30D158',
  })).slice(0, 6); // Limit to top 6 to prevent overcrowding

  return (
    <div className="glass-card p-6 flex flex-col justify-between h-[380px]">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white tracking-tight">Budget Burn Rates</h3>
        <p className="text-xs text-neutral-400">Exhaustion rates per category (top 6 budgets)</p>
      </div>

      <div className="flex-1 h-64 min-h-0 flex items-center justify-center">
        {hasBudgets ? (
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="30%"
              outerRadius="100%"
              barSize={8}
              data={formattedData}
            >
              <RadialBar
                minAngle={15}
                background={{ fill: 'rgba(255, 255, 255, 0.03)' }}
                clockWise
                dataKey="percentage"
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                iconSize={8}
                iconType="circle"
                layout="vertical"
                verticalAlign="middle"
                align="right"
                wrapperStyle={{ fontSize: 10 }}
              />
            </RadialBarChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-xs text-neutral-500">No budgets set</div>
        )}
      </div>
    </div>
  );
}
