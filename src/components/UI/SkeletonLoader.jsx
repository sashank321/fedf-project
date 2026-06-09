import React from 'react';

export function SkeletonKPI() {
  return (
    <div className="glass-card p-6 h-28 flex flex-col justify-between skeleton" />
  );
}

export function SkeletonCard() {
  return (
    <div className="glass-card p-6 h-48 flex flex-col justify-between skeleton" />
  );
}

export function SkeletonChart() {
  return (
    <div className="glass-card p-6 h-[380px] skeleton" />
  );
}

export function SkeletonTable() {
  return (
    <div className="glass-card p-6 flex flex-col gap-4 skeleton h-96" />
  );
}

export default function SkeletonLoader({ type = 'card', count = 1 }) {
  const Skeletons = {
    kpi: SkeletonKPI,
    card: SkeletonCard,
    chart: SkeletonChart,
    table: SkeletonTable,
  };

  const Component = Skeletons[type] || SkeletonCard;

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Component key={i} />
      ))}
    </>
  );
}
