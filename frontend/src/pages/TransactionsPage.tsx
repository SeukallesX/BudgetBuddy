
import type { ReactNode } from "react";

import {
  ReceiptText,
  ArrowDownLeft,
  ArrowUpRight,
  Layers,
  Activity,
  Info,
} from "lucide-react";

import {
  useFinance,
  money,
} from "../context/FinanceContext";

import "../styles/crystal-pages.css";
import "../styles/crystal-transactions.css";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Crystal Ledger Workspace
// ==========================================

type TransactionsPageProps = {
  children: ReactNode;
};

export default function TransactionsPage({
  children,
}: TransactionsPageProps) {
  const { transactions, totals } = useFinance();

  const incomeCount = transactions.filter(
    (transaction) => transaction.type === "income",
  ).length;

  const expenseCount = transactions.filter(
    (transaction) => transaction.type === "expense",
  ).length;

  return (
    <div className="crystal-page crystal-transactions-page">

      {/* PAGE INTRODUCTION */}

      <header className="crystal-page-intro">
        <div className="crystal-page-emblem">
          <ReceiptText size={30} />
        </div>

        <div className="crystal-page-intro-content">
          <span className="crystal-eyebrow">
            FINANCIAL ACTIVITY
          </span>

          <h1>Crystal Ledger</h1>

          <p>
            Every transaction tells a story.
            Explore, organize, and understand
            your financial activity.
          </p>
        </div>

        <div className="crystal-page-tag">
          <Activity size={15} />
          Transaction workspace
        </div>
      </header>

      {/* TRANSACTION SUMMARY */}

      <section className="crystal-ledger-summary">

        <article className="crystal-ledger-card income">
          <div className="crystal-ledger-icon">
            <ArrowDownLeft size={24} />
          </div>

          <span>Total recorded income</span>

          <strong>
            {money(totals.income)}
          </strong>

          <small>
            {incomeCount} income transactions
          </small>
        </article>

        <article className="crystal-ledger-card expense">
          <div className="crystal-ledger-icon">
            <ArrowUpRight size={24} />
          </div>

          <span>Total recorded expenses</span>

          <strong>
            {money(totals.expenses)}
          </strong>

          <small>
            {expenseCount} expense transactions
          </small>
        </article>

        <article className="crystal-ledger-card records">
          <div className="crystal-ledger-icon">
            <Layers size={24} />
          </div>

          <span>Transaction records</span>

          <strong>
            {transactions.length}
          </strong>

          <small>
            All recorded activity
          </small>
        </article>

      </section>

      {/* EXISTING TRANSACTIONS AND ACTIVITY */}

      <div className="crystal-ledger-content">
        {children}
      </div>

      {/* INFORMATION */}

      <footer className="crystal-page-footer">
        <Info size={16} />

        <p>
          Your ledger reflects locally recorded
          transactions. Summary totals include
          all records, regardless of the selected
          search or filter.
        </p>
      </footer>

    </div>
  );
}
