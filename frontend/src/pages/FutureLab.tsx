
import {
  TrendingUp,
  ChartNoAxesCombined,
  Sparkles,
} from "lucide-react";

import { useFinance } from "../context/FinanceContext";

import FinancialForecast from "../components/FinancialForecast";
import ScenarioPlanner from "../components/ScenarioPlanner";

import "../styles/holo-forecast.css";
import "../styles/holo-scenarios.css";
import "../styles/crystal-pages.css";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Future Lab
// ==========================================

export default function FutureLab() {
  const { transactions } = useFinance();

  return (
    <div className="crystal-page crystal-future-page">

      {/* PAGE INTRODUCTION */}

      <header className="crystal-page-intro">
        <div className="crystal-page-emblem">
          <ChartNoAxesCombined size={30} />
        </div>

        <div className="crystal-page-intro-content">
          <span className="crystal-eyebrow">
            FINANCIAL INTELLIGENCE
          </span>

          <h1>Future Lab</h1>

          <p>
            Explore possibilities, understand your
            financial trajectory, and prepare for
            what comes next.
          </p>
        </div>

        <div className="crystal-page-tag">
          <Sparkles size={15} />
          Predictive workspace
        </div>
      </header>

      {/* CASH FLOW FORECAST */}

      <section className="crystal-page-section">
        <div className="crystal-section-heading">
          <TrendingUp size={20} />

          <div>
            <h2>Financial trajectory</h2>
            <p>
              Explore your projected cash flow.
            </p>
          </div>
        </div>

        <FinancialForecast
          transactions={transactions}
        />
      </section>

      {/* SCENARIO PLANNER */}

      <section className="crystal-page-section">
        <div className="crystal-section-heading">
          <ChartNoAxesCombined size={20} />

          <div>
            <h2>Explore possibilities</h2>
            <p>
              Compare different financial scenarios
              before making decisions.
            </p>
          </div>
        </div>

        <ScenarioPlanner
          transactions={transactions}
        />
      </section>

      {/* INFORMATION */}

      <footer className="crystal-page-footer">
        <Sparkles size={16} />

        <p>
          Financial projections are estimates based
          on your recorded data and selected
          assumptions. They do not change your
          actual balance or transactions.
        </p>
      </footer>

    </div>
  );
}
