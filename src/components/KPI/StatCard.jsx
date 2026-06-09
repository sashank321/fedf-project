import React from 'react';
import { motion } from 'framer-motion';
import useAnimatedCounter from '../../hooks/useAnimatedCounter';
import { formatCurrency } from '../../utils/formatters';

export default function StatCard({ icon, label, value, trend, trendUp, color }) {
  // Determine if value is a numeric type that should be count-up animated
  const isNumeric = typeof value === 'number';
  const animatedValue = useAnimatedCounter(isNumeric ? value : 0, 1200);

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="glass-card p-6 flex flex-col justify-between h-32 relative overflow-hidden"
    >
      {/* Icon and Trend Badge */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-neutral-400 tracking-tight">{label}</span>
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center text-lg"
          style={{ backgroundColor: `${color}15`, color: color }}
        >
          {icon}
        </div>
      </div>

      {/* Main Display value */}
      <div className="flex items-baseline justify-between mt-auto">
        <h4 className="text-2xl font-bold text-white tracking-tight">
          {isNumeric ? formatCurrency(animatedValue) : value}
        </h4>

        {/* Muted Trend Badge */}
        {trend && (
          <div
            className={`flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
              trendUp ? 'bg-apple-green/10 text-apple-green' : 'bg-apple-red/10 text-apple-red'
            }`}
          >
            <span>{trendUp ? '↑' : '↓'}</span>
            <span>{trend}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
