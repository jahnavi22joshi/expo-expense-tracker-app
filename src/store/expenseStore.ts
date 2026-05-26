import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Expense = {
    id: string;
    title: string;
    amount: number;
    category: string;
    type: 'income' | 'expense';
};

type ExpenseStore = {
  expenses: Expense[];
  lastUpdatedBackup: Expense | null;

  addExpense: (expense: Expense) => void;
  deleteExpense: (id: string) => void;
  updateExpense: (expense: Expense) => void;

  setBackup: (expense: Expense) => void;
  undoUpdate: () => void;
};

export const useExpenseStore = create<ExpenseStore>()(
  persist(
    (set, get) => ({
      expenses: [],
      lastUpdatedBackup: null,

      addExpense: (expense) =>
        set((state) => ({
          expenses: [...state.expenses, expense],
        })),

      deleteExpense: (id) =>
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== id),
        })),

      updateExpense: (updated) =>
        set((state) => {
          const old = state.expenses.find((e) => e.id === updated.id);

          return {
            expenses: state.expenses.map((e) =>
              e.id === updated.id ? updated : e
            ),
            lastUpdatedBackup: old || null, // 👈 SAVE OLD DATA
          };
        }),

      setBackup: (expense) =>
        set(() => ({
          lastUpdatedBackup: expense,
        })),

      undoUpdate: () =>
        set((state) => {
          if (!state.lastUpdatedBackup) return state;

          return {
            expenses: state.expenses.map((e) =>
              e.id === state.lastUpdatedBackup!.id
                ? state.lastUpdatedBackup!
                : e
            ),
            lastUpdatedBackup: null,
          };
        }),
    }),
    {
      name: 'expense-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);