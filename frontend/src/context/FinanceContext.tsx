
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";

import type {
  EditableTransaction,
} from "../components/AddTransactionModal";

import type {
  SavingsGoal,
} from "../components/SavingsGoalModal";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Shared Financial Engine
// ==========================================

export type Transaction = EditableTransaction;

export type ContributionType =
  | "deposit"
  | "withdrawal";

export type Contribution = {
  id: string;
  goalId: string;
  amount: number;
  type: ContributionType;
  createdAt: string;
};

export type FinancialTotals = {
  income: number;
  expenses: number;
  balance: number;
  surplus: number;
};

// ==========================================
// EXISTING STORAGE KEYS
// Do not rename these keys.
// ==========================================

const TRANSACTION_KEY =
  "budgetbuddy-transactions";

const GOAL_KEY =
  "budgetbuddy-savings-goals";

const CONTRIBUTION_KEY =
  "budgetbuddy-goal-contributions";

// ==========================================
// CATEGORY BUDGETS
// ==========================================

export const CATEGORY_BUDGETS: Record<
  string,
  number
> = {
  Food: 550,
  Transportation: 400,
  Entertainment: 300,
  Housing: 1200,
  Utilities: 350,
  Shopping: 300,
  Healthcare: 250,
  Education: 400,
  Savings: 500,
  Other: 250,
};

// ==========================================
// EXISTING DEFAULT TRANSACTIONS
// ==========================================

const DEFAULT_TRANSACTIONS: Transaction[] = [
  {
    id: 1,
    name: "Part-time income",
    category: "Income",
    date: "2026-07-01",
    amount: 650,
    type: "income",
  },
  {
    id: 2,
    name: "Groceries",
    category: "Food",
    date: "2026-07-02",
    amount: 86,
    type: "expense",
  },
  {
    id: 3,
    name: "Gas",
    category: "Transportation",
    date: "2026-07-03",
    amount: 55,
    type: "expense",
  },
];

// ==========================================
// FINANCIAL UTILITIES
// ==========================================

export function money(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export function percent(
  value: number,
  total: number,
) {
  return total > 0
    ? (value / total) * 100
    : 0;
}

export function dateLabel(value: string) {
  const date = new Date(
    /^\d{4}-\d{2}-\d{2}$/.test(value)
      ? `${value}T00:00:00`
      : value,
  );

  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
}

export function dateTime(value: string) {
  const time = new Date(value).getTime();

  return Number.isFinite(time)
    ? time
    : 0;
}

export function newId() {
  return crypto.randomUUID();
}

export function getMonthKey(value: string) {
  return value.slice(0, 7);
}

// ==========================================
// STORAGE VALIDATION
// ==========================================

function validTransactions(
  value: unknown,
): value is Transaction[] {
  return (
    Array.isArray(value) &&
    value.every((item) => {
      if (!item || typeof item !== "object") {
        return false;
      }

      const t = item as Partial<Transaction>;

      return (
        typeof t.id === "number" &&
        typeof t.name === "string" &&
        typeof t.category === "string" &&
        typeof t.date === "string" &&
        typeof t.amount === "number" &&
        Number.isFinite(t.amount) &&
        t.amount > 0 &&
        (
          t.type === "income" ||
          t.type === "expense"
        )
      );
    })
  );
}

function validGoals(
  value: unknown,
): value is SavingsGoal[] {
  return (
    Array.isArray(value) &&
    value.every((item) => {
      if (!item || typeof item !== "object") {
        return false;
      }

      const g = item as Partial<SavingsGoal>;

      return (
        typeof g.id === "string" &&
        typeof g.name === "string" &&
        typeof g.targetAmount === "number" &&
        Number.isFinite(g.targetAmount) &&
        g.targetAmount > 0 &&
        typeof g.savedAmount === "number" &&
        Number.isFinite(g.savedAmount) &&
        g.savedAmount >= 0 &&
        typeof g.deadline === "string" &&
        typeof g.createdAt === "string"
      );
    })
  );
}

function validContributions(
  value: unknown,
): value is Contribution[] {
  return (
    Array.isArray(value) &&
    value.every((item) => {
      if (!item || typeof item !== "object") {
        return false;
      }

      const c = item as Partial<Contribution>;

      return (
        typeof c.id === "string" &&
        typeof c.goalId === "string" &&
        typeof c.amount === "number" &&
        Number.isFinite(c.amount) &&
        c.amount > 0 &&
        (
          c.type === "deposit" ||
          c.type === "withdrawal"
        ) &&
        typeof c.createdAt === "string"
      );
    })
  );
}

// ==========================================
// SAFE STORAGE LOADING
// ==========================================

function readSaved<T>(
  key: string,
  fallback: T,
  validate: (value: unknown) => value is T,
): T {
  try {
    const raw = localStorage.getItem(key);

    if (raw === null) {
      return fallback;
    }

    const value: unknown = JSON.parse(raw);

    return validate(value)
      ? value
      : fallback;
  } catch {
    return fallback;
  }
}

// ==========================================
// CONTEXT INTERFACE
// ==========================================

type FinanceContextValue = {
  transactions: Transaction[];

  setTransactions: Dispatch<
    SetStateAction<Transaction[]>
  >;

  goals: SavingsGoal[];

  setGoals: Dispatch<
    SetStateAction<SavingsGoal[]>
  >;

  contributions: Contribution[];

  setContributions: Dispatch<
    SetStateAction<Contribution[]>
  >;

  totals: FinancialTotals;

  totalGoalSavings: number;
};

// ==========================================
// CREATE CONTEXT
// ==========================================

const FinanceContext =
  createContext<FinanceContextValue | null>(
    null,
  );

// ==========================================
// FINANCIAL PROVIDER
// ==========================================

export function FinanceProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [transactions, setTransactions] =
    useState<Transaction[]>(() =>
      readSaved(
        TRANSACTION_KEY,
        DEFAULT_TRANSACTIONS,
        validTransactions,
      ),
    );

  const [goals, setGoals] =
    useState<SavingsGoal[]>(() =>
      readSaved(
        GOAL_KEY,
        [],
        validGoals,
      ),
    );

  const [contributions, setContributions] =
    useState<Contribution[]>(() =>
      readSaved(
        CONTRIBUTION_KEY,
        [],
        validContributions,
      ),
    );

  // ========================================
  // PERSIST TRANSACTIONS
  // ========================================

  useEffect(() => {
    localStorage.setItem(
      TRANSACTION_KEY,
      JSON.stringify(transactions),
    );
  }, [transactions]);

  // ========================================
  // PERSIST SAVINGS GOALS
  // ========================================

  useEffect(() => {
    localStorage.setItem(
      GOAL_KEY,
      JSON.stringify(goals),
    );
  }, [goals]);

  // ========================================
  // PERSIST CONTRIBUTION HISTORY
  // ========================================

  useEffect(() => {
    localStorage.setItem(
      CONTRIBUTION_KEY,
      JSON.stringify(contributions),
    );
  }, [contributions]);

  // ========================================
  // FINANCIAL TOTALS
  // ========================================

  const totals = useMemo<FinancialTotals>(
    () => {
      const income = transactions.reduce(
        (sum, transaction) =>
          sum +
          (
            transaction.type === "income"
              ? transaction.amount
              : 0
          ),
        0,
      );

      const expenses = transactions.reduce(
        (sum, transaction) =>
          sum +
          (
            transaction.type === "expense"
              ? transaction.amount
              : 0
          ),
        0,
      );

      return {
        income,
        expenses,
        balance: income - expenses,
        surplus: income - expenses,
      };
    },
    [transactions],
  );

  // ========================================
  // TOTAL RECORDED GOAL SAVINGS
  // ========================================

  const totalGoalSavings = useMemo(
    () =>
      goals.reduce(
        (sum, goal) =>
          sum + goal.savedAmount,
        0,
      ),
    [goals],
  );

  // ========================================
  // SHARED CONTEXT VALUE
  // ========================================

  const value = useMemo<FinanceContextValue>(
    () => ({
      transactions,
      setTransactions,
      goals,
      setGoals,
      contributions,
      setContributions,
      totals,
      totalGoalSavings,
    }),
    [
      transactions,
      goals,
      contributions,
      totals,
      totalGoalSavings,
    ],
  );

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
}

// ==========================================
// CUSTOM FINANCIAL HOOK
// ==========================================

export function useFinance() {
  const context = useContext(FinanceContext);

  if (!context) {
    throw new Error(
      "useFinance must be used inside FinanceProvider.",
    );
  }

  return context;
}
