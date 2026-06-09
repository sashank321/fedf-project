import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Modal from '../Layout/Modal';
import { CATEGORIES } from '../../utils/constants';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import { calculateBudgetUtilization } from '../../utils/calculations';

export default function BudgetManager({ budgets, expenses, onAddBudget, onDeleteBudget }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    category: 'food',
    limit: '',
  });

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => {
    setIsOpen(false);
    setFormData({ category: 'food', limit: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.limit || Number(formData.limit) <= 0) return;

    onAddBudget({
      id: Date.now(),
      category: formData.category,
      limit: Number(formData.limit),
    });
    handleClose();
  };

  const utilizations = calculateBudgetUtilization(budgets, expenses);

  // Compute status counts for alert banners
  const exceededCount = utilizations.filter((u) => u.status === 'exceeded').length;
  const warningCount = utilizations.filter((u) => u.status === 'warning').length;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-white">Budget Intelligence</h2>
          <p className="text-sm text-neutral-400">Establish limits per category and monitor expenditure burn rates</p>
        </div>
        <button onClick={handleOpen} className="btn-primary">
          + Set Limit
        </button>
      </div>

      {/* Alert Banners (CRED / Apple styled) */}
      <div className="space-y-3">
        {exceededCount > 0 ? (
          <div className="glass-card p-4 border-l-4 border-l-apple-red bg-apple-red/5 flex items-center gap-3">
            <span className="text-xl">🚨</span>
            <div className="text-sm">
              <span className="font-semibold text-white">Overspending Detected: </span>
              <span className="text-neutral-300">
                You have exceeded the allocation limits for {exceededCount} budgeting threshold
                {exceededCount > 1 ? 's' : ''}. Consider resizing.
              </span>
            </div>
          </div>
        ) : warningCount > 0 ? (
          <div className="glass-card p-4 border-l-4 border-l-apple-orange bg-apple-orange/5 flex items-center gap-3">
            <span className="text-xl">⚠️</span>
            <div className="text-sm">
              <span className="font-semibold text-white">Approaching Thresholds: </span>
              <span className="text-neutral-300">
                Expenditures are nearing limits for {warningCount} category
                {warningCount > 1 ? 'ies' : ''} (&gt;80% utilized).
              </span>
            </div>
          </div>
        ) : budgets.length > 0 ? (
          <div className="glass-card p-4 border-l-4 border-l-apple-green bg-apple-green/5 flex items-center gap-3">
            <span className="text-xl">🎉</span>
            <div className="text-sm">
              <span className="font-semibold text-white">All Clear: </span>
              <span className="text-neutral-300">
                Excellent budgeting discipline! All expenditures are within healthy boundaries.
              </span>
            </div>
          </div>
        ) : null}
      </div>

      {/* Budgets Listing */}
      {budgets.length === 0 ? (
        <div className="text-center p-12 glass-card">
          <span className="text-3xl">📊</span>
          <h3 className="text-sm font-semibold text-white mt-4">No Budgets Configured</h3>
          <p className="text-xs text-neutral-400 mt-2 mb-4 max-w-xs mx-auto">
            Build limits to track spending speeds and alert you as category caps approach.
          </p>
          <button onClick={handleOpen} className="btn-secondary">
            Define First Budget
          </button>
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {utilizations.map((budget) => {
              const statusColor =
                budget.status === 'exceeded'
                  ? '#FF453A'
                  : budget.status === 'warning'
                  ? '#FF9F0A'
                  : '#30D158';
              return (
                <motion.div
                  key={budget.id}
                  variants={cardVariants}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-card p-5 relative group flex flex-col justify-between"
                >
                  {/* Delete button (visible on hover) */}
                  <button
                    onClick={() => onDeleteBudget(budget.id)}
                    className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/5 opacity-0 group-hover:opacity-100 transition-all text-neutral-500 hover:text-apple-red active:scale-95"
                    title="Remove budget limit"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.34 12.14m-4.78 0L9.26 9m9.96-3-.79 14.45a2 2 0 0 1-2 2H8.52a2 2 0 0 1-2-2L5.78 6m14.28 0a2 2 0 0 0-2-2h-3.93a2 2 0 0 0-1.84-1.31h-2.28A2 2 0 0 0 8 4H4.07a2 2 0 0 0-2 2" />
                    </svg>
                  </button>

                  <div className="space-y-4">
                    {/* Header: Icon + Category Name */}
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg select-none"
                        style={{ backgroundColor: `${budget.color}15` }}
                      >
                        {budget.icon}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white tracking-tight">{budget.label}</h4>
                        <span className="text-[10px] text-neutral-400 capitalize">Monthly Allocation Limit</span>
                      </div>
                    </div>

                    {/* Progress Fill */}
                    <div className="space-y-2">
                      <div className="progress-bar">
                        <div
                          className="progress-bar-fill"
                          style={{
                            width: `${budget.percentage}%`,
                            backgroundColor: statusColor,
                          }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-[11px] font-medium text-neutral-400">
                        <span>{formatCurrency(budget.spent)} spent</span>
                        <span>Limit: {formatCurrency(budget.limit)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Utilization Metrics Footer */}
                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-semibold">
                        Remaining Capacity
                      </span>
                      <span
                        className={`text-[13px] font-bold mt-0.5 ${
                          budget.remaining < 0 ? 'text-apple-red' : 'text-white'
                        }`}
                      >
                        {budget.remaining < 0
                          ? `Over by ${formatCurrency(Math.abs(budget.remaining))}`
                          : `${formatCurrency(budget.remaining)} left`}
                      </span>
                    </div>

                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: `${statusColor}12`,
                        color: statusColor,
                      }}
                    >
                      {formatPercent(budget.percentage / 100)}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Set Budget Modal */}
      <Modal isOpen={isOpen} onClose={handleClose} title="Define Budget Target">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Target Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
              className="glass-select"
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Monthly Limit Capital (₹)</label>
            <input
              type="number"
              required
              min="1"
              value={formData.limit}
              onChange={(e) => setFormData((prev) => ({ ...prev, limit: e.target.value }))}
              placeholder="e.g., 10,000"
              className="glass-input"
            />
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/5">
            <button type="button" onClick={handleClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Apply Limit
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
