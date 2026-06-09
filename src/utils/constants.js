// Category definitions with icons, colors, and Tailwind classes
export const CATEGORIES = [
  { id: 'food', label: 'Food', icon: '🍕', color: '#F59E0B', bgClass: 'bg-amber-500/10', textClass: 'text-amber-400' },
  { id: 'travel', label: 'Travel', icon: '✈️', color: '#3B82F6', bgClass: 'bg-blue-500/10', textClass: 'text-blue-400' },
  { id: 'shopping', label: 'Shopping', icon: '🛍️', color: '#EC4899', bgClass: 'bg-pink-500/10', textClass: 'text-pink-400' },
  { id: 'bills', label: 'Bills', icon: '📄', color: '#EF4444', bgClass: 'bg-red-500/10', textClass: 'text-red-400' },
  { id: 'health', label: 'Health', icon: '🏥', color: '#10B981', bgClass: 'bg-emerald-500/10', textClass: 'text-emerald-400' },
  { id: 'education', label: 'Education', icon: '📚', color: '#8B5CF6', bgClass: 'bg-violet-500/10', textClass: 'text-violet-400' },
  { id: 'entertainment', label: 'Entertainment', icon: '🎬', color: '#06B6D4', bgClass: 'bg-cyan-500/10', textClass: 'text-cyan-400' },
  { id: 'investments', label: 'Investments', icon: '📈', color: '#10B981', bgClass: 'bg-green-500/10', textClass: 'text-green-400' },
  { id: 'subscriptions', label: 'Subscriptions', icon: '🔄', color: '#A855F7', bgClass: 'bg-purple-500/10', textClass: 'text-purple-400' },
  { id: 'other', label: 'Other', icon: '📦', color: '#6B7280', bgClass: 'bg-gray-500/10', textClass: 'text-gray-400' },
];

export const INCOME_TYPES = [
  { id: 'salary', label: 'Salary', icon: '💼' },
  { id: 'freelance', label: 'Freelance', icon: '💻' },
  { id: 'business', label: 'Business', icon: '🏢' },
  { id: 'investments', label: 'Investments', icon: '📈' },
  { id: 'other', label: 'Other', icon: '💰' },
];

export const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI' },
  { id: 'cash', label: 'Cash' },
  { id: 'credit_card', label: 'Credit Card' },
  { id: 'debit_card', label: 'Debit Card' },
  { id: 'net_banking', label: 'Net Banking' },
  { id: 'wallet', label: 'Wallet' },
];

export const PRIORITY_LEVELS = [
  { id: 'low', label: 'Low', color: '#10B981' },
  { id: 'medium', label: 'Medium', color: '#F59E0B' },
  { id: 'high', label: 'High', color: '#EF4444' },
];

export const TIME_PERIODS = [
  { id: 'day', label: 'Today' },
  { id: 'week', label: 'This Week' },
  { id: 'month', label: 'This Month' },
  { id: 'year', label: 'This Year' },
  { id: 'all', label: 'All Time' },
];

export const STORAGE_KEYS = {
  EXPENSES: 'financeos_expenses',
  INCOMES: 'financeos_incomes',
  GOALS: 'financeos_goals',
  BUDGETS: 'financeos_budgets',
  THEME: 'financeos_theme',
  SETTINGS: 'financeos_settings',
  ACTIVITY: 'financeos_activity',
};

export const CHART_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444', '#06B6D4', '#EC4899', '#A855F7', '#F97316', '#6B7280'];

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
