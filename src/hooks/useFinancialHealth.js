import { useMemo } from 'react';
import {
  calculateTotalIncome,
  calculateTotalExpenses,
  calculateSavingsRate,
  calculateHealthScore,
  calculateGoalProgress,
  calculateBudgetAdherence,
  calculateConsistencyScore,
  getCurrentMonthIncome,
  getCurrentMonthExpenses,
} from '../utils/calculations';

/**
 * Hook that computes the financial health score and all related metrics.
 */
export function useFinancialHealth(incomes, expenses, goals, budgets) {
  return useMemo(() => {
    const totalIncome = calculateTotalIncome(incomes);
    const totalExpenses = calculateTotalExpenses(expenses);
    const totalSavings = totalIncome - totalExpenses;
    const savingsRate = calculateSavingsRate(totalIncome, totalExpenses);
    const monthlyIncome = getCurrentMonthIncome(incomes);
    const monthlyExpenses = getCurrentMonthExpenses(expenses);
    const monthlySavings = monthlyIncome - monthlyExpenses;

    const goalProgress = calculateGoalProgress(goals);
    const budgetAdherence = calculateBudgetAdherence(budgets, expenses);
    const consistencyScore = calculateConsistencyScore(expenses);

    const healthScore = calculateHealthScore({
      savingsRate,
      budgetAdherence,
      goalProgress,
      consistencyScore,
    });

    return {
      totalIncome,
      totalExpenses,
      totalSavings,
      savingsRate,
      monthlyIncome,
      monthlyExpenses,
      monthlySavings,
      goalProgress,
      budgetAdherence,
      consistencyScore,
      healthScore,
    };
  }, [incomes, expenses, goals, budgets]);
}

export default useFinancialHealth;
