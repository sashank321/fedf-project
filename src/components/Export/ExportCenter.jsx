import React from 'react';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { CATEGORIES } from '../../utils/constants';

export default function ExportCenter({ expenses, incomes, goals, budgets }) {
  // Trigger file download helper
  const downloadFile = (content, fileName, contentType) => {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // 1. Export as JSON
  const handleExportJSON = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      incomes,
      expenses,
      goals,
      budgets,
    };
    downloadFile(JSON.stringify(data, null, 2), 'financeos_capital_data.json', 'application/json');
  };

  // 2. Export as CSV
  const handleExportCSV = () => {
    // Compile unified transactions
    const txns = [
      ...expenses.map((e) => ({ ...e, type: 'expense' })),
      ...incomes.map((i) => ({ ...i, type: 'income', category: i.type, priority: 'medium', paymentMethod: 'wallet' })),
    ];
    txns.sort((a, b) => new Date(b.date) - new Date(a.date));

    let csvContent = 'Date,Transaction Type,Description,Category,Amount (INR),Payment Method,Importance,Notes\n';
    txns.forEach((t) => {
      const date = formatDate(t.date).replace(/,/g, '');
      const type = t.type;
      const title = t.title.replace(/,/g, '');
      const cat = t.category;
      const amt = t.amount;
      const method = t.paymentMethod || '';
      const priority = t.priority || '';
      const notes = (t.notes || '').replace(/,/g, '');

      csvContent += `"${date}","${type}","${title}","${cat}",${amt},"${method}","${priority}","${notes}"\n`;
    });

    downloadFile(csvContent, 'financeos_ledger.csv', 'text/csv;charset=utf-8;');
  };

  // 3. Export PDF Text Summary (Executive Report)
  const handleExportPDFSummary = () => {
    const totalIncome = incomes.reduce((s, i) => s + i.amount, 0);
    const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
    const netSavings = totalIncome - totalExpenses;
    const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0;

    let summary = `=================================================\n`;
    summary += `       FINANCEOS EXECUTIVE FINANCIAL REPORT      \n`;
    summary += `       Generated: ${new Date().toLocaleString('en-IN')}   \n`;
    summary += `=================================================\n\n`;

    summary += `1. FINANCIAL STANDING SUMMARY\n`;
    summary += `-------------------------------------------------\n`;
    summary += `  Total Capital Inflow:  ${formatCurrency(totalIncome)}\n`;
    summary += `  Total Capital Outflow: ${formatCurrency(totalExpenses)}\n`;
    summary += `  Net Accumulations:     ${formatCurrency(netSavings)}\n`;
    summary += `  Savings Rate:          ${savingsRate.toFixed(1)}%\n\n`;

    summary += `2. ACCUMULATION GOALS PROGRESS\n`;
    summary += `-------------------------------------------------\n`;
    if (goals.length === 0) {
      summary += `  No goals configured.\n`;
    } else {
      goals.forEach((g) => {
        const percent = g.target > 0 ? (g.current / g.target) * 100 : 0;
        summary += `  * [${percent.toFixed(0)}%] ${g.name} (${formatCurrency(g.current)} / ${formatCurrency(g.target)})\n`;
      });
    }
    summary += `\n`;

    summary += `3. MONTHLY BUDGET ALLOCATIONS\n`;
    summary += `-------------------------------------------------\n`;
    if (budgets.length === 0) {
      summary += `  No category budgets configured.\n`;
    } else {
      budgets.forEach((b) => {
        const catInfo = CATEGORIES.find((c) => c.id === b.category) || { label: b.category };
        summary += `  * ${catInfo.label} Budget: Limit: ${formatCurrency(b.limit)}\n`;
      });
    }
    summary += `\n`;

    summary += `=================================================\n`;
    summary += `                 END OF LEDGER SUMMARY           \n`;
    summary += `=================================================\n`;

    downloadFile(summary, 'financeos_financial_report.txt', 'text/plain;charset=utf-8;');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">Export Center</h2>
        <p className="text-sm text-neutral-400">Download complete financial files and generated report summaries</p>
      </div>

      {/* Grid items */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* CSV */}
        <div className="glass-card p-6 flex flex-col justify-between h-52">
          <div>
            <h4 className="text-sm font-semibold text-white tracking-tight">Export Ledger as CSV</h4>
            <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
              Downloads a comma-separated value sheet containing unified logs, categories, amounts, methods, and tags. Fits spreadsheets easily.
            </p>
          </div>
          <button onClick={handleExportCSV} className="btn-secondary flex items-center justify-center gap-2 mt-4 text-xs font-semibold">
            <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            <span>Download CSV</span>
          </button>
        </div>

        {/* JSON */}
        <div className="glass-card p-6 flex flex-col justify-between h-52">
          <div>
            <h4 className="text-sm font-semibold text-white tracking-tight">Backup Workspace as JSON</h4>
            <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
              Export your entire database: including income list, expenses, goals, budgets, and configs. Perfect for backups or imports in other clients.
            </p>
          </div>
          <button onClick={handleExportJSON} className="btn-secondary flex items-center justify-center gap-2 mt-4 text-xs font-semibold">
            <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            <span>Download JSON</span>
          </button>
        </div>

        {/* PDF Executive Report */}
        <div className="glass-card p-6 flex flex-col justify-between h-52">
          <div>
            <h4 className="text-sm font-semibold text-white tracking-tight">Executive Summary Report</h4>
            <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
              Generates an overview report sheet showing balances, totals, goals statuses, and budget allocations formatted as a text sheet file.
            </p>
          </div>
          <button onClick={handleExportPDFSummary} className="btn-secondary flex items-center justify-center gap-2 mt-4 text-xs font-semibold">
            <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            <span>Download Report</span>
          </button>
        </div>
      </div>
    </div>
  );
}
