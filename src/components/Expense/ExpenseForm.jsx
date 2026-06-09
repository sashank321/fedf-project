import React, { useState, useEffect } from 'react';
import Modal from '../Layout/Modal';
import { CATEGORIES, PRIORITY_LEVELS, PAYMENT_METHODS } from '../../utils/constants';

export default function ExpenseForm({ isOpen, onClose, onSubmit, editExpense }) {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'food',
    date: new Date().toISOString().split('T')[0],
    notes: '',
    priority: 'medium',
    paymentMethod: 'upi',
  });

  useEffect(() => {
    if (editExpense) {
      setFormData({
        title: editExpense.title || '',
        amount: editExpense.amount || '',
        category: editExpense.category || 'food',
        date: editExpense.date ? editExpense.date.split('T')[0] : new Date().toISOString().split('T')[0],
        notes: editExpense.notes || '',
        priority: editExpense.priority || 'medium',
        paymentMethod: editExpense.paymentMethod || 'upi',
      });
    } else {
      setFormData({
        title: '',
        amount: '',
        category: 'food',
        date: new Date().toISOString().split('T')[0],
        notes: '',
        priority: 'medium',
        paymentMethod: 'upi',
      });
    }
  }, [editExpense, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.amount || Number(formData.amount) <= 0) return;

    onSubmit({
      id: editExpense ? editExpense.id : Date.now(),
      title: formData.title.trim(),
      amount: Number(formData.amount),
      category: formData.category,
      date: formData.date,
      notes: formData.notes.trim(),
      priority: formData.priority,
      paymentMethod: formData.paymentMethod,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editExpense ? 'Modify Transaction' : 'Record Transaction'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Core fields (Description & Amount) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Description</label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              placeholder="Rent, groceries, electric bill..."
              className="glass-input"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Amount (₹)</label>
            <input
              type="number"
              name="amount"
              required
              min="1"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0.00"
              className="glass-input"
            />
          </div>
        </div>

        {/* Categories, Priority, Payment Method */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Category</label>
            <select name="category" value={formData.category} onChange={handleChange} className="glass-select">
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Method</label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="glass-select"
            >
              {PAYMENT_METHODS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Importance</label>
            <select name="priority" value={formData.priority} onChange={handleChange} className="glass-select">
              {PRIORITY_LEVELS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label} Priority
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Date and Notes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Transaction Date</label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} className="glass-input" />
          </div>

          <div className="md:col-span-2 space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Notes (Optional)</label>
            <input
              type="text"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add auxiliary details..."
              className="glass-input"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/5">
          <button type="button" onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            {editExpense ? 'Save Changes' : 'Record Transaction'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
