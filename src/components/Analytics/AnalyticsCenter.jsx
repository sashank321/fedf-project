import React from 'react';
import { motion } from 'framer-motion';

// Imports of charts
import MonthlySpendingChart from './Charts/MonthlySpendingChart';
import WeeklySpendingChart from './Charts/WeeklySpendingChart';
import CategoryChart from './Charts/CategoryChart';
import IncomeExpenseChart from './Charts/IncomeExpenseChart';
import SavingsGrowthChart from './Charts/SavingsGrowthChart';
import CashFlowChart from './Charts/CashFlowChart';
import BudgetChart from './Charts/BudgetChart';
import TopCategoriesChart from './Charts/TopCategoriesChart';

// Calculations
import {
  getMonthlyTrend,
  getWeeklyTrend,
  getCategoryBreakdown,
  getMonthlyCashFlow,
  getSavingsGrowth,
  calculateBudgetUtilization,
} from '../../utils/calculations';

export default function AnalyticsCenter({ incomes, expenses, budgets }) {
  // Aggregate chart datasets
  const monthlyData = getMonthlyTrend(expenses, 6);
  const weeklyData = getWeeklyTrend(expenses);
  const categoryData = getCategoryBreakdown(expenses);
  const cashFlowData = getMonthlyCashFlow(incomes, expenses, 6);
  const savingsGrowthData = getSavingsGrowth(incomes, expenses, 6);
  const budgetUtilizationData = calculateBudgetUtilization(budgets, expenses);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">Analytics Center</h2>
        <p className="text-sm text-neutral-400">Enterprise-grade financial metrics, trends, and flow visualizations</p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Chart 1: Monthly Trend */}
        <motion.div variants={itemVariants}>
          <MonthlySpendingChart data={monthlyData} />
        </motion.div>

        {/* Chart 2: Weekly Spending */}
        <motion.div variants={itemVariants}>
          <WeeklySpendingChart data={weeklyData} />
        </motion.div>

        {/* Chart 3: Category Distribution */}
        <motion.div variants={itemVariants}>
          <CategoryChart data={categoryData} />
        </motion.div>

        {/* Chart 4: Inflows vs Outflows (Bar comparison) */}
        <motion.div variants={itemVariants}>
          <IncomeExpenseChart data={cashFlowData} />
        </motion.div>

        {/* Chart 5: Savings Growth (Cumulative area) */}
        <motion.div variants={itemVariants}>
          <SavingsGrowthChart data={savingsGrowthData} />
        </motion.div>

        {/* Chart 6: Cash Flow Overview (Line details) */}
        <motion.div variants={itemVariants}>
          <CashFlowChart data={cashFlowData} />
        </motion.div>

        {/* Chart 7: Budget Burn rates */}
        <motion.div variants={itemVariants}>
          <BudgetChart data={budgetUtilizationData} />
        </motion.div>

        {/* Chart 8: Top Categories (Vertical) */}
        <motion.div variants={itemVariants}>
          <TopCategoriesChart data={categoryData} />
        </motion.div>
      </motion.div>
    </div>
  );
}
