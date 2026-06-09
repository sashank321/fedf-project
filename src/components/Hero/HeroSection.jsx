import React from 'react';
import { motion } from 'framer-motion';
import HealthScoreRing from './HealthScoreRing';
import { formatCurrency, formatPercent } from '../../utils/formatters';

export default function HeroSection({ healthScore, savingsRate, monthlyBudgetUsed, netWorth, monthlySavings }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="w-full flex flex-col items-center text-center py-12 px-6"
    >
      {/* Financial Health Score Ring */}
      <motion.div variants={itemVariants} className="mb-10">
        <HealthScoreRing
          score={healthScore.score}
          status={healthScore.status}
          statusColor={healthScore.statusColor}
        />
      </motion.div>

      {/* Core Insights Pills Row */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl mt-4"
      >
        {/* Pill 1: Net Worth */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -2 }}
          className="glass-card p-6 flex flex-col items-center justify-center"
        >
          <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase mb-2">
            Net Capital
          </span>
          <span className="text-2xl font-bold text-white tracking-tight">
            {formatCurrency(netWorth)}
          </span>
        </motion.div>

        {/* Pill 2: Savings Rate */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -2 }}
          className="glass-card p-6 flex flex-col items-center justify-center"
        >
          <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase mb-2">
            Savings Rate
          </span>
          <span className="text-2xl font-bold tracking-tight text-apple-green">
            {formatPercent(savingsRate)}
          </span>
        </motion.div>

        {/* Pill 3: Monthly Savings */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -2 }}
          className="glass-card p-6 flex flex-col items-center justify-center"
        >
          <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase mb-2">
            Monthly Savings
          </span>
          <span className="text-2xl font-bold text-white tracking-tight">
            {formatCurrency(monthlySavings)}
          </span>
        </motion.div>

        {/* Pill 4: Budget Adherence */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -2 }}
          className="glass-card p-6 flex flex-col items-center justify-center"
        >
          <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase mb-2">
            Budget Burn Rate
          </span>
          <span
            className={`text-2xl font-bold tracking-tight ${
              monthlyBudgetUsed > 80 ? 'text-apple-red' : monthlyBudgetUsed > 60 ? 'text-apple-orange' : 'text-white'
            }`}
          >
            {formatPercent(monthlyBudgetUsed)}
          </span>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
