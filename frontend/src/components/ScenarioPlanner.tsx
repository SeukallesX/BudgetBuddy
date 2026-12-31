
import { useMemo, useState } from "react";
import {
  ChartNoAxesCombined,
  RotateCcw,
  TrendingUp,
  TrendingDown,
  Activity,
  AlertTriangle,
  Wallet,
  PiggyBank,
  SlidersHorizontal,
  Info,
} from "lucide-react";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ==========================================
// BudgetBuddy Holo 2.1
// Phase 4B.5 — Financial Scenario Planning
// ==========================================

type ScenarioTransaction = {
  id: number;
  name: string;
  category: string;
  date: string;
  amount: number;
  type: "income" | "expense";
};

type ScenarioPlannerProps = {
  transactions: ScenarioTransaction[];
};

type ScenarioPeriod = 3 | 6 | 12;

type ScenarioSettings = {
  startingBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  incomeVariation: number;
  expenseVariation: number;
  emergencyExpense: number;
  monthlySavings: number;
};

type ScenarioKey =
  | "optimistic"
  | "baseline"
  | "pessimistic";

type ScenarioResult = {
  key: ScenarioKey;
  name: string;
  color: string;
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlyCashFlow: number;
  finalBalance: number;
  plannedSavings: number;
  lowestBalance: number;
  shortfallMonth: number | null;
};

function money(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

function compactMoney(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

function monthKey(date: Date) {
  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}`;
}

function safeNumber(value: number) {
  return Number.isFinite(value) ? value : 0;
}

// ==========================================
// Historical baseline
// ==========================================

function calculateBaseline(
  transactions: ScenarioTransaction[]
) {
  const today = new Date();

  const completedMonths = Array.from(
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

  const records = transactions.filter(
    (transaction) =>
      completedMonths.includes(
        transaction.date.slice(0, 7)
      )
  );

  const income = records
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expenses = records
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const activeMonths = new Set(
    records.map((item) => item.date.slice(0, 7))
  ).size;

  const sufficientData =
    activeMonths === 3 && income > 0;

  return {
    sufficientData,
    activeMonths,

    monthlyIncome: sufficientData
      ? Math.round(income / 3)
      : 0,

    monthlyExpenses: sufficientData
      ? Math.round(expenses / 3)
      : 0,
  };
}

// ==========================================
// Default simulation settings
// ==========================================

function createSettings(
  transactions: ScenarioTransaction[]
): ScenarioSettings {
  const baseline = calculateBaseline(transactions);

  return {
    startingBalance: 0,
    monthlyIncome: baseline.monthlyIncome,
    monthlyExpenses: baseline.monthlyExpenses,
    incomeVariation: 10,
    expenseVariation: 10,
    emergencyExpense: 0,
    monthlySavings: 0,
  };
}

// ==========================================
// Main component
// ==========================================

export default function ScenarioPlanner({
  transactions,
}: ScenarioPlannerProps) {
  const [period, setPeriod] =
    useState<ScenarioPeriod>(6);

  const [settings, setSettings] =
    useState<ScenarioSettings>(() =>
      createSettings(transactions)
    );

  const historical = useMemo(
    () => calculateBaseline(transactions),
    [transactions]
  );

  function updateSetting(
    key: keyof ScenarioSettings,
    value: number
  ) {
    let nextValue = safeNumber(value);

    if (key !== "startingBalance") {
      nextValue = Math.max(0, nextValue);
    }

    if (
      key === "incomeVariation" ||
      key === "expenseVariation"
    ) {
      nextValue = Math.min(100, nextValue);
    }

    setSettings((previous) => ({
      ...previous,
      [key]: nextValue,
    }));
  }

  function resetSettings() {
    setSettings(createSettings(transactions));
    setPeriod(6);
  }

  function loadHistoricalBaseline() {
    setSettings((previous) => ({
      ...previous,
      monthlyIncome: historical.monthlyIncome,
      monthlyExpenses: historical.monthlyExpenses,
    }));
  }

  // ==========================================
  // Scenario calculation engine
  // ==========================================

  const projection = useMemo(() => {
    const incomeRate =
      settings.incomeVariation / 100;

    const expenseRate =
      settings.expenseVariation / 100;

    const configurations = [
      {
        key: "optimistic" as const,
        name: "Optimistic",
        color: "#7affdc",

        income:
          settings.monthlyIncome *
          (1 + incomeRate),

        expenses:
          settings.monthlyExpenses *
          (1 - expenseRate),
      },

      {
        key: "baseline" as const,
        name: "Baseline",
        color: "#37e8ff",

        income: settings.monthlyIncome,
        expenses: settings.monthlyExpenses,
      },

      {
        key: "pessimistic" as const,
        name: "Pessimistic",
        color: "#ff648c",

        income:
          settings.monthlyIncome *
          (1 - incomeRate),

        expenses:
          settings.monthlyExpenses *
          (1 + expenseRate),
      },
    ];

    const results: ScenarioResult[] =
      configurations.map((scenario) => {
        const monthlyCashFlow =
          scenario.income -
          scenario.expenses -
          settings.monthlySavings;

        let availableBalance =
          settings.startingBalance;

        let lowestBalance = availableBalance;

        let shortfallMonth: number | null =
          availableBalance < 0 ? 0 : null;

        for (
          let month = 1;
          month <= period;
          month++
        ) {
          availableBalance += monthlyCashFlow;

          // Apply emergency expense once.
          if (month === 1) {
            availableBalance -=
              settings.emergencyExpense;
          }

          lowestBalance = Math.min(
            lowestBalance,
            availableBalance
          );

          if (
            availableBalance < 0 &&
            shortfallMonth === null
          ) {
            shortfallMonth = month;
          }
        }

        return {
          key: scenario.key,
          name: scenario.name,
          color: scenario.color,

          monthlyIncome: scenario.income,

          monthlyExpenses: scenario.expenses,

          monthlyCashFlow,

          finalBalance: availableBalance,

          plannedSavings:
            settings.monthlySavings * period,

          lowestBalance,

          shortfallMonth,
        };
      });

    const chartData = Array.from(
      { length: period + 1 },
      (_, month) => {
        const emergency =
          month > 0
            ? settings.emergencyExpense
            : 0;

        return {
          month:
            month === 0
              ? "Start"
              : `Month ${month}`,

          optimistic:
            settings.startingBalance +
            results[0].monthlyCashFlow * month -
            emergency,

          baseline:
            settings.startingBalance +
            results[1].monthlyCashFlow * month -
            emergency,

          pessimistic:
            settings.startingBalance +
            results[2].monthlyCashFlow * month -
            emergency,
        };
      }
    );

    return {
      results,
      chartData,

      spread:
        results[0].finalBalance -
        results[2].finalBalance,

      riskCount: results.filter(
        (result) =>
          result.shortfallMonth !== null
      ).length,
    };
  }, [settings, period]);

  // ==========================================
  // Simulation controls
  // ==========================================

  const controls: {
    key: keyof ScenarioSettings;
    label: string;
    description: string;
    step: number;
    max?: number;
    suffix: string;
  }[] = [
    {
      key: "startingBalance",
      label: "Starting available balance",
      description: "Funds available for this simulation",
      step: 50,
      suffix: "$",
    },
    {
      key: "monthlyIncome",
      label: "Monthly income",
      description: "Expected monthly income",
      step: 50,
      suffix: "$",
    },
    {
      key: "monthlyExpenses",
      label: "Monthly expenses",
      description: "Exclude separate savings allocations",
      step: 50,
      suffix: "$",
    },
    {
      key: "incomeVariation",
      label: "Income variation",
      description: "Optimistic and pessimistic adjustment",
      step: 5,
      max: 100,
      suffix: "%",
    },
    {
      key: "expenseVariation",
      label: "Expense variation",
      description: "Potential increases or reductions",
      step: 5,
      max: 100,
      suffix: "%",
    },
    {
      key: "emergencyExpense",
      label: "Emergency expense",
      description: "One-time expense during month one",
      step: 50,
      suffix: "$",
    },
    {
      key: "monthlySavings",
      label: "Monthly savings allocation",
      description: "Funds reserved outside available cash",
      step: 25,
      suffix: "$",
    },
  ];

  return (
    <section className="holo-panel holo-scenario-panel">
      {/* Header */}

      <div className="holo-panel-header">
        <div>
          <span className="holo-eyebrow">
            PREDICTIVE FINANCIAL INTELLIGENCE
          </span>

          <h2>Financial Scenario Lab</h2>
        </div>

        <ChartNoAxesCombined
          size={25}
          color="#37e8ff"
        />
      </div>

      {/* Introduction */}

      <div className="holo-scenario-intro">
        <div className="holo-scenario-orb">
          <Activity size={32} />
        </div>

        <div>
          <strong>Explore your financial future</strong>

          <p>
            Simulate income changes, spending adjustments,
            emergency expenses and savings contributions
            without changing your actual financial records.
          </p>
        </div>
      </div>

      {/* Historical data status */}

      <div className="holo-scenario-data-notice">
        <Info size={19} />

        <div>
          <strong>
            {historical.sufficientData
              ? "Historical baseline available"
              : "Manual simulation mode"}
          </strong>

          <p>
            {historical.sufficientData
              ? "Income and expenses can be initialized from the previous three completed calendar months."
              : "Enter your expected monthly income and expenses manually. Three completed months with recorded activity and income are needed for a historical baseline."}
          </p>
        </div>
      </div>

      {/* Toolbar */}

      <div className="holo-scenario-toolbar">
        <div className="holo-scenario-period">
          {([3, 6, 12] as const).map(
            (value) => (
              <button
                key={value}
                type="button"
                aria-pressed={period === value}
                className={
                  period === value
                    ? "selected"
                    : ""
                }
                onClick={() => setPeriod(value)}
              >
                {value} months
              </button>
            )
          )}
        </div>

        <div className="holo-scenario-actions">
          <button
            type="button"
            disabled={!historical.sufficientData}
            onClick={loadHistoricalBaseline}
          >
            <Activity size={15} />
            Use history
          </button>

          <button
            type="button"
            onClick={resetSettings}
          >
            <RotateCcw size={15} />
            Reset
          </button>
        </div>
      </div>

      {/* Input controls */}

      <div className="holo-scenario-section-title">
        <SlidersHorizontal size={19} />
        <h3>Simulation settings</h3>
      </div>

      <div className="holo-scenario-controls">
        {controls.map((control) => (
          <label
            key={control.key}
            className="holo-scenario-control"
          >
            <span>{control.label}</span>

            <small>{control.description}</small>

            <div className="holo-scenario-input">
              {control.suffix === "$" && (
                <span>$</span>
              )}

              <input
                type="number"
                min={
                  control.key === "startingBalance"
                    ? undefined
                    : 0
                }
                max={control.max}
                step={control.step}
                value={settings[control.key]}
                onChange={(event) =>
                  updateSetting(
                    control.key,
                    Number(event.target.value)
                  )
                }
              />

              {control.suffix === "%" && (
                <span>%</span>
              )}
            </div>
          </label>
        ))}
      </div>

      {/* Projection chart */}

      <div className="holo-scenario-chart-panel">
        <div className="holo-scenario-section-title">
          <ChartNoAxesCombined size={20} />

          <h3>Projected available balance</h3>
        </div>

        <p>
          Compare all three scenarios over the next{" "}
          {period} months.
        </p>

        <div className="holo-scenario-chart">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <LineChart
              data={projection.chartData}
              margin={{
                top: 20,
                right: 20,
                bottom: 10,
                left: 5,
              }}
            >
              <CartesianGrid
                stroke="rgba(110,130,180,0.12)"
                strokeDasharray="4 4"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                stroke="#91a8c6"
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                stroke="#91a8c6"
                tick={{ fontSize: 11 }}
                tickFormatter={compactMoney}
                tickLine={false}
                axisLine={false}
                width={65}
              />

              <Tooltip
                formatter={(value) =>
                  money(Number(value))
                }
                contentStyle={{
                  background: "#101d32",
                  border:
                    "1px solid rgba(55,232,255,0.25)",
                  borderRadius: "12px",
                  color: "#f3f8ff",
                }}
              />

              <Legend />

              <ReferenceLine
                y={0}
                stroke="#ff648c"
                strokeDasharray="5 5"
              />

              <Line
                type="linear"
                dataKey="optimistic"
                name="Optimistic"
                stroke="#7affdc"
                strokeWidth={3}
                dot={{ r: 3 }}
                activeDot={{ r: 6 }}
              />

              <Line
                type="linear"
                dataKey="baseline"
                name="Baseline"
                stroke="#37e8ff"
                strokeWidth={3}
                dot={{ r: 3 }}
                activeDot={{ r: 6 }}
              />

              <Line
                type="linear"
                dataKey="pessimistic"
                name="Pessimistic"
                stroke="#ff648c"
                strokeWidth={3}
                dot={{ r: 3 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Scenario comparison cards */}

      <div className="holo-scenario-results">
        {projection.results.map((result) => {
          const Icon =
            result.key === "optimistic"
              ? TrendingUp
              : result.key === "pessimistic"
                ? TrendingDown
                : Activity;

          return (
            <article
              key={result.key}
              className={`holo-scenario-result ${result.key}`}
            >
              <div className="holo-scenario-result-header">
                <Icon size={23} />

                <span>{result.name}</span>
              </div>

              <small>
                Projected available balance
              </small>

              <strong className="holo-scenario-final">
                {money(result.finalBalance)}
              </strong>

              <div className="holo-scenario-result-details">
                <div>
                  <span>Monthly income</span>
                  <strong>
                    {money(result.monthlyIncome)}
                  </strong>
                </div>

                <div>
                  <span>Monthly expenses</span>
                  <strong>
                    {money(result.monthlyExpenses)}
                  </strong>
                </div>

                <div>
                  <span>Monthly cash flow</span>

                  <strong
                    className={
                      result.monthlyCashFlow >= 0
                        ? "positive"
                        : "negative"
                    }
                  >
                    {money(result.monthlyCashFlow)}
                  </strong>
                </div>

                <div>
                  <span>Planned savings</span>

                  <strong>
                    {money(result.plannedSavings)}
                  </strong>
                </div>

                <div>
                  <span>Lowest available balance</span>

                  <strong>
                    {money(result.lowestBalance)}
                  </strong>
                </div>
              </div>

              {result.shortfallMonth !== null ? (
                <div className="holo-scenario-status warning">
                  <AlertTriangle size={16} />

                  <span>
                    {result.shortfallMonth === 0
                      ? "Starting balance is negative"
                      : `Potential shortfall in month ${result.shortfallMonth}`}
                  </span>
                </div>
              ) : (
                <div className="holo-scenario-status healthy">
                  <Wallet size={16} />

                  <span>
                    No projected month-end shortfall
                  </span>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Summary metrics */}

      <div className="holo-scenario-summary">
        <div>
          <ChartNoAxesCombined
            size={20}
            color="#37e8ff"
          />

          <small>Scenario outcome range</small>

          <strong>
            {money(projection.spread)}
          </strong>
        </div>

        <div>
          <PiggyBank
            size={20}
            color="#7affdc"
          />

          <small>Total planned savings</small>

          <strong>
            {money(
              settings.monthlySavings * period
            )}
          </strong>
        </div>

        <div>
          <AlertTriangle
            size={20}
            color="#ffcf70"
          />

          <small>Scenarios with shortfalls</small>

          <strong>
            {projection.riskCount}/3
          </strong>
        </div>
      </div>

      {/* Financial risk notice */}

      {projection.riskCount > 0 && (
        <div className="holo-scenario-risk-notice">
          <AlertTriangle size={23} />

          <div>
            <strong>
              Potential financial shortfall
            </strong>

            <p>
              At least one scenario projects a negative
              available balance. Review the starting
              balance, monthly expenses and planned
              savings before relying on this simulation.
            </p>
          </div>
        </div>
      )}

      {/* Disclaimer */}

      <p className="holo-scenario-disclaimer">
        These projections assume constant monthly income,
        expenses and savings allocations. Emergency
        expenses occur once during the first month.
        Savings allocations reduce available cash but
        are not treated as spending. Planned savings
        may not be affordable in every scenario.
        Projections exclude investment returns,
        interest, taxes and unrecorded obligations.
        No actual transactions, savings goals or
        wallet balances are modified.
      </p>
    </section>
  );
}
