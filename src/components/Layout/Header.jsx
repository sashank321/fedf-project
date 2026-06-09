import React from 'react';
import { getCurrentDate } from '../../utils/formatters';

export default function Header({ onSearch, searchTerm, isDarkMode, onToggleTheme }) {
  return (
    <header className="glass-nav sticky top-0 w-full z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        {/* Left: Brand Identity */}
        <div className="flex flex-col">
          <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <span>FinanceOS</span>
            <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-apple-blue/10 text-apple-blue tracking-wider border border-apple-blue/15">
              Intelligence
            </span>
          </h1>
          <p className="text-xs text-neutral-400 font-normal mt-0.5 hidden sm:block">
            Track spending, savings and financial growth
          </p>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-6">
          {/* Live Search */}
          <div className="relative max-w-xs hidden md:block">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search everything..."
              value={searchTerm}
              onChange={(e) => onSearch(e.target.value)}
              className="glass-input !py-2 !pl-9 !pr-4 !rounded-full w-56 text-sm"
            />
          </div>

          {/* Current Date */}
          <div className="text-xs text-neutral-400 font-medium hidden lg:block border-r border-white/10 dark:border-white/10 light-mode:border-black/10 pr-6 mr-1">
            {getCurrentDate()}
          </div>

          {/* Controls Group */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              onClick={onToggleTheme}
              className="p-2.5 rounded-full glass-card border-none hover:bg-white/5 active:scale-95 text-white"
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            {/* Profile Avatar */}
            <div className="w-9 h-9 rounded-full bg-apple-blue/10 border border-apple-blue/20 flex items-center justify-center text-xs font-semibold text-apple-blue select-none cursor-pointer hover:bg-apple-blue/20 transition-all duration-300">
              SA
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
