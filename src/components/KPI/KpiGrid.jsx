import React from 'react';
import { motion } from 'framer-motion';
import StatCard from './StatCard';

export default function KpiGrid({ stats }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full"
    >
      {stats.map((stat, idx) => (
        <StatCard
          key={stat.id || idx}
          icon={stat.icon}
          label={stat.label}
          value={stat.value}
          trend={stat.trend}
          trendUp={stat.trendUp}
          color={stat.color}
        />
      ))}
    </motion.div>
  );
}
