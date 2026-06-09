import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Modal from '../Layout/Modal';
import { INCOME_TYPES } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function IncomeManager({ incomes, onAddIncome, onDeleteIncome }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'salary',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => {
    setIsOpen(false);
    setFormData({
      title: '',
      amount: '',
      type: 'salary',
      date: new Date().toISOString().split('T')[0],
      notes: '',
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.amount || Number(formData.amount) <= 0) return;

    onAddIncome({
      id: Date.now(),
      title: formData.title,
      amount: Number(formData.amount),
      type: formData.type,
      date: formData.date,
      notes: formData.notes,
    });
    handleClose();
  };

  // Calculations
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
  const monthlyIncome = incomes
    .filter((item) => {
      const d = new Date(item.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    })
    .reduce((sum, item) => sum + item.amount, 0);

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
      {/* Header section with inline CTA */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-white">Income Streams</h2>
          <p className="text-sm text-neutral-400">Add and manage your cash inflows</p>
        </div>
        <button onClick={handleOpen} className="btn-primary flex items-center gap-2">
          <span>+ Add Income</span>
        </button>
      </div>

      {/* Aggregate Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex flex-col justify-between h-28">
          <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
            Total Capital Inflow
          </span>
          <span className="text-2xl font-bold tracking-tight text-white mt-2">
            {formatCurrency(totalIncome)}
          </span>
        </div>

        <div className="glass-card p-6 flex flex-col justify-between h-28">
          <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
            Monthly Inflow
          </span>
          <span className="text-2xl font-bold tracking-tight text-apple-green mt-2">
            {formatCurrency(monthlyIncome)}
          </span>
        </div>

        <div className="glass-card p-6 flex flex-col justify-between h-28">
          <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
            Projected Annual Inflow
          </span>
          <span className="text-2xl font-bold tracking-tight text-white mt-2">
            {formatCurrency(monthlyIncome * 12)}
          </span>
        </div>
      </div>

      {/* List Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {incomes.map((inc) => {
            const typeInfo = INCOME_TYPES.find((t) => t.id === inc.type) || INCOME_TYPES[INCOME_TYPES.length - 1];
            return (
              <motion.div
                key={inc.id}
                variants={cardVariants}
                exit={{ opacity: 0, scale: 0.95 }}
                layout
                className="glass-card p-5 relative group"
              >
                {/* Delete button (top right) */}
                <button
                  onClick={() => onDeleteIncome(inc.id)}
                  className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/5 opacity-0 group-hover:opacity-100 transition-all text-neutral-400 hover:text-apple-red active:scale-95"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.34 12.14m-4.78 0L9.26 9m9.96-3-.79 14.45a2 2 0 0 1-2 2H8.52a2 2 0 0 1-2-2L5.78 6m14.28 0a2 2 0 0 0-2-2h-3.93a2 2 0 0 0-1.84-1.31h-2.28A2 2 0 0 0 8 4H4.07a2 2 0 0 0-2 2" />
                  </svg>
                </button>

                <div className="flex items-start gap-4">
                  {/* Category icon */}
                  <div className="w-10 h-10 rounded-xl bg-apple-green/10 text-apple-green flex items-center justify-center text-lg select-none">
                    {typeInfo.icon}
                  </div>

                  <div className="flex-1 min-w-0 pr-6">
                    <h4 className="text-sm font-semibold text-white truncate">{inc.title}</h4>
                    <p className="text-xs text-neutral-400 capitalize mt-0.5">{typeInfo.label}</p>
                    <p className="text-[11px] text-neutral-500 mt-2">{formatDate(inc.date)}</p>

                    {inc.notes && (
                      <p className="text-xs text-neutral-400 italic mt-3 bg-white/2 p-2 rounded-lg border border-white/5 truncate">
                        {inc.notes}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/5 flex items-baseline justify-between">
                  <span className="text-xs text-neutral-400">Amount Received</span>
                  <span className="text-lg font-bold text-apple-green">{formatCurrency(inc.amount)}</span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Add Income Modal */}
      <Modal isOpen={isOpen} onClose={handleClose} title="Add Capital Inflow">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Description</label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              placeholder="Salary, consulting fee, etc."
              className="glass-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-400">Amount (₹)</label>
              <input
                type="number"
                name="amount"
                required
                min="1"
                value={formData.amount}
                onChange={handleChange}
                placeholder="25,000"
                className="glass-input"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-400">Source Type</label>
              <select name="type" value={formData.type} onChange={handleChange} className="glass-select">
                {INCOME_TYPES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.icon} {t.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Date Received</label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} className="glass-input" />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Notes (Optional)</label>
            <input
              type="text"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Additional details..."
              className="glass-input"
            />
          </div>

          <div className="pt-4 flex items-center justify-end gap-3">
            <button type="button" onClick={handleClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Add Capital
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
