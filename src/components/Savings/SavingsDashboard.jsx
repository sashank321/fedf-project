import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import { getSavingsGrowth } from '../../utils/calculations';

export default function SavingsDashboard({ totalSavings, monthlySavings, savingsRate, incomes, expenses }) {
  // Compute savings growth over last 6 months
  const growthData = getSavingsGrowth(incomes, expenses, 6);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  // Custom tooltips matching stocks/finance themes
  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="glass-card p-3 !bg-black/90 border border-white/10 backdrop-blur-md shadow-2xl">
        <p className="text-xs font-semibold text-neutral-400 mb-1">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} className="text-sm font-bold" style={{ color: entry.color }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">Savings Intelligence</h2>
        <p className="text-sm text-neutral-400">Deep-dive projections and cumulative savings growth analysis</p>
      </div>

      {/* Aggregate Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col justify-between h-32">
          <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
            Net Accumulated Savings
          </span>
          <span className="text-3xl font-bold tracking-tight text-white mt-auto">
            {formatCurrency(totalSavings)}
          </span>
        </motion.div>

        <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col justify-between h-32">
          <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
            Active Month Savings
          </span>
          <span className="text-3xl font-bold tracking-tight text-apple-green mt-auto">
            {formatCurrency(monthlySavings)}
          </span>
        </motion.div>

        <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col justify-between h-32">
          <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
            Aggregated Savings Rate
          </span>
          <span className="text-3xl font-bold tracking-tight text-apple-purple mt-auto">
            {formatPercent(savingsRate)}
          </span>
        </motion.div>

        <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col justify-between h-32">
          <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
            Projected 1Yr Accumulation
          </span>
          <span className="text-3xl font-bold tracking-tight text-white mt-auto">
            {formatCurrency(monthlySavings * 12)}
          </span>
        </motion.div>
      </motion.div>

      {/* Area Chart visualization */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="glass-card p-6"
      >
        <div className="mb-6">
          <h3 className="text-sm font-semibold tracking-tight text-white">Savings Projection Curve</h3>
          <p className="text-xs text-neutral-400">Cumulative savings trajectory over the last 6 months</p>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={growthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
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
                name="Cumulative Savings"
                stroke="#30D158"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#savingsGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}
