import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatCurrency, formatPercent } from '../../utils/formatters';

export default function GoalCard({ goal, onUpdate, onDelete }) {
  const [isAdding, setIsAdding] = useState(false);
  const [addAmount, setAddAmount] = useState('');

  const progressPercent = goal.target > 0 ? (goal.current / goal.target) * 100 : 0;
  const isComplete = progressPercent >= 100;

  const handleToggleAdd = () => setIsAdding(!isAdding);
  
  const handleAddSubmit = (e) => {
    e.preventDefault();
    const parsed = Number(addAmount);
    if (isNaN(parsed) || parsed <= 0) return;

    onUpdate({
      ...goal,
      current: Math.min(goal.current + parsed, goal.target),
    });
    setAddAmount('');
    setIsAdding(false);
  };

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      className="glass-card p-6 flex flex-col justify-between h-[230px] relative overflow-hidden"
    >
      {/* Delete button (top right) */}
      <button
        onClick={() => onDelete(goal.id)}
        className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/5 text-neutral-500 hover:text-apple-red transition-all"
        title="Delete goal"
      >
        <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.34 12.14m-4.78 0L9.26 9m9.96-3-.79 14.45a2 2 0 0 1-2 2H8.52a2 2 0 0 1-2-2L5.78 6m14.28 0a2 2 0 0 0-2-2h-3.93a2 2 0 0 0-1.84-1.31h-2.28A2 2 0 0 0 8 4H4.07a2 2 0 0 0-2 2" />
        </svg>
      </button>

      {/* Main content */}
      <div className="space-y-4">
        {/* Goal header (icon + name) */}
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl select-none"
            style={{ backgroundColor: `${goal.color}15` }}
          >
            {goal.icon || '🎯'}
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white tracking-tight">{goal.name}</h4>
            <span
              className="text-[11px] font-semibold uppercase mt-0.5 tracking-wider inline-block"
              style={{ color: goal.color }}
            >
              {isComplete ? 'Goal Completed' : `${formatPercent(progressPercent / 100)} Complete`}
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{
                width: `${Math.min(progressPercent, 100)}%`,
                backgroundColor: goal.color,
              }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-neutral-400">
            <span>{formatCurrency(goal.current)} saved</span>
            <span>Target: {formatCurrency(goal.target)}</span>
          </div>
        </div>
      </div>

      {/* Interactive additions */}
      <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between h-10">
        <AnimatePresence mode="wait">
          {!isAdding ? (
            <motion.div
              key="view"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="w-full flex items-center justify-between"
            >
              <span className="text-[11px] text-neutral-500 font-medium">
                {goal.deadline ? `Deadline: ${new Date(goal.deadline).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}` : 'No deadline'}
              </span>
              {!isComplete && (
                <button
                  onClick={handleToggleAdd}
                  className="btn-secondary !py-1.5 !px-3.5 !rounded-xl !text-xs !font-semibold"
                >
                  Add Capital
                </button>
              )}
            </motion.div>
          ) : (
            <motion.form
              key="add"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              onSubmit={handleAddSubmit}
              className="w-full flex items-center gap-2"
            >
              <input
                type="number"
                required
                min="1"
                placeholder="Amount (₹)"
                value={addAmount}
                onChange={(e) => setAddAmount(e.target.value)}
                className="glass-input !py-1.5 !px-3 !rounded-xl !text-xs flex-1"
                autoFocus
              />
              <button
                type="submit"
                className="btn-primary !py-1.5 !px-3 !rounded-xl !text-xs"
              >
                Save
              </button>
              <button
                type="button"
                onClick={handleToggleAdd}
                className="btn-ghost !py-1.5 !px-2 !rounded-xl !text-xs"
              >
                Cancel
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
