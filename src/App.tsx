import React, { useState } from 'react';
import { useTransactions } from './hooks/useTransactions';
import { useBudget } from './hooks/useBudget';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import IncomeOutcome from './components/IncomeOutcome';
import Expenses from './components/Expenses';
import Budget from './components/Budget';
import FuturePlanning from './components/FuturePlanning';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const transactionHooks = useTransactions();
  const budgetHooks = useBudget();

  // Update budget spent amounts when transactions change
  React.useEffect(() => {
    const categorySpending = transactionHooks.transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<string, number>);
    
    budgetHooks.updateSpentAmounts(categorySpending);
  }, [transactionHooks.transactions, budgetHooks.updateSpentAmounts]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard transactions={transactionHooks.transactions} budgetItems={budgetHooks.budgetItems} />;
      case 'income':
        return <IncomeOutcome {...transactionHooks} />;
      case 'expenses':
        return <Expenses transactions={transactionHooks.transactions} />;
      case 'budget':
        return <Budget transactions={transactionHooks.transactions} {...budgetHooks} />;
      case 'future':
        return <FuturePlanning />;
      default:
        return <Dashboard transactions={transactionHooks.transactions} budgetItems={budgetHooks.budgetItems} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;