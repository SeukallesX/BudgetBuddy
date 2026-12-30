
import { useMemo, useState } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Activity,
  PiggyBank,
  CheckCircle2,
  Info,
} from "lucide-react";

type HealthTransaction = {
  id: number;
  name: string;
  category: string;
  date: string;
  amount: number;
  type: "income" | "expense";
};

type FinancialHealthProps = {
  transactions: HealthTransaction[];
  categoryBudgets: Record<string, number>;
};

type AlertLevel = "critical" | "warning" | "success" | "info";

type HealthAlert = {
  id: string;
  title: string;
  message: string;
  level: AlertLevel;
};

type HealthPeriod = 1 | 3 | 6;

function money(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function getMonthKey(date: Date) {
  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}`;
}

function getAlertIcon(level: AlertLevel) {
  switch (level) {
    case "critical":
      return AlertTriangle;
    case "warning":
      return TrendingDown;
    case "success":
      return CheckCircle2;
    default:
      return Info;
  }
}

export default function FinancialHealth({
  transactions,
  categoryBudgets,
}: FinancialHealthProps) {
  const [period, setPeriod] = useState<HealthPeriod>(3);

  const health = useMemo(() => {
    const alerts: HealthAlert[] = [];

    const today = new Date();

    const monthKeys = Array.from(
      { length: period },
      (_, index) =>
        getMonthKey(
          new Date(
            today.getFullYear(),
            today.getMonth() - index,
            1
          )
        )
    );

    const records = transactions.filter((transaction) =>
      monthKeys.includes(transaction.date.slice(0, 7))
    );

    const income = records
      .filter((transaction) => transaction.type === "income")
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const expenses = records
      .filter((transaction) => transaction.type === "expense")
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const net = income - expenses;

    const savingsRate =
      income > 0 ? (net / income) * 100 : null;

    const expenseRatio =
      income > 0 ? (expenses / income) * 100 : null;

    const monthlyIncome = income / period;
    const monthlyExpenses = expenses / period;
    const monthlyNet = net / period;

    const spending: Record<string, number> = {};

    records.forEach((transaction) => {
      if (transaction.type !== "expense") return;

      spending[transaction.category] =
        (spending[transaction.category] ?? 0) +
        transaction.amount;
    });

    const categories = Object.entries(spending).map(
      ([category, amount]) => {
        const budget = categoryBudgets[category];

        const monthlySpent = amount / period;

        const used =
          budget && budget > 0
            ? (monthlySpent / budget) * 100
            : null;

        return {
          category,
          amount,
          monthlySpent,
          budget,
          used,
          over: used !== null && used > 100,
        };
      }
    );

    const overBudget = categories.filter(
      (category) => category.over
    );

    let score = 100;

    // Cash-flow risk
    if (net < 0) {
      score -= 35;

      alerts.push({
        id: "negative-cash-flow",
        title: "Negative cash flow",
        message: `Recorded expenses exceed income by ${money(
          Math.abs(net)
        )} during this period.`,
        level: "critical",
      });
    }

    // Missing income records
    if (income === 0 && expenses > 0) {
      score -= 20;

      alerts.push({
        id: "missing-income",
        title: "No recorded income",
        message:
          "Expenses were recorded without income. Check whether your transaction history is complete.",
        level: "warning",
      });
    }

    // Savings rate analysis
    if (savingsRate !== null) {
      if (savingsRate < 0) {
        score -= 15;
      } else if (savingsRate < 10) {
        score -= 20;

        alerts.push({
          id: "low-savings",
          title: "Low cash-flow savings rate",
          message: `Your recorded savings rate is ${savingsRate.toFixed(
            1
          )}%. Review expenses to identify potential savings.`,
          level: "warning",
        });
      } else if (savingsRate < 20) {
        score -= 10;

        alerts.push({
          id: "moderate-savings",
          title: "Savings opportunity",
          message:
            "Your cash flow is positive, but there may be opportunities to retain more income.",
          level: "info",
        });
      } else {
        alerts.push({
          id: "healthy-savings",
          title: "Positive savings rate",
          message: `You retain ${savingsRate.toFixed(
            1
          )}% of recorded income after expenses.`,
          level: "success",
        });
      }
    }

    // Category budget analysis
    overBudget.forEach((category) => {
      score -= 8;

      alerts.push({
        id: `budget-${category.category}`,
        title: `${category.category} budget exceeded`,
        message: `Average monthly spending is ${money(
          category.monthlySpent
        )}, compared with a ${money(
          category.budget
        )} monthly budget.`,
        level: "warning",
      });
    });

    // Expense concentration
    const largestCategory = [...categories].sort(
      (a, b) => b.amount - a.amount
    )[0];

    if (
      largestCategory &&
      expenses > 0 &&
      largestCategory.amount / expenses > 0.5
    ) {
      alerts.push({
        id: "expense-concentration",
        title: "Spending concentration",
        message: `${largestCategory.category} represents ${(
          (largestCategory.amount / expenses) *
          100
        ).toFixed(1)}% of recorded expenses.`,
        level: "info",
      });
    }

    // Positive cash flow
    if (net > 0) {
      alerts.push({
        id: "positive-cash-flow",
        title: "Positive cash flow",
        message: `Average monthly recorded surplus is ${money(
          monthlyNet
        )}.`,
        level: "success",
      });
    }

    const finalScore =
      records.length > 0 && income > 0
        ? clamp(Math.round(score), 0, 100)
        : null;

    const risk =
      finalScore === null
        ? "Insufficient data"
        : finalScore >= 80
          ? "Low risk"
          : finalScore >= 60
            ? "Moderate risk"
            : finalScore >= 40
              ? "High risk"
              : "Critical risk";

    const tone =
      finalScore === null
        ? "neutral"
        : finalScore >= 80
          ? "healthy"
          : finalScore >= 60
            ? "moderate"
            : finalScore >= 40
              ? "high"
              : "critical";

    const priority: Record<AlertLevel, number> = {
      critical: 0,
      warning: 1,
      info: 2,
      success: 3,
    };

    alerts.sort(
      (a, b) => priority[a.level] - priority[b.level]
    );

    return {
      score: finalScore,
      risk,
      tone,
      monthlyIncome,
      monthlyExpenses,
      monthlyNet,
      savingsRate,
      expenseRatio,
      overBudgetCount: overBudget.length,
      alerts,
      recordCount: records.length,
    };
  }, [transactions, categoryBudgets, period]);

  return (
    <section className="holo-panel holo-health-panel">
      <div className="holo-panel-header">
        <div>
          <span className="holo-eyebrow">
            FINANCIAL RISK INTELLIGENCE
          </span>

          <h2>Financial Health Monitor</h2>
        </div>

        <ShieldCheck size={24} color="#37e8ff" />
      </div>

      <div className="holo-health-toolbar">
        <span>Analysis period</span>

        <select
          aria-label="Financial health analysis period"
          value={period}
          onChange={(event) =>
            setPeriod(Number(event.target.value) as HealthPeriod)
          }
        >
          <option value={1}>Current month</option>
          <option value={3}>Last 3 calendar months</option>
          <option value={6}>Last 6 calendar months</option>
        </select>
      </div>

      <div className={`holo-health-score ${health.tone}`}>
        <div className="holo-health-score-top">
          <div>
            <span className="holo-eyebrow">
              FINANCIAL HEALTH SCORE
            </span>

            <div className="holo-health-number">
              {health.score === null ? "—" : health.score}

              {health.score !== null && <small>/100</small>}
            </div>
          </div>

          <span className={`holo-health-badge ${health.tone}`}>
            {health.risk}
          </span>
        </div>

        <div
          className="holo-health-track"
          role="progressbar"
          aria-label="Financial health score"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={health.score ?? undefined}
        >
          <span
            style={{
              width: `${health.score ?? 0}%`,
            }}
          />
        </div>

        <p>
          Rule-based assessment of recorded income,
          expenses and category budgets.
        </p>
      </div>

      <div className="holo-health-metrics">
        <div className="holo-health-metric">
          <TrendingUp size={19} color="#37e8ff" />
          <small>Average monthly income</small>
          <strong>{money(health.monthlyIncome)}</strong>
        </div>

        <div className="holo-health-metric">
          <TrendingDown size={19} color="#ff8dbb" />
          <small>Average monthly expenses</small>
          <strong>{money(health.monthlyExpenses)}</strong>
        </div>

        <div className="holo-health-metric">
          <PiggyBank size={19} color="#7affdc" />
          <small>Cash-flow savings rate</small>
          <strong>
            {health.savingsRate === null
              ? "N/A"
              : `${health.savingsRate.toFixed(1)}%`}
          </strong>
        </div>

        <div className="holo-health-metric">
          <Activity size={19} color="#a995ff" />
          <small>Categories over budget</small>
          <strong>{health.overBudgetCount}</strong>
        </div>
      </div>

      <div className="holo-health-alert-header">
        <h3>Smart financial alerts</h3>
        <span>{health.alerts.length} alerts</span>
      </div>

      {health.recordCount === 0 ? (
        <div className="holo-empty">
          <Info size={24} />
          No recorded transactions in this period.
        </div>
      ) : health.alerts.length === 0 ? (
        <div className="holo-empty">
          No alerts generated from the available records.
        </div>
      ) : (
        <div className="holo-health-alerts">
          {health.alerts.map((alert) => {
            const Icon = getAlertIcon(alert.level);

            return (
              <div
                key={alert.id}
                className={`holo-health-alert ${alert.level}`}
              >
                <div className="holo-health-alert-icon">
                  <Icon size={20} />
                </div>

                <div>
                  <strong>{alert.title}</strong>
                  <p>{alert.message}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="holo-health-disclaimer">
        BudgetBuddy uses locally recorded transactions
        and predefined scoring rules. This is not a
        credit score, professional financial assessment,
        or AI-generated prediction.
      </p>
    </section>
  );
}
