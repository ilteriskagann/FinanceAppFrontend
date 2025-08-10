import { Transaction, BudgetItem, FutureTransaction } from '../types/finance';

export const mockTransactions: Transaction[] = [
  { id: '1', amount: 5000, category: 'Salary', description: 'Monthly salary', date: '2024-01-15', type: 'income' },
  { id: '2', amount: 1200, category: 'Rent', description: 'Monthly rent payment', date: '2024-01-01', type: 'expense' },
  { id: '3', amount: 800, category: 'Freelance', description: 'Web design project', date: '2024-01-10', type: 'income' },
  { id: '4', amount: 250, category: 'Groceries', description: 'Weekly groceries', date: '2024-01-08', type: 'expense' },
  { id: '5', amount: 150, category: 'Utilities', description: 'Electricity bill', date: '2024-01-05', type: 'expense' },
  { id: '6', amount: 300, category: 'Entertainment', description: 'Dining and movies', date: '2024-01-12', type: 'expense' },
  { id: '7', amount: 500, category: 'Investment', description: 'Stock dividend', date: '2024-01-20', type: 'income' },
  { id: '8', amount: 80, category: 'Transportation', description: 'Gas and parking', date: '2024-01-18', type: 'expense' },
];

export const mockBudgetItems: BudgetItem[] = [
  { id: '1', category: 'Housing', allocated: 1500, spent: 1200, color: '#3B82F6' },
  { id: '2', category: 'Food', allocated: 600, spent: 450, color: '#10B981' },
  { id: '3', category: 'Transportation', allocated: 300, spent: 280, color: '#F59E0B' },
  { id: '4', category: 'Entertainment', allocated: 400, spent: 350, color: '#EF4444' },
  { id: '5', category: 'Utilities', allocated: 200, spent: 150, color: '#8B5CF6' },
  { id: '6', category: 'Healthcare', allocated: 250, spent: 120, color: '#F97316' },
];

export const mockFutureTransactions: FutureTransaction[] = [
  { id: '1', amount: 5000, category: 'Salary', description: 'Monthly salary', scheduledDate: '2024-02-15', type: 'income', recurring: 'monthly' },
  { id: '2', amount: 1200, category: 'Rent', description: 'Monthly rent payment', scheduledDate: '2024-02-01', type: 'expense', recurring: 'monthly' },
  { id: '3', amount: 2000, category: 'Bonus', description: 'Performance bonus', scheduledDate: '2024-03-15', type: 'income' },
  { id: '4', amount: 500, category: 'Insurance', description: 'Car insurance', scheduledDate: '2024-02-10', type: 'expense' },
];

export const monthlyData = [
  { month: 'Sep', income: 4500, expenses: 3200 },
  { month: 'Oct', income: 5200, expenses: 3800 },
  { month: 'Nov', income: 4800, expenses: 3500 },
  { month: 'Dec', income: 6000, expenses: 4200 },
  { month: 'Jan', income: 5800, expenses: 3900 },
];

export const expenseByCategory = [
  { name: 'Housing', value: 1200, color: '#3B82F6' },
  { name: 'Food', value: 450, color: '#10B981' },
  { name: 'Transportation', value: 280, color: '#F59E0B' },
  { name: 'Entertainment', value: 350, color: '#EF4444' },
  { name: 'Utilities', value: 150, color: '#8B5CF6' },
  { name: 'Healthcare', value: 120, color: '#F97316' },
];