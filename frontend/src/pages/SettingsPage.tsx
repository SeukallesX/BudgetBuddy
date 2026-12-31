
import type { ReactNode } from "react";

import {
  Settings,
  SlidersHorizontal,
  Gem,
  Sparkles,
  ShieldCheck,
  Palette,
} from "lucide-react";

import "../styles/crystal-pages.css";
import "../styles/crystal-settings.css";

// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Crystal Control Studio
// ==========================================

type SettingsPageProps = {
  children: ReactNode;
};

export default function SettingsPage({
  children,
}: SettingsPageProps) {
  return (
    <div className="crystal-page crystal-settings-page">

      {/* PAGE INTRODUCTION */}

      <header className="crystal-page-intro">
        <div className="crystal-page-emblem">
          <Settings size={30} />
        </div>

        <div className="crystal-page-intro-content">
          <span className="crystal-eyebrow">
            PERSONAL ENVIRONMENT
          </span>

          <h1>Crystal Control Studio</h1>

          <p>
            Personalize your financial space
            and create an experience that
            feels uniquely yours.
          </p>
        </div>

        <div className="crystal-page-tag">
          <SlidersHorizontal size={15} />
          Personalization
        </div>
      </header>

      {/* CRYSTAL EDITION PREVIEW */}

      <section className="crystal-studio-preview">

        <div className="crystal-studio-art"
          aria-hidden="true"
        >
          <div className="studio-crystal studio-crystal-one" />
          <div className="studio-crystal studio-crystal-two" />
          <div className="studio-crystal studio-crystal-three" />
          <div className="studio-platform" />
        </div>

        <div className="crystal-studio-description">

          <span className="crystal-eyebrow">
            BUDGETBUDDY HOLO 3.0
          </span>

          <h2>Crystal Edition</h2>

          <p>
            A refined financial environment
            inspired by emerald glass,
            champagne gold, and luminous
            geometric architecture.
          </p>

          <div className="crystal-studio-palette">
            <span title="Emerald" />
            <span title="Champagne Gold" />
            <span title="Porcelain" />
            <span title="Glacier Blue" />
            <span title="Obsidian" />
          </div>

          <div className="crystal-studio-edition">
            <Gem size={16} />
            Crystal Edition
          </div>

        </div>

      </section>

      {/* PERSONALIZATION CATEGORIES */}

      <section className="crystal-studio-categories">

        <article>
          <Palette size={24} />
          <h3>Appearance</h3>
          <p>
            Your visual environment and
            display preferences.
          </p>
        </article>

        <article>
          <Sparkles size={24} />
          <h3>Immersive effects</h3>
          <p>
            Motion, lighting, and
            holographic effects.
          </p>
        </article>

        <article>
          <ShieldCheck size={24} />
          <h3>Privacy and data</h3>
          <p>
            Your locally recorded
            financial information.
          </p>
        </article>

      </section>

      {/* EXISTING SETTINGS CONTROLS */}

      <section className="crystal-page-section">

        <div className="crystal-section-heading">
          <SlidersHorizontal size={20} />

          <div>
            <h2>Experience controls</h2>

            <p>
              Manage your existing
              BudgetBuddy preferences.
            </p>
          </div>
        </div>

        {children}

      </section>

      {/* FOOTER */}

      <footer className="crystal-page-footer">
        <ShieldCheck size={16} />

        <p>
          Appearance preferences are separate
          from your recorded financial data.
        </p>
      </footer>

    </div>
  );
}
