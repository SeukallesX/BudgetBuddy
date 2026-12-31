
import {
  ShieldCheck,
  Activity,
  HeartPulse,
  Info,
} from "lucide-react";

import {
  useFinance,
  CATEGORY_BUDGETS,
} from "../context/FinanceContext";

import FinancialHealth from "../components/FinancialHealth";

import "../styles/holo-health.css";
import "../styles/crystal-pages.css";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Financial Health Workspace
// ==========================================

export default function FinancialHealthPage() {
  const { transactions } = useFinance();

  return (
    <div className="crystal-page crystal-health-page">

      {/* PAGE INTRODUCTION */}

      <header className="crystal-page-intro">
        <div className="crystal-page-emblem">
          <ShieldCheck size={30} />
        </div>

        <div className="crystal-page-intro-content">
          <span className="crystal-eyebrow">
            FINANCIAL WELLNESS
          </span>

          <h1>Financial Health</h1>

          <p>
            Understand your financial stability,
            identify potential risks, and build
            healthier financial habits.
          </p>
        </div>

        <div className="crystal-page-tag">
          <Activity size={15} />
          Health monitor
        </div>
      </header>

      {/* FINANCIAL HEALTH MONITOR */}

      <section className="crystal-page-section">
        <div className="crystal-section-heading">
          <HeartPulse size={20} />

          <div>
            <h2>Your financial wellbeing</h2>

            <p>
              Explore your financial health score,
              cash flow, spending patterns,
              and potential risks.
            </p>
          </div>
        </div>

        <FinancialHealth
          transactions={transactions}
          categoryBudgets={CATEGORY_BUDGETS}
        />
      </section>

      {/* INFORMATION */}

      <footer className="crystal-page-footer">
        <Info size={16} />

        <p>
          Your financial health score is an
          educational indicator calculated from
          your recorded transactions and category
          budgets. It is not a credit score or
          professional financial assessment.
        </p>
      </footer>

    </div>
  );
}
