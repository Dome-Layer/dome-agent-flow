"use client";

import type { Decision } from "@/types/runs";
import { useT } from "@/lib/i18n";

export function formatMoney(
  amount: number | null,
  currency: string | null,
  intl = "en-GB",
  na = "N/A",
): string {
  if (amount == null) return na;
  try {
    return new Intl.NumberFormat(intl, {
      style: "currency",
      currency: currency || "EUR",
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency ?? ""}`.trim();
  }
}

const DECISION_COLOR: Record<Decision, string> = {
  auto_approve: "var(--color-success)",
  route_to_council: "var(--color-text-accent)",
  require_human: "var(--color-warning)",
  reject: "var(--color-error)",
};

export function Badge({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-dome"
      style={{ color, border: `1px solid ${color}` }}
    >
      {label}
    </span>
  );
}

export function DecisionBadge({ decision }: { decision: Decision }) {
  const t = useT();
  return <Badge label={t.decision[decision] ?? decision} color={DECISION_COLOR[decision]} />;
}

export function severityColor(severity: string): string {
  if (severity === "error") return "var(--color-error)";
  if (severity === "warning") return "var(--color-warning)";
  return "var(--color-text-tertiary)";
}
