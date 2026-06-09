import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GoalCard from './GoalCard';
import Modal from '../Layout/Modal';
import EmptyState from '../UI/EmptyState';

export default function GoalsCenter({ goals, onAddGoal, onUpdateGoal, onDeleteGoal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    target: '',
    current: '0',
    icon: '🎯',
    color: '#0A84FF',
    deadline: '',
  });

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => {
    setIsOpen(false);
    setFormData({
      name: '',
      target: '',
      current: '0',
      icon: '🎯',
      color: '#0A84FF',
      deadline: '',
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.target || Number(formData.target) <= 0) return;

    onAddGoal({
      id: Date.now(),
      name: formData.name.trim(),
      target: Number(formData.target),
      current: Number(formData.current) || 0,
      icon: formData.icon,
      color: formData.color,
      deadline: formData.deadline,
    });
    handleClose();
  };

  const colors = [
    { name: 'Apple Blue', hex: '#0A84FF' },
    { name: 'Apple Green', hex: '#30D158' },
    { name: 'Apple Orange', hex: '#FF9F0A' },
    { name: 'Apple Red', hex: '#FF453A' },
    { name: 'Apple Purple', hex: '#BF5AF2' },
  ];

  const emojis = ['🎯', '💻', '🚗', '🏖️', '🏠', '🎓', '🛡️', '💰', '💍', '🎁'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-white">Financial Goals</h2>
          <p className="text-sm text-neutral-400">Save for what matters, map targets, and monitor milestones</p>
        </div>
        <button onClick={handleOpen} className="btn-primary">
          + New Target
        </button>
      </div>

      {/* Grid containing Goal Cards */}
      {goals.length === 0 ? (
        <EmptyState
          icon="🎯"
          title="No Goals Configured"
          description="Establish specific capital targets to track and direct your savings towards."
          actionLabel="+ Create Capital Target"
          onAction={handleOpen}
        />
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence>
            {goals.map((goal) => (
              <motion.div
                key={goal.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <GoalCard
                  goal={goal}
                  onUpdate={onUpdateGoal}
                  onDelete={onDeleteGoal}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Add Goal Modal */}
      <Modal isOpen={isOpen} onClose={handleClose} title="Define Capital Goal">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Goal Designation</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., MacBook Pro, House Downpayment..."
              className="glass-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-400">Target Capital (₹)</label>
              <input
                type="number"
                name="target"
                required
                min="1"
                value={formData.target}
                onChange={handleChange}
                placeholder="2,00,000"
                className="glass-input"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-400">Initial Savings (₹)</label>
              <input
                type="number"
                name="current"
                min="0"
                value={formData.current}
                onChange={handleChange}
                placeholder="0"
                className="glass-input"
              />
            </div>
          </div>

          {/* Emoji selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-neutral-400">Select Icon</label>
            <div className="flex flex-wrap gap-2">
              {emojis.map((emoji) => (
                <button
                  type="button"
                  key={emoji}
                  onClick={() => setFormData((prev) => ({ ...prev, icon: emoji }))}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg transition-all ${
                    formData.icon === emoji ? 'bg-white/15 border border-white/30 text-white' : 'glass-card border-none hover:bg-white/5 text-neutral-400'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-neutral-400">Accent Theme Color</label>
            <div className="flex items-center gap-3">
              {colors.map((c) => (
                <button
                  type="button"
                  key={c.hex}
                  onClick={() => setFormData((prev) => ({ ...prev, color: c.hex }))}
                  className="w-8 h-8 rounded-full border-2 transition-all relative flex items-center justify-center"
                  style={{
                    backgroundColor: c.hex,
                    borderColor: formData.color === c.hex ? 'white' : 'transparent',
                    boxShadow: formData.color === c.hex ? '0 0 10px rgba(255,255,255,0.4)' : 'none',
                  }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-400">Target Date (Optional)</label>
            <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} className="glass-input" />
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/5">
            <button type="button" onClick={handleClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Set Target
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
