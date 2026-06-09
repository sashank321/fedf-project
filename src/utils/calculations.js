/**
 * Financial calculation engine
 */
import { CATEGORIES } from './constants';

/* ---- Basic Calculations ---- */

export function calculateTotalIncome(incomes = []) {
  return incomes.reduce((sum, inc) => sum + (Number(inc.amount) || 0), 0);
}

export function calculateTotalExpenses(expenses = []) {
  return expenses.reduce((sum, exp) => sum + (Number(exp.amount) || 0), 0);
}

export function calculateSavings(totalIncome, totalExpenses) {
  return totalIncome - totalExpenses;
}

export function calculateSavingsRate(totalIncome, totalExpenses) {
  if (totalIncome <= 0) return 0;
  return ((totalIncome - totalExpenses) / totalIncome) * 100;
}

export function calculateNetWorth(totalIncome, totalExpenses, goalsSaved = 0) {
  return totalIncome - totalExpenses + goalsSaved;
}

/* ---- Monthly Aggregations ---- */

export function getMonthlyTotal(items = [], month, year) {
  return items
    .filter(item => {
      const d = new Date(item.date);
      return d.getMonth() === month && d.getFullYear() === year;
    })
    .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
}

export function getCurrentMonthExpenses(expenses = []) {
  const now = new Date();
  return getMonthlyTotal(expenses, now.getMonth(), now.getFullYear());
}

export function getCurrentMonthIncome(incomes = []) {
  const now = new Date();
  return getMonthlyTotal(incomes, now.getMonth(), now.getFullYear());
}

/* ---- Category Breakdown ---- */

export function getCategoryBreakdown(expenses = []) {
  const breakdown = {};
  expenses.forEach(exp => {
    const cat = exp.category || 'other';
    if (!breakdown[cat]) {
      breakdown[cat] = { total: 0, count: 0, category: cat };
    }
    breakdown[cat].total += Number(exp.amount) || 0;
    breakdown[cat].count += 1;
  });

  return Object.values(breakdown)
    .map(item => {
      const catInfo = CATEGORIES.find(c => c.id === item.category) || CATEGORIES[CATEGORIES.length - 1];
      return {
        ...item,
        label: catInfo.label,
        icon: catInfo.icon,
        color: catInfo.color,
      };
    })
    .sort((a, b) => b.total - a.total);
}

/* ---- Monthly Trends ---- */

export function getMonthlyTrend(items = [], monthsBack = 6) {
  const now = new Date();
  const result = [];

  for (let i = monthsBack - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const month = d.getMonth();
    const year = d.getFullYear();
    const total = getMonthlyTotal(items, month, year);
    const monthName = d.toLocaleDateString('en-IN', { month: 'short' });

    result.push({
      month: monthName,
      year,
      total,
      fullDate: d.toISOString(),
    });
  }

  return result;
}

/* ---- Weekly Trend ---- */

export function getWeeklyTrend(expenses = []) {
  const now = new Date();
  const result = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const dayEnd = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);

    const dayTotal = expenses
      .filter(exp => {
        const expDate = new Date(exp.date);
        return expDate >= dayStart && expDate < dayEnd;
      })
      .reduce((sum, exp) => sum + (Number(exp.amount) || 0), 0);

    result.push({
      day: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      date: d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
      total: dayTotal,
    });
  }

  return result;
}

/* ---- Cash Flow (Income vs Expenses vs Savings) ---- */

export function getMonthlyCashFlow(incomes = [], expenses = [], monthsBack = 6) {
  const now = new Date();
  const result = [];

  for (let i = monthsBack - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const month = d.getMonth();
    const year = d.getFullYear();

    const incomeTotal = getMonthlyTotal(incomes, month, year);
    const expenseTotal = getMonthlyTotal(expenses, month, year);
    const savings = incomeTotal - expenseTotal;
    const monthName = d.toLocaleDateString('en-IN', { month: 'short' });

    result.push({
      month: monthName,
      income: incomeTotal,
      expenses: expenseTotal,
      savings: Math.max(0, savings),
    });
  }

  return result;
}

/* ---- Savings Growth (cumulative) ---- */

export function getSavingsGrowth(incomes = [], expenses = [], monthsBack = 6) {
  const cashFlow = getMonthlyCashFlow(incomes, expenses, monthsBack);
  let cumulative = 0;

  return cashFlow.map(item => {
    cumulative += item.savings;
    return {
      month: item.month,
      savings: item.savings,
      cumulative,
    };
  });
}

/* ---- Budget Calculations ---- */

export function calculateBudgetUtilization(budgets = [], expenses = []) {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  return budgets.map(budget => {
    const spent = expenses
      .filter(exp => {
        const d = new Date(exp.date);
        return exp.category === budget.category &&
          d.getMonth() === currentMonth &&
          d.getFullYear() === currentYear;
      })
      .reduce((sum, exp) => sum + (Number(exp.amount) || 0), 0);

    const remaining = budget.limit - spent;
    const percentage = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;
    const catInfo = CATEGORIES.find(c => c.id === budget.category) || CATEGORIES[CATEGORIES.length - 1];

    let status = 'healthy';
    if (percentage >= 100) status = 'exceeded';
    else if (percentage >= 80) status = 'warning';

    return {
      ...budget,
      spent,
      remaining,
      percentage: Math.min(percentage, 100),
      status,
      label: catInfo.label,
      icon: catInfo.icon,
      color: catInfo.color,
    };
  });
}

/* ---- Financial Health Score ---- */

export function calculateHealthScore(data) {
  const {
    savingsRate = 0,
    budgetAdherence = 100,
    goalProgress = 0,
    consistencyScore = 50,
  } = data;

  // Weighted score: savings rate (35%), budget adherence (30%), goal progress (20%), consistency (15%)
  const savingsScore = Math.min(savingsRate / 30 * 100, 100); // 30%+ savings = perfect score
  const budgetScore = budgetAdherence;
  const goalScore = goalProgress;
  const consistScore = consistencyScore;

  const total = (savingsScore * 0.35) + (budgetScore * 0.30) + (goalScore * 0.20) + (consistScore * 0.15);

  const score = Math.round(Math.min(Math.max(total, 0), 100));

  let status, statusColor;
  if (score >= 80) { status = 'Excellent'; statusColor = '#10B981'; }
  else if (score >= 60) { status = 'Good'; statusColor = '#3B82F6'; }
  else if (score >= 40) { status = 'Average'; statusColor = '#F59E0B'; }
  else { status = 'Needs Improvement'; statusColor = '#EF4444'; }

  return { score, status, statusColor };
}

/* ---- Goal Progress ---- */

export function calculateGoalProgress(goals = []) {
  if (goals.length === 0) return 0;
  const totalProgress = goals.reduce((sum, goal) => {
    const progress = goal.target > 0 ? (goal.current / goal.target) * 100 : 0;
    return sum + Math.min(progress, 100);
  }, 0);
  return totalProgress / goals.length;
}

/* ---- Budget Adherence ---- */

export function calculateBudgetAdherence(budgets = [], expenses = []) {
  const utilizations = calculateBudgetUtilization(budgets, expenses);
  if (utilizations.length === 0) return 100;

  const adherenceScores = utilizations.map(u => {
    if (u.percentage <= 80) return 100;
    if (u.percentage <= 100) return 100 - (u.percentage - 80);
    return Math.max(0, 100 - (u.percentage - 80));
  });

  return adherenceScores.reduce((sum, s) => sum + s, 0) / adherenceScores.length;
}

/* ---- Insights Generation ---- */

export function generateInsights(incomes = [], expenses = [], goals = [], budgets = []) {
  const insights = [];
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  // Category comparison
  const currentMonthExpenses = expenses.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });
  const lastMonthExpenses = expenses.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
  });

  const currentTotal = currentMonthExpenses.reduce((s, e) => s + Number(e.amount), 0);
  const lastTotal = lastMonthExpenses.reduce((s, e) => s + Number(e.amount), 0);

  if (lastTotal > 0 && currentTotal > 0) {
    const changePercent = ((currentTotal - lastTotal) / lastTotal * 100).toFixed(0);
    if (currentTotal > lastTotal) {
      insights.push({
        type: 'warning',
        icon: '📊',
        title: 'Spending Increased',
        description: `Your spending increased by ${Math.abs(changePercent)}% compared to last month.`,
      });
    } else {
      insights.push({
        type: 'success',
        icon: '📉',
        title: 'Spending Decreased',
        description: `Great! Your spending decreased by ${Math.abs(changePercent)}% compared to last month.`,
      });
    }
  }

  // Top category insight
  const breakdown = getCategoryBreakdown(currentMonthExpenses);
  if (breakdown.length > 0) {
    const topCat = breakdown[0];
    insights.push({
      type: 'info',
      icon: topCat.icon,
      title: `Top Category: ${topCat.label}`,
      description: `${topCat.label} is your highest spending category this month with ₹${topCat.total.toLocaleString('en-IN')}.`,
    });
  }

  // Savings insight
  const totalIncome = calculateTotalIncome(incomes.filter(i => {
    const d = new Date(i.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  }));
  const savingsRate = totalIncome > 0 ? ((totalIncome - currentTotal) / totalIncome * 100) : 0;

  if (savingsRate > 20) {
    insights.push({
      type: 'success',
      icon: '🏦',
      title: 'Savings Looking Strong',
      description: `You're saving ${savingsRate.toFixed(0)}% of your income this month. Keep it up!`,
    });
  } else if (savingsRate > 0) {
    insights.push({
      type: 'warning',
      icon: '💡',
      title: 'Improve Your Savings',
      description: `Your savings rate is ${savingsRate.toFixed(0)}%. Try to aim for at least 20%.`,
    });
  }

  // Goal insight
  if (goals.length > 0) {
    const avgProgress = calculateGoalProgress(goals);
    const nearComplete = goals.filter(g => g.target > 0 && (g.current / g.target) >= 0.8);
    if (nearComplete.length > 0) {
      insights.push({
        type: 'success',
        icon: '🎯',
        title: `${nearComplete[0].name} Almost Complete!`,
        description: `Your goal "${nearComplete[0].name}" is ${((nearComplete[0].current / nearComplete[0].target) * 100).toFixed(0)}% complete.`,
      });
    } else {
      insights.push({
        type: 'info',
        icon: '🎯',
        title: 'Goal Progress',
        description: `Your goals are ${avgProgress.toFixed(0)}% complete on average.`,
      });
    }
  }

  // Budget alerts
  const budgetUtils = calculateBudgetUtilization(budgets, expenses);
  const exceeded = budgetUtils.filter(b => b.status === 'exceeded');
  const warning = budgetUtils.filter(b => b.status === 'warning');

  if (exceeded.length > 0) {
    insights.push({
      type: 'danger',
      icon: '🚨',
      title: 'Budget Exceeded',
      description: `${exceeded.map(b => b.label).join(', ')} budget${exceeded.length > 1 ? 's have' : ' has'} been exceeded.`,
    });
  } else if (warning.length > 0) {
    insights.push({
      type: 'warning',
      icon: '⚠️',
      title: 'Budget Alert',
      description: `${warning.map(b => b.label).join(', ')} budget${warning.length > 1 ? 's are' : ' is'} nearing the limit.`,
    });
  } else if (budgets.length > 0) {
    insights.push({
      type: 'success',
      icon: '🎉',
      title: 'Budgets on Track',
      description: 'All your budgets are within healthy limits. Great discipline!',
    });
  }

  return insights;
}

/* ---- Spending Consistency Score ---- */

export function calculateConsistencyScore(expenses = []) {
  const now = new Date();
  const last3Months = [];

  for (let i = 0; i < 3; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const total = getMonthlyTotal(expenses, d.getMonth(), d.getFullYear());
    last3Months.push(total);
  }

  const nonZero = last3Months.filter(t => t > 0);
  if (nonZero.length < 2) return 50;

  const avg = nonZero.reduce((s, t) => s + t, 0) / nonZero.length;
  const variance = nonZero.reduce((s, t) => s + Math.pow(t - avg, 2), 0) / nonZero.length;
  const stdDev = Math.sqrt(variance);
  const cv = avg > 0 ? (stdDev / avg) : 0;

  // Lower coefficient of variation = more consistent = higher score
  return Math.max(0, Math.min(100, Math.round(100 - cv * 100)));
}
