import React from 'react';
import { CATEGORIES, PRIORITY_LEVELS, TIME_PERIODS } from '../../utils/constants';

export default function FilterPanel({ filters, onFilterChange, onClearFilters }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange(name, value);
  };

  return (
    <div className="glass-card p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
      {/* Time Period Filter */}
      <div className="space-y-1">
        <label className="text-[11px] font-semibold uppercase text-neutral-400 tracking-wider">
          Time Period
        </label>
        <select
          name="timePeriod"
          value={filters.timePeriod}
          onChange={handleChange}
          className="glass-select !py-2.5 !text-xs"
        >
          {TIME_PERIODS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      {/* Category Filter */}
      <div className="space-y-1">
        <label className="text-[11px] font-semibold uppercase text-neutral-400 tracking-wider">
          Category
        </label>
        <select
          name="category"
          value={filters.category}
          onChange={handleChange}
          className="glass-select !py-2.5 !text-xs"
        >
          <option value="all">All Sectors</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.icon} {c.label}
            </option>
          ))}
        </select>
      </div>

      {/* Minimum Limit Amount */}
      <div className="space-y-1">
        <label className="text-[11px] font-semibold uppercase text-neutral-400 tracking-wider">
          Min Amount (₹)
        </label>
        <input
          type="number"
          name="minAmount"
          value={filters.minAmount}
          onChange={handleChange}
          placeholder="Min Limit"
          className="glass-input !py-2.5 !text-xs"
        />
      </div>

      {/* Maximum Limit Amount */}
      <div className="space-y-1">
        <label className="text-[11px] font-semibold uppercase text-neutral-400 tracking-wider">
          Max Amount (₹)
        </label>
        <input
          type="number"
          name="maxAmount"
          value={filters.maxAmount}
          onChange={handleChange}
          placeholder="Max Limit"
          className="glass-input !py-2.5 !text-xs"
        />
      </div>

      {/* Priority Level */}
      <div className="space-y-1 flex flex-col justify-between">
        <div className="space-y-1">
          <label className="text-[11px] font-semibold uppercase text-neutral-400 tracking-wider">
            Importance
          </label>
          <select
            name="priority"
            value={filters.priority}
            onChange={handleChange}
            className="glass-select !py-2.5 !text-xs"
          >
            <option value="all">All Levels</option>
            {PRIORITY_LEVELS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        {/* Clear Trigger */}
        <button
          type="button"
          onClick={onClearFilters}
          className="btn-ghost !py-2 !rounded-xl !text-xs font-semibold self-end mt-2"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
}
