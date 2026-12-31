
import type { ReactNode } from "react";

import {
  Wallet,
  Gem,
  ArrowDownLeft,
  ArrowUpRight,
  ShieldCheck,
  Layers,
} from "lucide-react";

import {
  useFinance,
  money,
} from "../context/FinanceContext";

import "../styles/crystal-pages.css";
import "../styles/crystal-wallet.css";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Crystal Wallet Workspace
// ==========================================

type WalletPageProps = {
  children: ReactNode;
};

export default function WalletPage({
  children,
}: WalletPageProps) {
  const {
    totals,
    transactions,
  } = useFinance();

  return (
    <div className="crystal-page crystal-wallet-page">

      {/* PAGE INTRODUCTION */}

      <header className="crystal-page-intro">
        <div className="crystal-page-emblem">
          <Wallet size={30} />
        </div>

        <div className="crystal-page-intro-content">
          <span className="crystal-eyebrow">
            PERSONAL WEALTH
          </span>

          <h1>Crystal Wallet</h1>

          <p>
            Explore your financial position,
            understand your cash flow, and
            manage your personal wealth.
          </p>
        </div>

        <div className="crystal-page-tag">
          <Gem size={15} />
          Personal vault
        </div>
      </header>

      {/* WALLET OVERVIEW */}

      <section className="crystal-wallet-overview">

        <div className="crystal-wallet-balance">

          <span className="crystal-eyebrow">
            RECORDED WALLET BALANCE
          </span>

          <strong
            className={
              totals.balance >= 0
                ? "wallet-balance-positive"
                : "wallet-balance-negative"
            }
          >
            {money(totals.balance)}
          </strong>

          <div className="crystal-wallet-status">
            <Layers size={15} />

            {transactions.length} recorded transactions
          </div>

        </div>

        <div
          className="crystal-wallet-emblem"
          aria-hidden="true"
        >
          <div className="crystal-wallet-facet" />
          <div className="crystal-wallet-facet-inner" />

          <Gem size={54} strokeWidth={1.2} />
        </div>

      </section>

      {/* CASH FLOW SUMMARY */}

      <section className="crystal-wallet-summary">

        <article className="crystal-wallet-stat">

          <ArrowDownLeft size={25} />

          <span>Total recorded income</span>

          <strong className="wallet-balance-positive">
            {money(totals.income)}
          </strong>

        </article>

        <article className="crystal-wallet-stat">

          <ArrowUpRight size={25} />

          <span>Total recorded expenses</span>

          <strong className="wallet-expense">
            {money(totals.expenses)}
          </strong>

        </article>

      </section>

      {/* EXISTING WALLET FEATURES */}

      <section className="crystal-page-section">

        <div className="crystal-section-heading">
          <Wallet size={20} />

          <div>
            <h2>Your personal wallet</h2>

            <p>
              Manage and explore your recorded
              financial activity.
            </p>
          </div>
        </div>

        {children}

      </section>

      {/* TRANSPARENCY */}

      <footer className="crystal-page-footer">
        <ShieldCheck size={18} />

        <p>
          Your wallet balance is calculated from
          recorded income and expenses. It does
          not represent a verified bank balance
          or connected blockchain wallet.
        </p>
      </footer>

    </div>
  );
}
