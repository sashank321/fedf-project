import React from 'react';
import { motion } from 'framer-motion';
import { formatRelativeTime } from '../../utils/formatters';
import EmptyState from '../UI/EmptyState';

export default function RecentActivity({ activities }) {
  // Sort and select top 10 activities
  const recentActivities = [...activities]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 10);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  };

  const typeStyles = {
    income: { bg: 'bg-[#30D158]/10', text: 'text-[#30D158]', dot: '#30D158', defIcon: '💰' },
    expense: { bg: 'bg-[#FF453A]/10', text: 'text-[#FF453A]', dot: '#FF453A', defIcon: '💸' },
    goal: { bg: 'bg-[#BF5AF2]/10', text: 'text-[#BF5AF2]', dot: '#BF5AF2', defIcon: '🎯' },
    budget: { bg: 'bg-[#FF9F0A]/10', text: 'text-[#FF9F0A]', dot: '#FF9F0A', defIcon: '📊' },
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">System Activity</h2>
        <p className="text-sm text-neutral-400">Timeline events of recorded actions and updates</p>
      </div>

      {recentActivities.length === 0 ? (
        <EmptyState icon="📋" title="No events recorded" description="Transactions or modifications will appear in this timeline feed." />
      ) : (
        <div className="relative pl-6 border-l border-white/10 dark:border-white/10 space-y-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {recentActivities.map((act) => {
              const style = typeStyles[act.type] || typeStyles.expense;

              return (
                <motion.div
                  key={act.id}
                  variants={itemVariants}
                  className="relative flex items-start justify-between gap-4 group"
                >
                  {/* Timeline bullet dot */}
                  <span
                    className="absolute -left-[30px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-black"
                    style={{ backgroundColor: style.dot }}
                  />

                  <div className="flex items-start gap-4">
                    {/* Event Type Icon */}
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm shrink-0 select-none ${style.bg} ${style.text}`}
                    >
                      {act.icon || style.defIcon}
                    </div>

                    <div className="space-y-0.5">
                      <h4 className="text-sm font-semibold text-white tracking-tight">{act.title}</h4>
                      <p className="text-xs text-neutral-400 font-normal leading-relaxed">
                        {act.description}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] text-neutral-500 font-medium whitespace-nowrap pt-1">
                    {formatRelativeTime(act.date)}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      )}
    </div>
  );
}
