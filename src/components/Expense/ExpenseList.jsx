import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ExpenseCard from './ExpenseCard';
import EmptyState from '../UI/EmptyState';

export default function ExpenseList({ expenses, onDelete, onEdit, onAddClick }) {
  if (expenses.length === 0) {
    return (
      <EmptyState
        icon="💸"
        title="No Transactions Logged"
        description="Record your expenditures to run calculations and analysis graphs."
        actionLabel="+ Record Transaction"
        onAction={onAddClick}
      />
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-white">Recent Transactions</h2>
          <p className="text-sm text-neutral-400">Detailed list of recorded expenses</p>
        </div>
        <button onClick={onAddClick} className="btn-primary">
          + Record Transaction
        </button>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {expenses.map((expense) => (
            <motion.div
              key={expense.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <ExpenseCard
                expense={expense}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
