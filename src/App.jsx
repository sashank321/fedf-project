import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Layout & UI
import Header from './components/Layout/Header';
import BackgroundOrbs from './components/Layout/BackgroundOrbs';
import HeroSection from './components/Hero/HeroSection';
import KpiGrid from './components/KPI/KpiGrid';

// Content managers
import IncomeManager from './components/Income/IncomeManager';
import ExpenseForm from './components/Expense/ExpenseForm';
import ExpenseList from './components/Expense/ExpenseList';
import SavingsDashboard from './components/Savings/SavingsDashboard';
import GoalsCenter from './components/Goals/GoalsCenter';
import BudgetManager from './components/Budget/BudgetManager';
import AnalyticsCenter from './components/Analytics/AnalyticsCenter';
import InsightsEngine from './components/Insights/InsightsEngine';
import RecentActivity from './components/Activity/RecentActivity';
import TransactionCenter from './components/Transactions/TransactionCenter';
import ExportCenter from './components/Export/ExportCenter';

// Hooks & Constants
import useLocalStorage from './hooks/useLocalStorage';
import useFinancialHealth from './hooks/useFinancialHealth';
import { STORAGE_KEYS } from './utils/constants';
import { generateInsights } from './utils/calculations';
import { sampleIncomes, sampleExpenses, sampleGoals, sampleBudgets } from './utils/sampleData';

export default function App() {
  // 1. LocalStorage states (Load sample data on first launch)
  const [incomes, setIncomes] = useLocalStorage(STORAGE_KEYS.INCOMES, sampleIncomes);
  const [expenses, setExpenses] = useLocalStorage(STORAGE_KEYS.EXPENSES, sampleExpenses);
  const [goals, setGoals] = useLocalStorage(STORAGE_KEYS.GOALS, sampleGoals);
  const [budgets, setBudgets] = useLocalStorage(STORAGE_KEYS.BUDGETS, sampleBudgets);
  const [activities, setActivities] = useLocalStorage(STORAGE_KEYS.ACTIVITY, [
    { id: 1, type: 'income', title: 'June Salary Credited', description: 'Monthly salary of ₹85,000 received', date: new Date().toISOString(), icon: '💼' },
    { id: 2, type: 'budget', title: 'System Initialized', description: 'FinanceOS dashboard configured with preloaded ledger data', date: new Date().toISOString(), icon: '⚙️' }
  ]);
  const [isDarkMode, setIsDarkMode] = useLocalStorage(STORAGE_KEYS.THEME, true);

  // 2. Local App UI states
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  // Apply visual theme to DOM
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove('light-mode');
      document.documentElement.classList.add('dark');
    } else {
      document.body.classList.add('light-mode');
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Compute stats and indexes from financial hook
  const financial = useFinancialHealth(incomes, expenses, goals, budgets);

  // Compile insights
  const insights = generateInsights(incomes, expenses, goals, budgets);

  // System activity logging helper
  const logActivity = (type, title, description, icon) => {
    setActivities((prev) => [
      {
        id: Date.now(),
        type,
        title,
        description,
        date: new Date().toISOString(),
        icon,
      },
      ...prev,
    ]);
  };

  /* ---- Handlers for Income ---- */
  const handleAddIncome = (newIncome) => {
    setIncomes((prev) => [newIncome, ...prev]);
    logActivity('income', 'Income Added', `Recorded ₹${newIncome.amount.toLocaleString('en-IN')} inflow from "${newIncome.title}"`, '💰');
  };

  const handleDeleteIncome = (id) => {
    const item = incomes.find((i) => i.id === id);
    if (!item) return;
    setIncomes((prev) => prev.filter((i) => i.id !== id));
    logActivity('income', 'Income Removed', `Deleted inflow "${item.title}" of ₹${item.amount.toLocaleString('en-IN')}`, '🗑️');
  };

  /* ---- Handlers for Expenses ---- */
  const handleOpenAddExpense = () => {
    setEditingExpense(null);
    setIsExpenseModalOpen(true);
  };

  const handleOpenEditExpense = (expense) => {
    setEditingExpense(expense);
    setIsExpenseModalOpen(true);
  };

  const handleExpenseSubmit = (expenseData) => {
    if (editingExpense) {
      // Edit mode
      setExpenses((prev) => prev.map((exp) => (exp.id === expenseData.id ? expenseData : exp)));
      logActivity('expense', 'Transaction Modified', `Updated "${expenseData.title}" details to ₹${expenseData.amount.toLocaleString('en-IN')}`, '📝');
    } else {
      // Add mode
      setExpenses((prev) => [expenseData, ...prev]);
      logActivity('expense', 'Expense Recorded', `Recorded outflow of ₹${expenseData.amount.toLocaleString('en-IN')} for "${expenseData.title}"`, '💸');
    }
    setIsExpenseModalOpen(false);
  };

  const handleDeleteExpense = (id) => {
    const item = expenses.find((e) => e.id === id);
    if (!item) return;
    setExpenses((prev) => prev.filter((e) => e.id !== id));
    logActivity('expense', 'Expense Deleted', `Removed transaction "${item.title}" of ₹${item.amount.toLocaleString('en-IN')}`, '🗑️');
  };

  /* ---- Handlers for Goals ---- */
  const handleAddGoal = (newGoal) => {
    setGoals((prev) => [...prev, newGoal]);
    logActivity('goal', 'Goal Defined', `Established target "${newGoal.name}" of ₹${newGoal.target.toLocaleString('en-IN')}`, '🎯');
  };

  const handleUpdateGoal = (updatedGoal) => {
    const oldGoal = goals.find((g) => g.id === updatedGoal.id);
    setGoals((prev) => prev.map((g) => (g.id === updatedGoal.id ? updatedGoal : g)));

    if (oldGoal && oldGoal.current !== updatedGoal.current) {
      const added = updatedGoal.current - oldGoal.current;
      logActivity('goal', 'Goal Capitalized', `Added ₹${added.toLocaleString('en-IN')} to "${updatedGoal.name}" savings`, '📈');
    }
  };

  const handleDeleteGoal = (id) => {
    const item = goals.find((g) => g.id === id);
    if (!item) return;
    setGoals((prev) => prev.filter((g) => g.id !== id));
    logActivity('goal', 'Goal Removed', `Deleted capital target "${item.name}"`, '🗑️');
  };

  /* ---- Handlers for Budgets ---- */
  const handleAddBudget = (newBudget) => {
    // Check if category limit exists, replace it
    setBudgets((prev) => {
      const exists = prev.some((b) => b.category === newBudget.category);
      if (exists) {
        return prev.map((b) => (b.category === newBudget.category ? newBudget : b));
      }
      return [...prev, newBudget];
    });
    logActivity('budget', 'Limit Configured', `Set Category budget limit for "${newBudget.category}" to ₹${newBudget.limit.toLocaleString('en-IN')}`, '📊');
  };

  const handleDeleteBudget = (id) => {
    const item = budgets.find((b) => b.id === id);
    if (!item) return;
    setBudgets((prev) => prev.filter((b) => b.id !== id));
    logActivity('budget', 'Limit Removed', `Cleared budget allocation limit for "${item.category}"`, '🗑️');
  };

  // Compile stats for KPI grid (8 cards)
  const kpiStats = [
    { id: 'inc', icon: '💼', label: 'Aggregate Inflow', value: financial.totalIncome, trend: 'Routine Inflow', trendUp: true, color: '#30D158' },
    { id: 'exp', icon: '💸', label: 'Aggregate Outflow', value: financial.totalExpenses, trend: 'Net Expenses', trendUp: false, color: '#FF453A' },
    { id: 'sav', icon: '🏦', label: 'Accumulated Savings', value: financial.totalSavings, trend: 'Asset Base', trendUp: true, color: '#0A84FF' },
    { id: 'rate', icon: '📈', label: 'Savings Performance', value: `${financial.savingsRate.toFixed(0)}%`, trend: 'Savings Rate', trendUp: true, color: '#BF5AF2' },
    { id: 'goals', icon: '🎯', label: 'Active Capital Targets', value: goals.length, trend: 'Goals Tracking', trendUp: true, color: '#BF5AF2' },
    { id: 'budget', icon: '📂', label: 'Tracked Budgets', value: budgets.length, trend: 'Active Limits', trendUp: true, color: '#FF9F0A' },
    { id: 'consist', icon: '⭐', label: 'Consistency Score', value: `${financial.consistencyScore}/100`, trend: 'Spending stability', trendUp: true, color: '#0A84FF' },
    { id: 'health', icon: '🛡️', label: 'Health Rating', value: financial.healthScore.status, trend: 'Operating score', trendUp: true, color: '#30D158' },
  ];

  // Global search implementation
  const handleSearch = (term) => {
    setSearchTerm(term);
    if (term) {
      setActiveTab('transactions'); // Jump to transactions when typing search query
    }
  };

  // Render navigation panels
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-12">
            <HeroSection
              healthScore={financial.healthScore}
              savingsRate={financial.savingsRate}
              monthlyBudgetUsed={financial.budgetAdherence}
              netWorth={financial.totalSavings}
              monthlySavings={financial.monthlySavings}
            />

            <div className="space-y-4">
              <h3 className="text-sm font-semibold tracking-wider text-neutral-400 uppercase">
                Financial Operations Grid
              </h3>
              <KpiGrid stats={kpiStats} />
            </div>

            <ExpenseList
              expenses={expenses.slice(0, 6)} // top 6 on dashboard
              onDelete={handleDeleteExpense}
              onEdit={handleOpenEditExpense}
              onAddClick={handleOpenAddExpense}
            />
          </div>
        );
      case 'income':
        return <IncomeManager incomes={incomes} onAddIncome={handleAddIncome} onDeleteIncome={handleDeleteIncome} />;
      case 'expenses':
        return (
          <ExpenseList
            expenses={expenses}
            onDelete={handleDeleteExpense}
            onEdit={handleOpenEditExpense}
            onAddClick={handleOpenAddExpense}
          />
        );
      case 'savings':
        return (
          <div className="space-y-12">
            <SavingsDashboard
              totalSavings={financial.totalSavings}
              monthlySavings={financial.monthlySavings}
              savingsRate={financial.savingsRate}
              incomes={incomes}
              expenses={expenses}
            />
            <GoalsCenter
              goals={goals}
              onAddGoal={handleAddGoal}
              onUpdateGoal={handleUpdateGoal}
              onDeleteGoal={handleDeleteGoal}
            />
          </div>
        );
      case 'budgets':
        return (
          <BudgetManager
            budgets={budgets}
            expenses={expenses}
            onAddBudget={handleAddBudget}
            onDeleteBudget={handleDeleteBudget}
          />
        );
      case 'analytics':
        return <AnalyticsCenter incomes={incomes} expenses={expenses} budgets={budgets} />;
      case 'insights':
        return <InsightsEngine insights={insights} />;
      case 'activity':
        return <RecentActivity activities={activities} />;
      case 'transactions':
        return (
          <TransactionCenter
            expenses={expenses}
            incomes={incomes}
            onDeleteExpense={handleDeleteExpense}
            onEditExpense={handleOpenEditExpense}
            onDeleteIncome={handleDeleteIncome}
          />
        );
      case 'export':
        return <ExportCenter expenses={expenses} incomes={incomes} goals={goals} budgets={budgets} />;
      default:
        return null;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: '🏠' },
    { id: 'income', label: 'Income', icon: '💼' },
    { id: 'expenses', label: 'Expenses', icon: '💸' },
    { id: 'savings', label: 'Savings & Goals', icon: '🎯' },
    { id: 'budgets', label: 'Budgets', icon: '📊' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'insights', label: 'Insights', icon: '💡' },
    { id: 'transactions', label: 'Ledger', icon: '📝' },
    { id: 'activity', label: 'Activity Log', icon: '📋' },
    { id: 'export', label: 'Export', icon: '⚙️' },
  ];

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-apple-blue/30 selection:text-white transition-colors duration-300">
      {/* Background atmospheric details */}
      <BackgroundOrbs />

      {/* Header panel */}
      <Header
        onSearch={handleSearch}
        searchTerm={searchTerm}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
      />

      <div className="max-w-7xl mx-auto px-6 py-8 relative z-10 flex flex-col lg:flex-row gap-8">
        {/* Navigation Sidebar Drawer */}
        <aside className="w-full lg:w-64 shrink-0">
          <nav className="glass-card p-4 flex flex-wrap lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible no-scrollbar">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSearchTerm('');
                  }}
                  className={`w-auto lg:w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold tracking-wide transition-all whitespace-nowrap ${
                    active
                      ? 'bg-white text-black shadow-lg font-bold'
                      : 'text-neutral-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="text-sm">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Dynamic Display Panel */}
        <main className="flex-1 min-w-0 space-y-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Absolute Expense form modal */}
      <ExpenseForm
        isOpen={isExpenseModalOpen}
        onClose={() => setIsExpenseModalOpen(false)}
        onSubmit={handleExpenseSubmit}
        editExpense={editingExpense}
      />
    </div>
  );
}
