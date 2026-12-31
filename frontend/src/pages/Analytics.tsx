import type { ReactNode } from "react";

import {
  BarChart3,
  TrendingUp,
  Wallet,
  PieChart,
  Info,
} from "lucide-react";

import {
  useFinance,
  money,
} from "../context/FinanceContext";

import "../styles/crystal-pages.css";
import "../styles/crystal-analytics.css";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Financial Analytics Workspace
// ==========================================

type AnalyticsProps = {
  children: ReactNode;
};

export default function Analytics({
  children,
}: AnalyticsProps) {
  const { totals } = useFinance();

  return (
    <div className="crystal-page crystal-analytics-page">

      {/* PAGE INTRODUCTION */}

      <header className="crystal-page-intro">
        <div className="crystal-page-emblem">
          <BarChart3 size={30} />
        </div>

        <div className="crystal-page-intro-content">
          <span className="crystal-eyebrow">
            FINANCIAL PERSPECTIVE
          </span>

          <h1>Analytics</h1>

          <p>
            Discover the patterns behind your
            finances and understand where
            your money goes.
          </p>
        </div>

        <div className="crystal-page-tag">
          <PieChart size={15} />
          Analytics workspace
        </div>
      </header>

      {/* FINANCIAL SUMMARY */}

      <section className="crystal-analytics-summary">

        <article className="crystal-analytics-card">
          <TrendingUp size={23} />

          <span>Total recorded income</span>

          <strong className="crystal-positive">
            {money(totals.income)}
          </strong>
        </article>

        <article className="crystal-analytics-card">
          <Wallet size={23} />

          <span>Total recorded expenses</span>

          <strong className="crystal-expense">
            {money(totals.expenses)}
          </strong>
        </article>

        <article className="crystal-analytics-card">
          <BarChart3 size={23} />

          <span>Net cash flow</span>

          <strong
            className={
              totals.balance >= 0
                ? "crystal-positive"
                : "crystal-negative"
            }
          >
            {money(totals.balance)}
          </strong>
        </article>

      </section>

      {/* EXISTING CHARTS AND BUDGETS */}

      <div className="crystal-analytics-content">
        {children}
      </div>

      {/* INFORMATION */}

      <footer className="crystal-page-footer">
        <Info size={16} />

        <p>
          Analytics are calculated from your
          recorded financial transactions.
          Summary totals include all recorded
          transactions, while chart controls
          determine the displayed chart period.
        </p>
      </footer>

    </div>
  );
}