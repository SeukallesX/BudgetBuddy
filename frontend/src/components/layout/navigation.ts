
// ==========================================
// BUDGETBUDDY HOLO 3.0 — CRYSTAL EDITION
// Central Navigation Configuration
// ==========================================

export type ViewName =
  | "dashboard"
  | "wallet"
  | "transactions"
  | "goals"
  | "analytics"
  | "health"
  | "future"
  | "advisor"
  | "settings";

export const VIEW_PATHS: Record<ViewName, string> = {
  dashboard: "/",
  wallet: "/wallet",
  transactions: "/transactions",
  goals: "/savings",
  analytics: "/analytics",
  health: "/health",
  future: "/future-lab",
  advisor: "/advisor",
  settings: "/settings",
};

export const VIEW_TITLES: Record<ViewName, string> = {
  dashboard: "Home",
  wallet: "Wallet",
  transactions: "Transactions",
  goals: "Savings",
  analytics: "Analytics",
  health: "Financial Health",
  future: "Future Lab",
  advisor: "AI Advisor",
  settings: "Settings",
};

export function getViewFromPath(
  pathname: string,
): ViewName {
  const normalizedPath =
    pathname.replace(/\/+$/, "") || "/";

  const match = (
    Object.keys(VIEW_PATHS) as ViewName[]
  ).find(
    (view) => VIEW_PATHS[view] === normalizedPath,
  );

  return match ?? "dashboard";
}
