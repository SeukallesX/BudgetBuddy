import {
  useState,
  type ReactNode,
} from "react";

import {
  Gem,
  Target,
  PiggyBank,
  Trophy,
  Layers,
  Info,
  CalendarDays,
  CheckCircle2,
  ArrowDown,
} from "lucide-react";

import {
  useFinance,
  money,
} from "../context/FinanceContext";

import SavingsCrystal, {
  type CrystalPalette,
} from "../components/immersive/SavingsCrystal";

import "../styles/crystal-pages.css";
import "../styles/crystal-savings.css";
import "../styles/savings-sanctuary.css";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Interactive Savings Sanctuary
// ==========================================

type SavingsProps = {
  children: ReactNode;
};

// ==========================================
// CRYSTAL PALETTES
// ==========================================

const palettes: CrystalPalette[] = [
  "emerald",
  "gold",
  "glacier",
  "jade",
];

function getCrystalPalette(
  id: string,
): CrystalPalette {
  const hash = Array.from(id).reduce(
    (sum, character) =>
      sum + character.charCodeAt(0),
    0,
  );

  return palettes[hash % palettes.length];
}

// ==========================================
// SAVINGS PROGRESS UTILITIES
// ==========================================

function getProgress(
  saved: number,
  target: number,
) {
  if (
    !Number.isFinite(saved) ||
    !Number.isFinite(target) ||
    target <= 0
  ) {
    return 0;
  }

  return Math.max(
    0,
    Math.min(100, (saved / target) * 100),
  );
}

function getCrystalStage(progress: number) {
  if (progress >= 100) return "Complete";
  if (progress >= 75) return "Radiant";
  if (progress >= 50) return "Flourishing";
  if (progress >= 25) return "Emerging";

  return "Seed";
}

function formatDeadline(deadline: string) {
  if (!deadline) return "No target date";

  const date = new Date(
    `${deadline.slice(0, 10)}T00:00:00`,
  );

  if (Number.isNaN(date.getTime())) {
    return "No target date";
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// ==========================================
// MAIN SAVINGS WORKSPACE
// ==========================================

export default function Savings({
  children,
}: SavingsProps) {
  const {
    goals,
    totalGoalSavings,
  } = useFinance();

  const [selectedGoalId, setSelectedGoalId] =
    useState<string | null>(null);

  const selectedGoal =
    goals.find(
      (goal) => goal.id === selectedGoalId,
    ) ?? goals[0];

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

  const selectedProgress = selectedGoal
    ? getProgress(
        selectedGoal.savedAmount,
        selectedGoal.targetAmount,
      )
    : 0;

  const milestones = [25, 50, 75, 100];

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

          <h1>Savings Sanctuary</h1>

          <p>
            Every ambition begins with a seed.
            Watch your financial future
            crystallize with every contribution.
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
            Math.max(
              0,
              Math.min(100, overallProgress),
            )
          }
        >
          <div
            className="crystal-savings-fill"
            style={{
              width: `${Math.max(
                0,
                Math.min(100, overallProgress),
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

      {/* SAVINGS CRYSTAL COLLECTION */}

      <section className="savings-sanctuary">

        <header className="sanctuary-heading">
          <div>
            <span className="crystal-eyebrow">
              YOUR PERSONAL COLLECTION
            </span>

            <h2>Crystals of prosperity</h2>

            <p>
              Each crystal represents a goal
              you are working toward.
            </p>
          </div>

          <div className="sanctuary-count">
            <Gem size={17} />

            {goals.length}{" "}
            {goals.length === 1
              ? "crystal"
              : "crystals"}
          </div>
        </header>

        {goals.length === 0 ? (

          /* EMPTY COLLECTION */

          <div className="sanctuary-empty">

            <SavingsCrystal progress={0} />

            <h3>Your first crystal awaits</h3>

            <p>
              Create a savings goal below
              to begin your collection.
            </p>

            <a
              href="#savings-management"
              className="sanctuary-management-link"
            >
              Manage savings goals
              <ArrowDown size={15} />
            </a>

          </div>

        ) : (

          <div className="sanctuary-layout">

            {/* INDIVIDUAL CRYSTALS */}

            <div className="sanctuary-collection">

              {goals.map((goal) => {
                const progress = getProgress(
                  goal.savedAmount,
                  goal.targetAmount,
                );

                const selected =
                  selectedGoal?.id === goal.id;

                const completed =
                  progress >= 100;

                return (
                  <button
                    key={goal.id}
                    type="button"
                    className={
                      `sanctuary-crystal-card ${
                        selected ? "selected" : ""
                      } ${
                        completed ? "completed" : ""
                      }`
                    }
                    aria-pressed={selected}
                    onClick={() =>
                      setSelectedGoalId(goal.id)
                    }
                  >

                    <div className="sanctuary-card-top">
                      <span>
                        {getCrystalStage(progress)}
                      </span>

                      {completed ? (
                        <Trophy size={17} />
                      ) : (
                        <Gem size={17} />
                      )}
                    </div>

                    <div className="sanctuary-crystal-art">
                      <SavingsCrystal
                        progress={progress}
                        palette={getCrystalPalette(
                          goal.id,
                        )}
                      />
                    </div>

                    <div className="sanctuary-card-info">

                      <h3>{goal.name}</h3>

                      <strong>
                        {money(goal.savedAmount)}
                      </strong>

                      <small>
                        of {money(goal.targetAmount)}
                      </small>

                    </div>

                    <div className="sanctuary-mini-track">
                      <div
                        style={{
                          width: `${progress}%`,
                        }}
                      />
                    </div>

                    <div className="sanctuary-card-bottom">
                      <span>
                        {progress.toFixed(0)}%
                        complete
                      </span>

                      <span>
                        {selected
                          ? "Selected"
                          : "Explore"}
                      </span>
                    </div>

                  </button>
                );
              })}

            </div>

            {/* SELECTED CRYSTAL DETAILS */}

            {selectedGoal && (
              <article className="sanctuary-details">

                <span className="crystal-eyebrow">
                  SELECTED CRYSTAL
                </span>

                <h2>{selectedGoal.name}</h2>

                <div className="sanctuary-stage">
                  <Gem size={15} />

                  {getCrystalStage(
                    selectedProgress,
                  )}
                </div>

                <div className="sanctuary-details-crystal">
                  <SavingsCrystal
                    progress={selectedProgress}
                    palette={getCrystalPalette(
                      selectedGoal.id,
                    )}
                  />
                </div>

                <div
                  className="sanctuary-selected-balance"
                  aria-live="polite"
                >
                  <span>Current savings</span>

                  <strong>
                    {money(
                      selectedGoal.savedAmount,
                    )}
                  </strong>
                </div>

                <div className="sanctuary-financial-details">

                  <div>
                    <span>Target amount</span>

                    <strong>
                      {money(
                        selectedGoal.targetAmount,
                      )}
                    </strong>
                  </div>

                  <div>
                    <span>Remaining</span>

                    <strong>
                      {money(
                        Math.max(
                          0,
                          selectedGoal.targetAmount -
                            selectedGoal.savedAmount,
                        ),
                      )}
                    </strong>
                  </div>

                  <div>
                    <span>
                      <CalendarDays size={14} />
                      Target date
                    </span>

                    <strong>
                      {formatDeadline(
                        selectedGoal.deadline,
                      )}
                    </strong>
                  </div>

                </div>

                {/* SAVINGS MILESTONES */}

                <div className="sanctuary-milestones">

                  <h3>Crystal milestones</h3>

                  <div className="sanctuary-milestone-grid">

                    {milestones.map((milestone) => {
                      const achieved =
                        selectedProgress >= milestone;

                      return (
                        <div
                          key={milestone}
                          className={
                            `sanctuary-milestone ${
                              achieved
                                ? "achieved"
                                : ""
                            }`
                          }
                          aria-label={
                            `${milestone}% milestone ${
                              achieved
                                ? "achieved"
                                : "not yet achieved"
                            }`
                          }
                        >
                          {achieved ? (
                            <CheckCircle2 size={20} />
                          ) : (
                            <Gem size={20} />
                          )}

                          <span>{milestone}%</span>
                        </div>
                      );
                    })}

                  </div>

                </div>

                {selectedProgress >= 100 && (
                  <div className="sanctuary-completion">
                    <Trophy size={18} />

                    Savings goal achieved!
                  </div>
                )}

                <a
                  href="#savings-management"
                  className="sanctuary-management-link"
                >
                  Manage contributions
                  <ArrowDown size={15} />
                </a>

              </article>
            )}

          </div>
        )}

      </section>

      {/* EXISTING SAVINGS MANAGEMENT */}

      <section
        id="savings-management"
        className="crystal-page-section"
      >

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