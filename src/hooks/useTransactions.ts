import { useState, useCallback } from 'react';
import { Transaction } from '../types/finance';
import { mockTransactions } from '../data/mockData';

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);

  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  }, []);

  const updateTransaction = useCallback((id: string, updates: Partial<Transaction>) => {
    setTransactions(prev => 
      prev.map(transaction => 
        transaction.id === id ? { ...transaction, ...updates } : transaction
      )
    );
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(transaction => transaction.id !== id));
  }, []);

  return {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  };
}