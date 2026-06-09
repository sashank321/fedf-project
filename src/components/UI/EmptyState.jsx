import React from 'react';
import { motion } from 'framer-motion';

export default function EmptyState({ icon, title, description, actionLabel, onAction }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="glass-card flex flex-col items-center justify-center text-center p-12 py-16"
    >
      <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-3xl mb-5 shadow-inner">
        {icon || '🔍'}
      </div>
      <h3 className="text-lg font-semibold text-white tracking-tight mb-2">{title}</h3>
      <p className="text-sm text-neutral-400 max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <button onClick={onAction} className="btn-primary flex items-center gap-2">
          {actionLabel}
        </button>
      )}
    </motion.div>
  );
}
