import { Transaction, initialTransactions } from "@/data/mockData";

const STORAGE_KEY = "finance_dashboard_data";

const getStoredTransactions = (): Transaction[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : initialTransactions;
};

const saveTransactions = (txns: Transaction[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(txns));
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  getTransactions: async (): Promise<Transaction[]> => {
    await delay(800);
    return getStoredTransactions();
  },

  addTransaction: async (txn: Omit<Transaction, "id">): Promise<Transaction> => {
    await delay(600);
    const newTxn: Transaction = {
      ...txn,
      id: Math.random().toString(36).substring(2, 10),
    };
    const txns = getStoredTransactions();
    const updated = [newTxn, ...txns];
    saveTransactions(updated);
    return newTxn;
  },

  deleteTransaction: async (id: string): Promise<void> => {
    await delay(400);
    const txns = getStoredTransactions();
    const updated = txns.filter((t) => t.id !== id);
    saveTransactions(updated);
  },

  updateTransaction: async (txn: Transaction): Promise<Transaction> => {
    await delay(500);
    const txns = getStoredTransactions();
    const updated = txns.map((t) => (t.id === txn.id ? txn : t));
    saveTransactions(updated);
    return txn;
  },
};
