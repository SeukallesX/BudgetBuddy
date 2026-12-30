
import { useMemo, useState } from "react";
import {
  Sparkles,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  Target,
  PiggyBank,
  CheckCircle2,
  Info,
} from "lucide-react";

import type { SavingsGoal } from "./SavingsGoalModal";

type RecommendationTransaction = {
  id: number;
  name: string;
  category: string;
  date: string;
  amount: number;
  type: "income" | "expense";
};

type SmartRecommendationsProps = {
  transactions: RecommendationTransaction[];
  goals: SavingsGoal[];
  categoryBudgets: Record<string, number>;
};

type Priority = "high" | "medium" | "low";

type RecommendationType =
  | "spending"
  | "cashflow"
  | "savings"
  | "security"
  | "positive"
  | "information";

type Recommendation = {
  id: string;
  title: string;
  description: string;
  action: string;
  priority: Priority;
  type: RecommendationType;
  amount?: number;
  amountLabel?: string;
};

type RecommendationFilter = "all" | Priority;

function money(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

function monthKey(date: Date) {
  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}`;
}

function recommendationIcon(type: RecommendationType) {
  switch (type) {
    case "spending":
      return TrendingDown;
    case "cashflow":
      return AlertTriangle;
    case "savings":
      return Target;
    case "security":
      return ShieldCheck;
    case "positive":
      return CheckCircle2;
    default:
      return Info;
  }
}

export default function SmartRecommendations({
  transactions,
  goals,
  categoryBudgets,
}: SmartRecommendationsProps) {
  const [filter, setFilter] =
    useState<RecommendationFilter>("all");

  const analysis = useMemo(() => {
    const recommendations: Recommendation[] = [];
    const today = new Date();

    // Analyze the previous three completed months.
    const months = Array.from(
      { length: 3 },
      (_, index) =>
        monthKey(
          new Date(
            today.getFullYear(),
            today.getMonth() - index - 1,
            1
          )
        )
    );

    const records = transactions.filter((transaction) =>
      months.includes(transaction.date.slice(0, 7))
    );

    const activeMonths = new Set(
      records.map((transaction) =>
        transaction.date.slice(0, 7)
      )
    ).size;

    const income = records
      .filter((transaction) => transaction.type === "income")
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const expenses = records
      .filter((transaction) => transaction.type === "expense")
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const monthlyIncome = income / 3;
    const monthlyExpenses = expenses / 3;
    const monthlyNet = monthlyIncome - monthlyExpenses;

    const savingsRate =
      income > 0
        ? ((income - expenses) / income) * 100
        : null;

    const sufficientData =
      activeMonths === 3 && income > 0;

    // Data quality check
    if (!sufficientData) {
      recommendations.push({
        id: "insufficient-data",
        title: "Build your financial history",
        description:
          "BudgetBuddy needs recorded activity across three completed calendar months and recorded income before generating cash-flow recommendations.",
        action:
          "Continue recording income and expenses consistently.",
        priority: "medium",
        type: "information",
      });
    }

    if (sufficientData) {
      // Negative cash flow
      if (monthlyNet < 0) {
        recommendations.push({
          id: "negative-cashflow",
          title: "Improve monthly cash flow",
          description:
            "Average monthly expenses exceed recorded monthly income.",
          action:
            "Review discretionary expenses and recurring payments before increasing savings commitments.",
          priority: "high",
          type: "cashflow",
          amount: Math.abs(monthlyNet),
          amountLabel: "Average monthly shortfall",
        });
      }

      // Category spending analysis
      const spending: Record<string, number> = {};

      records.forEach((transaction) => {
        if (transaction.type !== "expense") return;

        spending[transaction.category] =
          (spending[transaction.category] ?? 0) +
          transaction.amount;
      });

      Object.entries(spending).forEach(
        ([category, total]) => {
          const budget = categoryBudgets[category];

          if (!budget || budget <= 0) return;

          const average = total / 3;
          const excess = average - budget;

          if (excess > 0) {
            recommendations.push({
              id: `spending-${category}`,
              title: `Review ${category.toLowerCase()} spending`,
              description:
                `Average monthly spending is ${money(
                  average
                )}, compared with your ${money(
                  budget
                )} category budget.`,
              action:
                "Review the transactions in this category and identify expenses that can reasonably be reduced.",
              priority:
                average >= budget * 1.25
                  ? "high"
                  : "medium",
              type: "spending",
              amount: excess,
              amountLabel: "Monthly amount above budget",
            });
          }
        }
      );

      // Low cash-flow savings rate
      if (
        savingsRate !== null &&
        savingsRate >= 0 &&
        savingsRate < 10
      ) {
        const target = monthlyIncome * 0.1;

        recommendations.push({
          id: "low-savings-rate",
          title: "Explore a higher savings rate",
          description:
            `Your recorded cash-flow savings rate is ${savingsRate.toFixed(
              1
            )}%.`,
          action:
            "Review your essential expenses and see whether retaining 10% of income is realistic.",
          priority: "medium",
          type: "savings",
          amount: Math.max(0, target - monthlyNet),
          amountLabel: "Additional monthly surplus for 10%",
        });
      }

      // Emergency reserve planning
      if (monthlyExpenses > 0) {
        recommendations.push({
          id: "emergency-reserve",
          title: "Plan an emergency reserve",
          description:
            "An illustrative emergency reserve can be calculated using three months of recorded expenses.",
          action:
            "Compare this target with your actual emergency savings. Adjust it to your essential expenses and personal circumstances.",
          priority: "low",
          type: "security",
          amount: monthlyExpenses * 3,
          amountLabel: "Illustrative reserve target",
        });
      }

      // Positive financial behavior
      if (
        monthlyNet > 0 &&
        savingsRate !== null &&
        savingsRate >= 20
      ) {
        recommendations.push({
          id: "positive-cashflow",
          title: "Maintain positive cash flow",
          description:
            `You retain approximately ${savingsRate.toFixed(
              1
            )}% of recorded income after expenses.`,
          action:
            "Continue monitoring expenses and review your savings priorities regularly.",
          priority: "low",
          type: "positive",
          amount: monthlyNet,
          amountLabel: "Average monthly surplus",
        });
      }
    }

    // Savings goal recommendations
    goals.forEach((goal) => {
      const remaining = Math.max(
        0,
        goal.targetAmount - goal.savedAmount
      );

      if (remaining === 0) return;

      const deadline = new Date(
        `${goal.deadline}T23:59:59`
      );

      if (!Number.isFinite(deadline.getTime())) return;

      const daysRemaining = Math.ceil(
        (deadline.getTime() - today.getTime()) /
          (1000 * 60 * 60 * 24)
      );

      if (daysRemaining <= 0) {
        recommendations.push({
          id: `goal-overdue-${goal.id}`,
          title: `Review ${goal.name}`,
          description:
            "This savings goal has reached its deadline without reaching its target.",
          action:
            "Review the target amount and choose a realistic new deadline.",
          priority: "high",
          type: "savings",
          amount: remaining,
          amountLabel: "Remaining goal balance",
        });

        return;
      }

      const monthsRemaining =
        Math.max(1, daysRemaining / 30.4375);

      const monthlyRequired =
        remaining / monthsRemaining;

      if (
        sufficientData &&
        monthlyRequired > Math.max(0, monthlyNet)
      ) {
        recommendations.push({
          id: `goal-risk-${goal.id}`,
          title: `Adjust your ${goal.name} plan`,
          description:
            "The estimated monthly contribution exceeds your average recorded cash-flow surplus.",
          action:
            "Consider extending the deadline, reducing the target, or reviewing your expenses.",
          priority: "high",
          type: "savings",
          amount: monthlyRequired,
          amountLabel: "Estimated monthly contribution",
        });
      } else {
        recommendations.push({
          id: `goal-plan-${goal.id}`,
          title: `Continue saving for ${goal.name}`,
          description:
            `You have ${money(
              remaining
            )} remaining before reaching this goal.`,
          action:
            "Compare the estimated contribution with your actual available funds and other savings commitments.",
          priority: "low",
          type: "savings",
          amount: monthlyRequired,
          amountLabel: "Estimated monthly contribution",
        });
      }
    });

    if (goals.length === 0) {
      recommendations.push({
        id: "create-goal",
        title: "Create your first savings goal",
        description:
          "A defined target makes it easier to track your savings progress.",
        action:
          "Open Savings Goals and create a target with a realistic amount and deadline.",
        priority: "low",
        type: "savings",
      });
    }

    const priorityOrder: Record<Priority, number> = {
      high: 0,
      medium: 1,
      low: 2,
    };

    recommendations.sort(
      (a, b) =>
        priorityOrder[a.priority] -
        priorityOrder[b.priority]
    );

    return {
      recommendations,
      monthlyIncome,
      monthlyExpenses,
      monthlyNet,
      sufficientData,
      highCount: recommendations.filter(
        (item) => item.priority === "high"
      ).length,
      mediumCount: recommendations.filter(
        (item) => item.priority === "medium"
      ).length,
      lowCount: recommendations.filter(
        (item) => item.priority === "low"
      ).length,
    };
  }, [transactions, goals, categoryBudgets]);

  const filteredRecommendations =
    analysis.recommendations.filter(
      (item) =>
        filter === "all" || item.priority === filter
    );

  return (
    <section className="holo-panel holo-recommendations-panel">
      <div className="holo-panel-header">
        <div>
          <span className="holo-eyebrow">
            ADAPTIVE FINANCIAL INTELLIGENCE
          </span>

          <h2>Smart Recommendations</h2>
        </div>

        <Sparkles size={24} color="#37e8ff" />
      </div>

      <div className="holo-recommendation-intro">
        <div className="holo-recommendation-orb">
          <Sparkles size={30} />
        </div>

        <div>
          <strong>Your financial action plan</strong>

          <p>
            Personalized insights based on recorded
            transactions, category budgets and savings goals.
          </p>

          <span className="holo-preview-tag">
            Rule-based intelligence · Local analysis
          </span>
        </div>
      </div>

      <div className="holo-recommendation-summary">
        <div className="high">
          <AlertTriangle size={20} />
          <strong>{analysis.highCount}</strong>
          <small>High priority</small>
        </div>

        <div className="medium">
          <TrendingUp size={20} />
          <strong>{analysis.mediumCount}</strong>
          <small>Medium priority</small>
        </div>

        <div className="low">
          <PiggyBank size={20} />
          <strong>{analysis.lowCount}</strong>
          <small>Low priority</small>
        </div>
      </div>

      {analysis.sufficientData && (
        <div className="holo-recommendation-cashflow">
          <div>
            <small>Average monthly income</small>
            <strong>{money(analysis.monthlyIncome)}</strong>
          </div>

          <div>
            <small>Average monthly expenses</small>
            <strong>{money(analysis.monthlyExpenses)}</strong>
          </div>

          <div>
            <small>Average monthly cash flow</small>
            <strong
              className={
                analysis.monthlyNet >= 0
                  ? "holo-green"
                  : "holo-pink"
              }
            >
              {money(analysis.monthlyNet)}
            </strong>
          </div>
        </div>
      )}

      <div className="holo-recommendation-filters">
        {(
          [
            ["all", "All"],
            ["high", "High priority"],
            ["medium", "Medium priority"],
            ["low", "Low priority"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            className={
              filter === value ? "selected" : ""
            }
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="holo-recommendation-list">
        {filteredRecommendations.length === 0 ? (
          <div className="holo-empty">
            <CheckCircle2 size={26} />
            No recommendations at this priority.
          </div>
        ) : (
          filteredRecommendations.map((item) => {
            const Icon = recommendationIcon(item.type);

            return (
              <article
                key={item.id}
                className={`holo-recommendation-card ${item.priority}`}
              >
                <div className="holo-recommendation-card-top">
                  <div className="holo-recommendation-icon">
                    <Icon size={21} />
                  </div>

                  <div className="holo-recommendation-title">
                    <strong>{item.title}</strong>

                    <span
                      className={`holo-recommendation-priority ${item.priority}`}
                    >
                      {item.priority} priority
                    </span>
                  </div>
                </div>

                <p>{item.description}</p>

                {item.amount !== undefined && (
                  <div className="holo-recommendation-amount">
                    <small>{item.amountLabel}</small>
                    <strong>{money(item.amount)}</strong>
                  </div>
                )}

                <div className="holo-recommendation-action">
                  <span>Suggested action</span>
                  <p>{item.action}</p>
                </div>
              </article>
            );
          })
        )}
      </div>

      <p className="holo-recommendation-disclaimer">
        Cash-flow analysis uses the previous three
        completed calendar months. Recommendations
        are estimates based on locally recorded data,
        not verified account balances or professional
        financial advice. No transactions are executed
        automatically.
      </p>
    </section>
  );
}
