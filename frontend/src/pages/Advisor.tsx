
import {
  Bot,
  Sparkles,
  Lightbulb,
  ShieldCheck,
  BrainCircuit,
} from "lucide-react";

import {
  useFinance,
  CATEGORY_BUDGETS,
} from "../context/FinanceContext";

import SmartRecommendations from "../components/SmartRecommendations";

import "../styles/holo-recommendations.css";
import "../styles/crystal-pages.css";
import "../styles/crystal-advisor.css";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Financial Intelligence Workspace
// ==========================================

export default function Advisor() {
  const {
    transactions,
    goals,
    totals,
  } = useFinance();

  return (
    <div className="crystal-page crystal-advisor-page">

      {/* PAGE INTRODUCTION */}

      <header className="crystal-page-intro">
        <div className="crystal-page-emblem">
          <BrainCircuit size={30} />
        </div>

        <div className="crystal-page-intro-content">
          <span className="crystal-eyebrow">
            PERSONAL FINANCIAL INTELLIGENCE
          </span>

          <h1>AI Advisor</h1>

          <p>
            Understand your financial habits,
            discover opportunities, and make
            more informed financial decisions.
          </p>
        </div>

        <div className="crystal-page-tag">
          <Sparkles size={15} />
          Intelligence workspace
        </div>
      </header>

      {/* INTELLIGENCE CRYSTAL PREVIEW */}

      <section className="crystal-advisor-hero">

        <div className="crystal-intelligence-stage">
          <div
            className="crystal-intelligence-platform"
            aria-hidden="true"
          />

          <div
            className="crystal-intelligence-object"
            aria-hidden="true"
          >
            <div className="crystal-intelligence-facet" />
            <div className="crystal-intelligence-core">
              <Bot size={36} />
            </div>
          </div>
        </div>

        <div className="crystal-advisor-message">
          <span className="crystal-eyebrow">
            YOUR FINANCIAL COMPANION
          </span>

          <h2>Clarity begins here.</h2>

          <p>
            {transactions.length === 0
              ? "Add your first transaction to begin exploring your financial habits."
              : totals.balance < 0
                ? "Your recorded expenses exceed your income. Explore the recommendations below to identify areas for improvement."
                : "Explore your recorded financial activity and discover opportunities to strengthen your financial future."}
          </p>

          <div className="crystal-advisor-status">
            <span />
            Local financial analysis available
          </div>
        </div>

      </section>

      {/* SMART RECOMMENDATIONS */}

      <section className="crystal-page-section">
        <div className="crystal-section-heading">
          <Lightbulb size={20} />

          <div>
            <h2>Personalized recommendations</h2>

            <p>
              Discover insights based on your
              transactions, savings goals,
              and category budgets.
            </p>
          </div>
        </div>

        <SmartRecommendations
          transactions={transactions}
          goals={goals}
          categoryBudgets={CATEGORY_BUDGETS}
        />
      </section>

      {/* PRIVACY AND TRANSPARENCY */}

      <footer className="crystal-page-footer">
        <ShieldCheck size={18} />

        <p>
          These recommendations are generated
          using local financial rules and your
          recorded financial data. This page
          does not send your financial records
          to an external AI service.
          Recommendations are educational and
          do not execute financial decisions.
        </p>
      </footer>

    </div>
  );
}
