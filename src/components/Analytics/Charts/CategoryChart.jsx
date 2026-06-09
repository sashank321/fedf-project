import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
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
      <p className="text-xs font-semibold text-white mt-1">
        Spent: ₹{data.total.toLocaleString('en-IN')}
      </p>
    </div>
  );
};

export default function CategoryChart({ data }) {
  const hasData = data && data.length > 0;

  return (
    <div className="glass-card p-6 flex flex-col justify-between h-[380px]">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white tracking-tight">Category Distribution</h3>
        <p className="text-xs text-neutral-400">Proportional allocation of expenses across categories</p>
      </div>

      <div className="flex-1 h-64 min-h-0 flex items-center justify-center">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="total"
                nameKey="label"
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={4}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color || CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="bottom" 
                height={36} 
                iconSize={8}
                iconType="circle"
                wrapperStyle={{ fontSize: 11, color: '#A1A1AA' }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-xs text-neutral-500">No data available</div>
        )}
      </div>
    </div>
  );
}
