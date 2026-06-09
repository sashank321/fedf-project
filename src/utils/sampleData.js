/**
 * Realistic sample data for demo purposes
 */

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

function randomId() {
  return Date.now() + Math.floor(Math.random() * 100000);
}

export const sampleIncomes = [
  { id: randomId(), type: 'salary', title: 'Monthly Salary', amount: 85000, date: daysAgo(2), notes: 'June salary credited' },
  { id: randomId(), type: 'freelance', title: 'UI Design Project', amount: 25000, date: daysAgo(8), notes: 'Logo & branding for startup' },
  { id: randomId(), type: 'salary', title: 'Monthly Salary', amount: 85000, date: daysAgo(32), notes: 'May salary' },
  { id: randomId(), type: 'freelance', title: 'Web Development', amount: 18000, date: daysAgo(20), notes: 'Landing page project' },
  { id: randomId(), type: 'investments', title: 'Dividend Income', amount: 3500, date: daysAgo(15), notes: 'Quarterly dividends' },
  { id: randomId(), type: 'salary', title: 'Monthly Salary', amount: 85000, date: daysAgo(62), notes: 'April salary' },
  { id: randomId(), type: 'business', title: 'Consulting Fee', amount: 15000, date: daysAgo(45), notes: 'Tech consulting' },
  { id: randomId(), type: 'salary', title: 'Monthly Salary', amount: 85000, date: daysAgo(92), notes: 'March salary' },
  { id: randomId(), type: 'freelance', title: 'Mobile App Design', amount: 30000, date: daysAgo(75), notes: 'App UI/UX design' },
  { id: randomId(), type: 'salary', title: 'Monthly Salary', amount: 82000, date: daysAgo(122), notes: 'February salary' },
  { id: randomId(), type: 'salary', title: 'Monthly Salary', amount: 82000, date: daysAgo(152), notes: 'January salary' },
];

export const sampleExpenses = [
  // Recent expenses (this month)
  { id: randomId(), title: 'Grocery Shopping', amount: 3200, category: 'food', date: daysAgo(0), notes: 'Weekly groceries from BigBasket', priority: 'medium', paymentMethod: 'upi' },
  { id: randomId(), title: 'Netflix Subscription', amount: 649, category: 'subscriptions', date: daysAgo(1), notes: 'Monthly premium plan', priority: 'low', paymentMethod: 'credit_card' },
  { id: randomId(), title: 'Uber Rides', amount: 1250, category: 'travel', date: daysAgo(2), notes: 'Office commute', priority: 'medium', paymentMethod: 'upi' },
  { id: randomId(), title: 'Electricity Bill', amount: 2800, category: 'bills', date: daysAgo(3), notes: 'Monthly electricity', priority: 'high', paymentMethod: 'net_banking' },
  { id: randomId(), title: 'Gym Membership', amount: 2500, category: 'health', date: daysAgo(4), notes: 'Monthly gym fees', priority: 'low', paymentMethod: 'upi' },
  { id: randomId(), title: 'Zara Shopping', amount: 4500, category: 'shopping', date: daysAgo(5), notes: 'New clothes for office', priority: 'low', paymentMethod: 'credit_card' },
  { id: randomId(), title: 'Coursera Course', amount: 3200, category: 'education', date: daysAgo(6), notes: 'Machine Learning specialization', priority: 'medium', paymentMethod: 'credit_card' },
  { id: randomId(), title: 'Dinner at Restaurant', amount: 2100, category: 'food', date: daysAgo(7), notes: 'Family dinner', priority: 'low', paymentMethod: 'credit_card' },
  { id: randomId(), title: 'Spotify Premium', amount: 119, category: 'subscriptions', date: daysAgo(8), notes: 'Monthly music subscription', priority: 'low', paymentMethod: 'upi' },

  // Last month
  { id: randomId(), title: 'Internet Bill', amount: 1200, category: 'bills', date: daysAgo(12), notes: 'Broadband recharge', priority: 'high', paymentMethod: 'upi' },
  { id: randomId(), title: 'Movie Tickets', amount: 800, category: 'entertainment', date: daysAgo(15), notes: 'Weekend movie', priority: 'low', paymentMethod: 'upi' },
  { id: randomId(), title: 'Mutual Fund SIP', amount: 10000, category: 'investments', date: daysAgo(18), notes: 'Monthly SIP investment', priority: 'high', paymentMethod: 'net_banking' },
  { id: randomId(), title: 'Medicines', amount: 650, category: 'health', date: daysAgo(20), notes: 'Monthly prescriptions', priority: 'high', paymentMethod: 'cash' },
  { id: randomId(), title: 'Swiggy Orders', amount: 3800, category: 'food', date: daysAgo(22), notes: 'Food delivery orders', priority: 'medium', paymentMethod: 'upi' },
  { id: randomId(), title: 'Metro Card Recharge', amount: 500, category: 'travel', date: daysAgo(25), notes: 'Monthly recharge', priority: 'medium', paymentMethod: 'upi' },
  { id: randomId(), title: 'Phone Bill', amount: 599, category: 'bills', date: daysAgo(28), notes: 'Jio postpaid', priority: 'medium', paymentMethod: 'upi' },

  // 2 months ago
  { id: randomId(), title: 'Amazon Shopping', amount: 6500, category: 'shopping', date: daysAgo(35), notes: 'Electronics & household', priority: 'medium', paymentMethod: 'credit_card' },
  { id: randomId(), title: 'Grocery Shopping', amount: 4100, category: 'food', date: daysAgo(38), notes: 'Monthly bulk purchase', priority: 'medium', paymentMethod: 'debit_card' },
  { id: randomId(), title: 'Weekend Trip', amount: 8500, category: 'travel', date: daysAgo(40), notes: 'Trip to Pondicherry', priority: 'low', paymentMethod: 'credit_card' },
  { id: randomId(), title: 'Electricity Bill', amount: 3100, category: 'bills', date: daysAgo(42), notes: 'Monthly electricity', priority: 'high', paymentMethod: 'net_banking' },
  { id: randomId(), title: 'Concert Tickets', amount: 3000, category: 'entertainment', date: daysAgo(45), notes: 'Live music event', priority: 'low', paymentMethod: 'upi' },
  { id: randomId(), title: 'Mutual Fund SIP', amount: 10000, category: 'investments', date: daysAgo(48), notes: 'Monthly SIP', priority: 'high', paymentMethod: 'net_banking' },
  { id: randomId(), title: 'Udemy Courses', amount: 1800, category: 'education', date: daysAgo(50), notes: 'React & Node.js courses', priority: 'medium', paymentMethod: 'credit_card' },

  // 3 months ago
  { id: randomId(), title: 'Rent', amount: 15000, category: 'bills', date: daysAgo(60), notes: 'Monthly rent', priority: 'high', paymentMethod: 'net_banking' },
  { id: randomId(), title: 'Grocery Shopping', amount: 3600, category: 'food', date: daysAgo(65), notes: 'Bi-weekly groceries', priority: 'medium', paymentMethod: 'upi' },
  { id: randomId(), title: 'Nike Shoes', amount: 5200, category: 'shopping', date: daysAgo(68), notes: 'Running shoes', priority: 'low', paymentMethod: 'credit_card' },
  { id: randomId(), title: 'Doctor Visit', amount: 1500, category: 'health', date: daysAgo(72), notes: 'Annual checkup', priority: 'high', paymentMethod: 'cash' },
  { id: randomId(), title: 'Mutual Fund SIP', amount: 10000, category: 'investments', date: daysAgo(78), notes: 'Monthly SIP', priority: 'high', paymentMethod: 'net_banking' },

  // 4 months ago
  { id: randomId(), title: 'Rent', amount: 15000, category: 'bills', date: daysAgo(90), notes: 'Monthly rent', priority: 'high', paymentMethod: 'net_banking' },
  { id: randomId(), title: 'Flight Tickets', amount: 12000, category: 'travel', date: daysAgo(95), notes: 'Trip to Delhi', priority: 'medium', paymentMethod: 'credit_card' },
  { id: randomId(), title: 'Grocery Shopping', amount: 3400, category: 'food', date: daysAgo(98), notes: 'Monthly groceries', priority: 'medium', paymentMethod: 'upi' },
  { id: randomId(), title: 'Mutual Fund SIP', amount: 10000, category: 'investments', date: daysAgo(108), notes: 'Monthly SIP', priority: 'high', paymentMethod: 'net_banking' },

  // 5 months ago
  { id: randomId(), title: 'Rent', amount: 15000, category: 'bills', date: daysAgo(120), notes: 'Monthly rent', priority: 'high', paymentMethod: 'net_banking' },
  { id: randomId(), title: 'Grocery Shopping', amount: 3800, category: 'food', date: daysAgo(125), notes: 'Monthly groceries', priority: 'medium', paymentMethod: 'upi' },
  { id: randomId(), title: 'Mutual Fund SIP', amount: 10000, category: 'investments', date: daysAgo(138), notes: 'Monthly SIP', priority: 'high', paymentMethod: 'net_banking' },
];

export const sampleGoals = [
  { id: randomId(), name: 'MacBook Pro', target: 200000, current: 145000, icon: '💻', color: '#3B82F6', deadline: '2024-12-31' },
  { id: randomId(), name: 'Vacation Fund', target: 100000, current: 62000, icon: '🏖️', color: '#10B981', deadline: '2024-09-30' },
  { id: randomId(), name: 'Car Down Payment', target: 800000, current: 320000, icon: '🚗', color: '#F59E0B', deadline: '2025-06-30' },
  { id: randomId(), name: 'Emergency Fund', target: 500000, current: 325000, icon: '🛡️', color: '#8B5CF6', deadline: '2025-03-31' },
];

export const sampleBudgets = [
  { id: randomId(), category: 'food', limit: 12000 },
  { id: randomId(), category: 'travel', limit: 5000 },
  { id: randomId(), category: 'shopping', limit: 8000 },
  { id: randomId(), category: 'bills', limit: 20000 },
  { id: randomId(), category: 'entertainment', limit: 3000 },
  { id: randomId(), category: 'subscriptions', limit: 1500 },
  { id: randomId(), category: 'health', limit: 5000 },
  { id: randomId(), category: 'education', limit: 5000 },
];
