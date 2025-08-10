import { useState, useCallback } from 'react';
import { BudgetItem } from '../types/finance';
import { mockBudgetItems } from '../data/mockData';

export function useBudget() {
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>(mockBudgetItems);

  const addBudgetItem = useCallback((budgetItem: Omit<BudgetItem, 'id' | 'spent'>) => {
    const newBudgetItem: BudgetItem = {
      ...budgetItem,
      id: Date.now().toString(),
      spent: 0,
    };
    setBudgetItems(prev => [...prev, newBudgetItem]);
  }, []);

  const updateBudgetItem = useCallback((id: string, updates: Partial<BudgetItem>) => {
    setBudgetItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, ...updates } : item
      )
    );
  }, []);

  const deleteBudgetItem = useCallback((id: string) => {
    setBudgetItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const updateSpentAmounts = useCallback((categorySpending: Record<string, number>) => {
    setBudgetItems(prev => 
      prev.map(item => ({
        ...item,
        spent: categorySpending[item.category] || 0
      }))
    );
  }, []);

  return {
    budgetItems,
    addBudgetItem,
    updateBudgetItem,
    deleteBudgetItem,
    updateSpentAmounts,
  };
}