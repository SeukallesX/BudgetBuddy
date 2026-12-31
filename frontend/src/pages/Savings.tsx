
import type { ReactNode } from "react";

import {
  Gem,
  Target,
  PiggyBank,
  Trophy,
  Layers,
  Info,
} from "lucide-react";

import {
  useFinance,
  money,
} from "../context/FinanceContext";

import "../styles/crystal-pages.css";
import "../styles/crystal-savings.css";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Crystal Savings Workspace
// ==========================================

type SavingsProps = {
  children: ReactNode;
};

export default function Savings({
  children,
}: SavingsProps) {
  const {
    goals,
    totalGoalSavings,
  } = useFinance();

  const totalTarget = goals.reduce(
    (sum, goal) => sum + goal.targetAmount,
    0,
  );

  const completedGoals = goals.filter(
    (goal) =>
      goal.savedAmount >= goal.targetAmount,
  ).length;

  const activeGoals =
    goals.length - completedGoals;

  const overallProgress =
    totalTarget > 0
      ? (totalGoalSavings / totalTarget) * 100
      : 0;

  return (
    <div className="crystal-page crystal-savings-page">

      {/* PAGE INTRODUCTION */}

      <header className="crystal-page-intro">
        <div className="crystal-page-emblem">
          <Gem size={30} />
        </div>

        <div className="crystal-page-intro-content">
          <span className="crystal-eyebrow">
            PERSONAL PROSPERITY
          </span>

          <h1>Savings Vault</h1>

          <p>
            Transform your ambitions into
            achievable milestones, one
            contribution at a time.
          </p>
        </div>

        <div className="crystal-page-tag">
          <Target size={15} />
          Goal workspace
        </div>
      </header>

      {/* SAVINGS SUMMARY */}

      <section className="crystal-savings-summary">

        <article className="crystal-savings-stat">
          <PiggyBank size={24} />

          <span>Total goal savings</span>

          <strong>
            {money(totalGoalSavings)}
          </strong>

          <small>
            Across all savings goals
          </small>
        </article>

        <article className="crystal-savings-stat">
          <Target size={24} />

          <span>Combined target</span>

          <strong>
            {money(totalTarget)}
          </strong>

          <small>
            {activeGoals} active goals
          </small>
        </article>

        <article className="crystal-savings-stat">
          <Trophy size={24} />

          <span>Completed goals</span>

          <strong>
            {completedGoals} / {goals.length}
          </strong>

          <small>
            Milestones achieved
          </small>
        </article>

      </section>

      {/* OVERALL PROGRESS */}

      <section className="crystal-savings-progress">

        <div className="crystal-savings-progress-header">
          <div>
            <span className="crystal-eyebrow">
              YOUR PROSPERITY JOURNEY
            </span>

            <h2>Combined savings progress</h2>
          </div>

          <strong>
            {overallProgress.toFixed(1)}%
          </strong>
        </div>

        <div
          className="crystal-savings-track"
          role="progressbar"
          aria-label="Combined savings progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={
            Math.min(100, overallProgress)
          }
        >
          <div
            className="crystal-savings-fill"
            style={{
              width: `${Math.min(
                100,
                overallProgress,
              )}%`,
            }}
          />
        </div>

        <div className="crystal-savings-progress-label">
          <span>
            {money(totalGoalSavings)} saved
          </span>

          <span>
            {money(
              Math.max(
                0,
                totalTarget - totalGoalSavings,
              ),
            )} net remaining
          </span>
        </div>

      </section>

      {/* EXISTING SAVINGS MANAGEMENT */}

      <section className="crystal-page-section">

        <div className="crystal-section-heading">
          <Layers size={20} />

          <div>
            <h2>Your savings goals</h2>

            <p>
              Manage contributions, track
              milestones, and explore your
              savings forecast.
            </p>
          </div>
        </div>

        {children}

      </section>

      {/* INFORMATION */}

      <footer className="crystal-page-footer">
        <Info size={16} />

        <p>
          Your savings vault reflects locally
          recorded goal contributions. It
          does not represent funds held in
          a connected bank or blockchain wallet.
        </p>
      </footer>

    </div>
  );
}
