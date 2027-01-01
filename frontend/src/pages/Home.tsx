
import { lazy, Suspense, useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  Gem,
  Wallet,
  Target,
  TrendingUp,
  ArrowUpRight,
  Sparkles,
  Play,
  Pause,
} from "lucide-react";

import {
  useFinance,
  money,
} from "../context/FinanceContext";

import "../styles/crystal-home.css";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Crystal Home
// ==========================================

const CrystalVault = lazy(
  () => import("../components/immersive/CrystalVault.tsx"),
);

export default function Home() {
  const navigate = useNavigate();

  const {
    totals,
    totalGoalSavings,
  } = useFinance();

  const [motion, setMotion] = useState(false);


useEffect(() => {
  const preference = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  const handleChange = () => {
    if (preference.matches) {
      setMotion(false);
    }
  };

  preference.addEventListener(
    "change",
    handleChange,
  );

  return () => {
    preference.removeEventListener(
      "change",
      handleChange,
    );
  };
}, []);

  const destinations = [
    {
      title: "Crystal Wallet",
      description: "Explore your financial balance",
      value: money(totals.balance),
      icon: Wallet,
      path: "/wallet",
      color: "emerald",
    },
    {
      title: "Savings",
      description: "Build your future",
      value: money(totalGoalSavings),
      icon: Target,
      path: "/savings",
      color: "gold",
    },
    {
      title: "Future Lab",
      description: "Explore financial possibilities",
      value: "Explore",
      icon: TrendingUp,
      path: "/future-lab",
      color: "glacier",
    },
  ];

  return (
    <div className="crystal-home">

      {/* WELCOME */}

      <header className="crystal-home-welcome">
        <div>
          <span className="crystal-home-eyebrow">
            <Sparkles size={15} />
            YOUR FINANCIAL UNIVERSE
          </span>

          <h1>Build something beautiful.</h1>

          <p>
            Every financial decision shapes
            your future. Watch yours take form.
          </p>
        </div>

        <div className="crystal-home-edition">
          <Gem size={17} />
          Crystal Edition
        </div>
      </header>

      {/* INTERACTIVE CRYSTAL VAULT */}

      <section className="crystal-home-hero">

        <div className="crystal-home-information">

          <span className="crystal-home-eyebrow">
            YOUR PERSONAL VAULT
          </span>

          <h2>Wealth in motion.</h2>

          <p>
            Your financial world, transformed
            into an interactive crystal.
          </p>

          <div className="crystal-home-balance">

            <span>Recorded balance</span>

            <strong
              className={
                totals.balance < 0
                  ? "negative"
                  : ""
              }
            >
              {money(totals.balance)}
            </strong>

          </div>

          <div className="crystal-home-cashflow">

            <div>
              <span>Income</span>
              <strong>
                {money(totals.income)}
              </strong>
            </div>

            <div>
              <span>Expenses</span>
              <strong>
                {money(totals.expenses)}
              </strong>
            </div>

          </div>

          <button
            type="button"
            className="crystal-home-primary"
            onClick={() => navigate("/wallet")}
          >
            Explore your wallet
            <ArrowUpRight size={18} />
          </button>

        </div>

        {/* 3D ENVIRONMENT */}

        <div className="crystal-home-visual">

          <div className="crystal-home-visual-top">

            <span>
              <span className="crystal-live-dot" />
              Interactive vault
            </span>

            <button
              type="button"
              className="crystal-motion-button"
              aria-label={
                motion
                  ? "Pause crystal animation"
                  : "Resume crystal animation"
              }
              onClick={() =>
                setMotion((previous) => !previous)
              }
            >
              {motion
                ? <Pause size={16} />
                : <Play size={16} />
              }

              {motion ? "Pause" : "Animate"}
            </button>

          </div>

          <Suspense
            fallback={
              <div className="crystal-home-loading">
                <Gem size={42} />

                <span>
                  Awakening your crystal...
                </span>
              </div>
            }
          >
            <CrystalVault
              balance={totals.balance}
              income={totals.income}
              expenses={totals.expenses}
              savings={totalGoalSavings}
              motion={motion}
              onExplore={(path) => navigate(path)}
            />
          </Suspense>

        </div>

      </section>

      {/* FINANCIAL DESTINATIONS */}

      <section className="crystal-home-destinations">

        <div className="crystal-home-section-heading">
          <span className="crystal-home-eyebrow">
            EXPLORE YOUR WORLD
          </span>

          <h2>Your financial spaces</h2>
        </div>

        <div className="crystal-home-destination-grid">

          {destinations.map((destination) => {
            const Icon = destination.icon;

            return (
              <button
                key={destination.path}
                type="button"
                className={
                  `crystal-destination ${destination.color}`
                }
                onClick={() =>
                  navigate(destination.path)
                }
              >
                <div className="crystal-destination-top">

                  <div className="crystal-destination-icon">
                    <Icon size={24} />
                  </div>

                  <ArrowUpRight size={18} />

                </div>

                <h3>{destination.title}</h3>

                <p>{destination.description}</p>

                <strong>{destination.value}</strong>

              </button>
            );
          })}

        </div>

      </section>

      <footer className="crystal-home-footer">
        <Gem size={15} />

        Your crystal reflects locally recorded
        financial information.
      </footer>

    </div>
  );
}
