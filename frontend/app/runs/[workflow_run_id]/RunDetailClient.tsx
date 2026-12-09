"use client";

import { AuthGuard } from "@dome-layer/dome-ui";
import { usePathname } from "next/navigation";
import { idFromPath } from "@/lib/routeId";
import Link from "next/link";
import { useRun } from "@/hooks/useRuns";
import { DecisionPanel } from "@/components/DecisionPanel";
import { Badge, DecisionBadge, formatMoney, severityColor } from "@/components/ui";
import { percent, useIntlLocale, useT } from "@/lib/i18n";
import { roleLabel, statusLabel } from "@/lib/messages";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section
      className="rounded-dome-card p-5 mb-4"
      style={{ background: "var(--color-bg-base)", border: "1px solid var(--color-border-default)" }}
    >
      <h2 className="text-sm font-semibold mb-3" style={{ color: "var(--color-text-primary)" }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function RunDetailClient() {
  const id = idFromPath(usePathname());
  const { run, loading, error } = useRun(id);
  const t = useT();
  const intl = useIntlLocale();
  const f = t.detail.fields;
  const money = (amount: number | null, currency: string | null) =>
    formatMoney(amount, currency, intl, t.notAvailable);

  const inv = run?.invoice ?? null;
  const decision = run?.decision ?? null;
  const council = run?.council ?? null;
  const canDecide = run?.status === "pending_approval" || run?.status === "council";

  const fields: Array<[string, string | null | undefined]> = inv
    ? [
        [f.invoiceNumber, inv.invoice_number],
        [f.vendor, inv.vendor_name],
        [f.amount, money(inv.amount, inv.currency)],
        [f.category, inv.category],
        [f.country, inv.country],
        [f.vatId, inv.vat_id],
        [f.poNumber, inv.po_number],
        [f.invoiceDate, inv.invoice_date],
        [f.dueDate, inv.due_date],
        [f.confidence, percent(inv.overall_confidence, intl)],
      ]
    : [];

  return (
    <AuthGuard>
      <main className="flex-1 max-w-[820px] mx-auto w-full px-6 md:px-8 py-10">
        <Link
          href="/"
          className="text-sm"
          style={{ color: "var(--color-text-accent)" }}
        >
          {t.detail.back}
        </Link>

        {loading && (
          <p className="text-sm mt-6" style={{ color: "var(--color-text-secondary)" }}>
            {t.loading}
          </p>
        )}
        {error && (
          <p className="text-sm mt-6" style={{ color: "var(--color-error)" }}>
            {error}
          </p>
        )}

        {run && (
          <>
            <div className="flex items-start justify-between gap-4 mt-4 mb-6">
              <div>
                <h1
                  className="text-xl font-semibold tracking-dome-tight"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {inv?.vendor_name ?? t.queue.unknownVendor}
                </h1>
                <p className="text-xs mt-1" style={{ color: "var(--color-text-secondary)" }}>
                  {run.workflow_run_id} · {statusLabel(t, run.status)}
                </p>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold" style={{ color: "var(--color-text-primary)" }}>
                  {money(inv?.amount ?? null, inv?.currency ?? null)}
                </div>
                {decision && (
                  <div className="mt-1 flex gap-2 justify-end">
                    <DecisionBadge decision={decision.decision} />
                    {decision.required_role && (
                      <Badge label={t.signOff(roleLabel(t, decision.required_role))} color="var(--color-warning)" />
                    )}
                  </div>
                )}
              </div>
            </div>

            <Section title={t.detail.extracted}>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-2">
                {fields.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-3 text-sm">
                    <dt style={{ color: "var(--color-text-secondary)" }}>{label}</dt>
                    <dd className="text-right" style={{ color: "var(--color-text-primary)" }}>
                      {value || t.notAvailable}
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>

            {decision && (
              <Section title={t.detail.policy}>
                {decision.flags.length === 0 && (
                  <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                    {t.detail.noRules}
                  </p>
                )}
                <ul className="space-y-2">
                  {decision.flags.map((f) => (
                    <li key={f.rule_id} className="flex gap-2 text-sm">
                      <span
                        className="mt-1 h-2 w-2 rounded-full shrink-0"
                        style={{ background: severityColor(f.severity) }}
                        aria-hidden
                      />
                      <span>
                        <span className="font-medium" style={{ color: "var(--color-text-primary)" }}>
                          {f.rule_id}
                        </span>
                        <span style={{ color: "var(--color-text-secondary)" }}>: {f.message}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {council && (
              <Section title={t.detail.council}>
                {council.verdict && (
                  <p className="text-sm mb-2" style={{ color: "var(--color-text-primary)" }}>
                    {council.verdict}
                  </p>
                )}
                {typeof council.consensus_confidence === "number" && (
                  <p className="text-xs mb-2" style={{ color: "var(--color-text-secondary)" }}>
                    {t.detail.consensus(percent(council.consensus_confidence, intl))}
                  </p>
                )}
                {council.recommendation && (
                  <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                    <span className="font-medium">{t.detail.recommendation} </span>
                    {council.recommendation}
                  </p>
                )}
                {council.dissenting_views && council.dissenting_views.length > 0 && (
                  <p className="text-xs mt-2" style={{ color: "var(--color-text-tertiary)" }}>
                    {t.detail.dissent} {council.dissenting_views.join("; ")}
                  </p>
                )}
              </Section>
            )}

            {canDecide ? (
              <DecisionPanel workflowRunId={run.workflow_run_id} />
            ) : (
              run.status !== "received" &&
              run.status !== "extracted" && (
                <p className="text-sm mt-4" style={{ color: "var(--color-text-secondary)" }}>
                  {t.detail.runIs(statusLabel(t, run.status), run.decision_note ?? null)}
                </p>
              )
            )}
          </>
        )}
      </main>
    </AuthGuard>
  );
}
