import React from 'react';
import { motion } from 'framer-motion';
import EmptyState from '../UI/EmptyState';

export default function InsightsEngine({ insights }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">Financial Insights</h2>
        <p className="text-sm text-neutral-400">Automated, AI-style performance alerts and recommendations</p>
      </div>

      {insights.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="Calculating Insights..."
          description="Insights require transaction histories and income streams. Record more records."
        />
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {insights.map((insight, idx) => {
            // Apple design styling colors
            const borderColors = {
              success: 'border-l-[#30D158] bg-[#30D158]/5',
              warning: 'border-l-[#FF9F0A] bg-[#FF9F0A]/5',
              danger: 'border-l-[#FF453A] bg-[#FF453A]/5',
              info: 'border-l-[#0A84FF] bg-[#0A84FF]/5',
            };

            const classes = borderColors[insight.type] || borderColors.info;

            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`glass-card p-6 border-l-4 ${classes} flex gap-4 items-start`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl shrink-0 select-none">
                  {insight.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-white tracking-tight">{insight.title}</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed font-normal">{insight.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
