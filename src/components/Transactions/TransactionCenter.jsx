import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchBar from './SearchBar';
import FilterPanel from './FilterPanel';
import EmptyState from '../UI/EmptyState';
import { CATEGORIES, INCOME_TYPES, PAYMENT_METHODS, PRIORITY_LEVELS } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function TransactionCenter({
  expenses,
  incomes,
  onDeleteExpense,
  onEditExpense,
  onDeleteIncome,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    timePeriod: 'all',
    category: 'all',
    minAmount: '',
    maxAmount: '',
    priority: 'all',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' or 'desc'

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      timePeriod: 'all',
      category: 'all',
      minAmount: '',
      maxAmount: '',
      priority: 'all',
    });
    setSearchTerm('');
    setCurrentPage(1);
  };

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  // Merge, filter, and sort datasets
  const processedTransactions = useMemo(() => {
    // 1. Merge Incomes and Expenses
    const merged = [
      ...expenses.map((e) => ({ ...e, txnType: 'expense' })),
      ...incomes.map((i) => ({ ...i, txnType: 'income', category: i.type, priority: 'medium', paymentMethod: 'wallet' })),
    ];

    // 2. Search filtering
    let result = merged.filter((item) => {
      const matchTitle = item.title?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchNotes = item.notes?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchTitle || matchNotes;
    });

    // 3. Category/Type Filtering
    if (filters.category !== 'all') {
      result = result.filter((item) => item.category === filters.category);
    }

    // 4. Priority Filtering
    if (filters.priority !== 'all') {
      result = result.filter((item) => item.priority === filters.priority);
    }

    // 5. Amount Limit Filtering
    if (filters.minAmount !== '') {
      result = result.filter((item) => item.amount >= Number(filters.minAmount));
    }
    if (filters.maxAmount !== '') {
      result = result.filter((item) => item.amount <= Number(filters.maxAmount));
    }

    // 6. Time Period Filtering
    if (filters.timePeriod !== 'all') {
      const now = new Date();
      result = result.filter((item) => {
        const itemDate = new Date(item.date);
        if (filters.timePeriod === 'day') {
          return itemDate.toDateString() === now.toDateString();
        }
        if (filters.timePeriod === 'week') {
          const oneWeekAgo = new Date();
          oneWeekAgo.setDate(now.getDate() - 7);
          return itemDate >= oneWeekAgo;
        }
        if (filters.timePeriod === 'month') {
          return itemDate.getMonth() === now.getMonth() && itemDate.getFullYear() === now.getFullYear();
        }
        if (filters.timePeriod === 'year') {
          return itemDate.getFullYear() === now.getFullYear();
        }
        return true;
      });
    }

    // 7. Sort
    result.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];

      // Handle date type comparison
      if (sortField === 'date') {
        valA = new Date(a.date).getTime();
        valB = new Date(b.date).getTime();
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [expenses, incomes, searchTerm, filters, sortField, sortOrder]);

  // Pagination parameters
  const itemsPerPage = 10;
  const totalPages = Math.ceil(processedTransactions.length / itemsPerPage) || 1;
  const paginatedTransactions = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return processedTransactions.slice(startIndex, startIndex + itemsPerPage);
  }, [processedTransactions, currentPage]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.03 } },
  };

  const rowVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">Transaction Center</h2>
        <p className="text-sm text-neutral-400">Search, filter, and inspect complete cash flows</p>
      </div>

      {/* Filter and Search Panels */}
      <div className="space-y-4">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <FilterPanel
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />
      </div>

      {/* Transactions Table */}
      {processedTransactions.length === 0 ? (
        <EmptyState
          icon="📝"
          title="No Matching Entries"
          description="We couldn't find any transactions matching the selected parameters."
          actionLabel="Clear Filters"
          onAction={handleClearFilters}
        />
      ) : (
        <div className="space-y-4">
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-neutral-400 text-xs font-semibold uppercase tracking-wider select-none">
                    <th className="p-4 pl-6 cursor-pointer hover:text-white" onClick={() => toggleSort('date')}>
                      Date {sortField === 'date' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
                    </th>
                    <th className="p-4 cursor-pointer hover:text-white" onClick={() => toggleSort('title')}>
                      Description {sortField === 'title' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
                    </th>
                    <th className="p-4">Sector / Type</th>
                    <th className="p-4 cursor-pointer hover:text-white text-right" onClick={() => toggleSort('amount')}>
                      Amount {sortField === 'amount' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
                    </th>
                    <th className="p-4">Method</th>
                    <th className="p-4">Importance</th>
                    <th className="p-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <motion.tbody
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="divide-y divide-white/5 text-sm"
                >
                  <AnimatePresence mode="popLayout">
                    {paginatedTransactions.map((txn) => {
                      const isIncome = txn.txnType === 'income';
                      const catInfo = isIncome
                        ? INCOME_TYPES.find((t) => t.id === txn.category) || INCOME_TYPES[INCOME_TYPES.length - 1]
                        : CATEGORIES.find((c) => c.id === txn.category) || CATEGORIES[CATEGORIES.length - 1];
                      const priorityInfo = PRIORITY_LEVELS.find((p) => p.id === txn.priority) || PRIORITY_LEVELS[0];
                      const paymentInfo = PAYMENT_METHODS.find((m) => m.id === txn.paymentMethod) || PAYMENT_METHODS[0];

                      return (
                        <motion.tr
                          key={`${txn.txnType}-${txn.id}`}
                          variants={rowVariants}
                          exit={{ opacity: 0, scale: 0.98 }}
                          layout
                          className="hover:bg-white/[0.02] transition-colors"
                        >
                          {/* Date */}
                          <td className="p-4 pl-6 text-xs text-neutral-400 whitespace-nowrap">
                            {formatDate(txn.date)}
                          </td>

                          {/* Description */}
                          <td className="p-4 max-w-xs truncate">
                            <span className="font-semibold text-white">{txn.title}</span>
                            {txn.notes && (
                              <span className="block text-xs text-neutral-500 italic truncate mt-0.5">
                                {txn.notes}
                              </span>
                            )}
                          </td>

                          {/* Category Icon & Label */}
                          <td className="p-4 whitespace-nowrap">
                            <span className="inline-flex items-center gap-2">
                              <span className="text-base">{catInfo.icon}</span>
                              <span className="text-xs text-neutral-300 capitalize">
                                {isIncome ? `Inflow: ${catInfo.label}` : catInfo.label}
                              </span>
                            </span>
                          </td>

                          {/* Amount */}
                          <td className={`p-4 text-right font-bold text-base whitespace-nowrap ${isIncome ? 'text-[#30D158]' : 'text-white'}`}>
                            {isIncome ? '+' : '-'}{formatCurrency(txn.amount)}
                          </td>

                          {/* Payment Method */}
                          <td className="p-4 text-xs text-neutral-400 whitespace-nowrap uppercase font-semibold">
                            {isIncome ? 'Inflow' : paymentInfo.label}
                          </td>

                          {/* Priority */}
                          <td className="p-4 whitespace-nowrap">
                            <span className="inline-flex items-center gap-1.5 text-xs text-neutral-400">
                              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: isIncome ? '#30D158' : priorityInfo.color }} />
                              <span className="capitalize">{isIncome ? 'Routine' : txn.priority}</span>
                            </span>
                          </td>

                          {/* Action triggers */}
                          <td className="p-4 pr-6 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1">
                              {!isIncome && (
                                <button
                                  onClick={() => onEditExpense(txn)}
                                  className="p-1.5 rounded-full hover:bg-white/5 text-neutral-400 hover:text-white transition-colors"
                                  title="Edit entry"
                                >
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                                  </svg>
                                </button>
                              )}
                              <button
                                onClick={() => (isIncome ? onDeleteIncome(txn.id) : onDeleteExpense(txn.id))}
                                className="p-1.5 rounded-full hover:bg-white/5 text-neutral-400 hover:text-apple-red transition-colors"
                                title="Delete entry"
                              >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <polyline points="3 6 5 6 21 6" />
                                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                </svg>
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </motion.tbody>
              </table>
            </div>
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center justify-between text-xs text-neutral-400 px-4">
            <span>
              Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
              {Math.min(currentPage * itemsPerPage, processedTransactions.length)} of{' '}
              {processedTransactions.length} items
            </span>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="btn-secondary !py-1.5 !px-3 disabled:opacity-30 disabled:pointer-events-none"
              >
                Previous
              </button>
              <span className="font-semibold text-white">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="btn-secondary !py-1.5 !px-3 disabled:opacity-30 disabled:pointer-events-none"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
