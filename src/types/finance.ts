export interface Transaction {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  type: "income" | "expense";
}

export interface BudgetItem {
  id: string;
  category: string;
  allocated: number;
  spent: number;
  color: string;
}

export interface FutureTransaction {
  id: string;
  amount: number;
  category: string;
  description: string;
  scheduledDate: string;
  type: "income" | "expense";
  recurring?: "monthly" | "weekly" | "yearly";
}

export interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  netBalance: number;
  monthlyGrowth: number;
  savingsRate: number;
}
