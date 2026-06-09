import React from 'react';
import { motion } from 'framer-motion';
import { CATEGORIES, PRIORITY_LEVELS, PAYMENT_METHODS } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function ExpenseCard({ expense, onDelete, onEdit }) {
  const categoryInfo = CATEGORIES.find((c) => c.id === expense.category) || CATEGORIES[CATEGORIES.length - 1];
  const priorityInfo = PRIORITY_LEVELS.find((p) => p.id === expense.priority) || PRIORITY_LEVELS[0];
  const paymentInfo = PAYMENT_METHODS.find((m) => m.id === expense.paymentMethod) || PAYMENT_METHODS[0];

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="glass-card p-5 relative group flex flex-col justify-between"
    >
      {/* Actions (visible on card hover) */}
      <div className="absolute top-4 right-4 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200">
        <button
          onClick={() => onEdit(expense)}
          className="p-1.5 rounded-full hover:bg-white/5 text-neutral-400 hover:text-white active:scale-95 transition-colors"
          title="Edit expense"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
          </svg>
        </button>
        <button
          onClick={() => onDelete(expense.id)}
          className="p-1.5 rounded-full hover:bg-white/5 text-neutral-400 hover:text-apple-red active:scale-95 transition-colors"
          title="Delete expense"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.34 12.14m-4.78 0L9.26 9m9.96-3-.79 14.45a2 2 0 0 1-2 2H8.52a2 2 0 0 1-2-2L5.78 6m14.28 0a2 2 0 0 0-2-2h-3.93a2 2 0 0 0-1.84-1.31h-2.28A2 2 0 0 0 8 4H4.07a2 2 0 0 0-2 2" />
          </svg>
        </button>
      </div>

      <div>
        {/* Category Icon & Title & Priority */}
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-lg select-none"
            style={{ backgroundColor: `${categoryInfo.color}15` }}
          >
            {categoryInfo.icon}
          </div>
          <div className="flex-1 min-w-0 pr-12">
            <h4 className="text-sm font-semibold text-white truncate">{expense.title}</h4>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] text-neutral-400 font-medium">{categoryInfo.label}</span>
              <span className="text-neutral-600">•</span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: priorityInfo.color }} />
                <span className="text-[10px] text-neutral-500 capitalize">{expense.priority}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Notes (if any) */}
        {expense.notes && (
          <p className="text-xs text-neutral-400 italic mt-3 bg-white/2 p-2.5 rounded-xl border border-white/5 truncate">
            {expense.notes}
          </p>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-white/5 flex items-baseline justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] text-neutral-500 uppercase font-semibold tracking-wider">
            {paymentInfo.label}
          </span>
          <span className="text-[11px] text-neutral-400 mt-0.5">{formatDate(expense.date)}</span>
        </div>
        <span className="text-lg font-bold text-white">{formatCurrency(expense.amount)}</span>
      </div>
    </motion.div>
  );
}
