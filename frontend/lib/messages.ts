import type { Catalogue } from "@dome-layer/dome-ui";
import type { Decision } from "@/types/runs";

/**
 * Agent Flow's approver page in the four site languages (roadmap row "tools in every site
 * language", design note dome-docs/sprints/SPRINT_TL_TOOL_LANGUAGES.md). English is the source
 * type, so a key missing from another language fails the type check. The register follows
 * domelayer.com: Sie in German, u in Dutch, voi in Italian. Tool names never translate.
 *
 * What the run holds is a record and is shown as written: the extracted invoice values, the rule
 * ids and their messages, and the council's brief. Only the labels around them are worded here.
 */

export type RunStatus = "received" | "extracted" | "council" | "pending_approval" | "approved" | "rejected";
export type Role = "manager" | "director" | "cfo";

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

/**
 * ": note." after a run's status, or "." with no note. A note the approver already ended with a
 * full stop (or ? ! …) keeps its own ending, so the sentence never closes on "..".
 */
export function closeNote(note: string | null): string {
  const text = note?.trim();
  if (!text) return ".";
  return /[.!?…]$/.test(text) ? `: ${text}` : `: ${text}.`;
}

const en = {
  nav: { approvals: "Approvals" },
  notAvailable: "N/A",
  loading: "Loading…",
  decision: {
    auto_approve: "Auto-approved",
    route_to_council: "Council review",
    require_human: "Needs approval",
    reject: "Rejected",
  } as Record<Decision, string>,
  status: {
    received: "received",
    extracted: "extracted",
    council: "with the council",
    pending_approval: "waiting for approval",
    approved: "approved",
    rejected: "rejected",
  } as Record<RunStatus, string>,
  role: { manager: "Manager", director: "Director", cfo: "CFO" } as Record<Role, string>,
  signOff: (role: string) => `${role} sign-off`,
  queue: {
    title: "Pending approvals",
    intro: "Invoices the governed agent flow has routed to a human for sign-off.",
    empty: "Nothing waiting for approval right now.",
    unknownVendor: "Unknown vendor",
    rulesTriggered: (n: number, s: string) => `${s} ${plural(n, "rule", "rules")} triggered`,
    councilConsulted: "Council consulted",
  },
  detail: {
    back: "← Back to approvals",
    extracted: "Extracted invoice (Document Intelligence)",
    fields: {
      invoiceNumber: "Invoice #",
      vendor: "Vendor",
      amount: "Amount",
      category: "Category",
      country: "Vendor country",
      vatId: "VAT id",
      poNumber: "PO number",
      invoiceDate: "Invoice date",
      dueDate: "Due date",
      confidence: "Extraction confidence",
    },
    policy: "Policy evaluation (rules engine)",
    noRules: "No rules triggered.",
    council: "Council decision brief (LLM Council)",
    consensus: (pct: string) => `Consensus confidence: ${pct}`,
    recommendation: "Recommendation:",
    dissent: "Dissent:",
    runIs: (status: string, note: string | null) => `This run is ${status}${closeNote(note)}`,
  },
  decide: {
    noteLabel: "Approval note (recorded in the audit trail)",
    notePlaceholder: "Reason for the decision…",
    approve: "Approve",
    reject: "Reject",
    failed: "Failed to submit decision",
  },
};

export type Messages = typeof en;

const it: Messages = {
  nav: { approvals: "Approvazioni" },
  notAvailable: "N/D",
  loading: "Caricamento…",
  decision: {
    auto_approve: "Approvata in automatico",
    route_to_council: "Esame del Council",
    require_human: "Da approvare",
    reject: "Respinta",
  },
  status: {
    received: "ricevuta",
    extracted: "estratta",
    council: "all'esame del Council",
    pending_approval: "in attesa di approvazione",
    approved: "approvata",
    rejected: "respinta",
  },
  role: { manager: "Manager", director: "Direttore", cfo: "CFO" },
  signOff: (role) => `Firma: ${role}`,
  queue: {
    title: "Approvazioni in attesa",
    intro: "Fatture che il flusso governato ha inoltrato a una persona per la firma.",
    empty: "Al momento non c'è nulla da approvare.",
    unknownVendor: "Fornitore sconosciuto",
    rulesTriggered: (n, s) => `${s} ${plural(n, "regola attivata", "regole attivate")}`,
    councilConsulted: "Council consultato",
  },
  detail: {
    back: "← Torna alle approvazioni",
    extracted: "Fattura estratta (Document Intelligence)",
    fields: {
      invoiceNumber: "N. fattura",
      vendor: "Fornitore",
      amount: "Importo",
      category: "Categoria",
      country: "Paese del fornitore",
      vatId: "Partita IVA",
      poNumber: "N. ordine d'acquisto",
      invoiceDate: "Data fattura",
      dueDate: "Scadenza",
      confidence: "Affidabilità dell'estrazione",
    },
    policy: "Valutazione delle regole (motore di regole)",
    noRules: "Nessuna regola attivata.",
    council: "Sintesi della decisione (LLM Council)",
    consensus: (pct) => `Affidabilità del consenso: ${pct}`,
    recommendation: "Raccomandazione:",
    dissent: "Pareri contrari:",
    runIs: (status, note) => `Questa esecuzione è ${status}${closeNote(note)}`,
  },
  decide: {
    noteLabel: "Nota di approvazione (registrata nella traccia di audit)",
    notePlaceholder: "Motivo della decisione…",
    approve: "Approva",
    reject: "Respingi",
    failed: "Invio della decisione non riuscito",
  },
};

const nl: Messages = {
  nav: { approvals: "Goedkeuringen" },
  notAvailable: "n.v.t.",
  loading: "Laden…",
  decision: {
    auto_approve: "Automatisch goedgekeurd",
    route_to_council: "Beoordeling door Council",
    require_human: "Goedkeuring nodig",
    reject: "Afgewezen",
  },
  status: {
    received: "ontvangen",
    extracted: "uitgelezen",
    council: "bij de Council",
    pending_approval: "in afwachting van goedkeuring",
    approved: "goedgekeurd",
    rejected: "afgewezen",
  },
  role: { manager: "Manager", director: "Directeur", cfo: "CFO" },
  signOff: (role) => `Akkoord: ${role}`,
  queue: {
    title: "Openstaande goedkeuringen",
    intro: "Facturen die de beheerste agent flow voor akkoord naar een mens heeft gestuurd.",
    empty: "Er wacht nu niets op goedkeuring.",
    unknownVendor: "Onbekende leverancier",
    rulesTriggered: (n, s) => `${s} ${plural(n, "regel", "regels")} geactiveerd`,
    councilConsulted: "Council geraadpleegd",
  },
  detail: {
    back: "← Terug naar goedkeuringen",
    extracted: "Uitgelezen factuur (Document Intelligence)",
    fields: {
      invoiceNumber: "Factuurnr.",
      vendor: "Leverancier",
      amount: "Bedrag",
      category: "Categorie",
      country: "Land van leverancier",
      vatId: "Btw-nummer",
      poNumber: "Inkoopordernr.",
      invoiceDate: "Factuurdatum",
      dueDate: "Vervaldatum",
      confidence: "Betrouwbaarheid van uitlezen",
    },
    policy: "Beleidstoets (regelengine)",
    noRules: "Geen regels geactiveerd.",
    council: "Beslisnotitie van de Council (LLM Council)",
    consensus: (pct) => `Betrouwbaarheid van de consensus: ${pct}`,
    recommendation: "Aanbeveling:",
    dissent: "Afwijkende meningen:",
    runIs: (status, note) => `Deze run is ${status}${closeNote(note)}`,
  },
  decide: {
    noteLabel: "Toelichting (vastgelegd in de audittrail)",
    notePlaceholder: "Reden voor de beslissing…",
    approve: "Goedkeuren",
    reject: "Afwijzen",
    failed: "De beslissing kon niet worden verstuurd",
  },
};

const de: Messages = {
  nav: { approvals: "Freigaben" },
  notAvailable: "k. A.",
  loading: "Wird geladen…",
  decision: {
    auto_approve: "Automatisch freigegeben",
    route_to_council: "Prüfung durch den Council",
    require_human: "Freigabe nötig",
    reject: "Abgelehnt",
  },
  status: {
    received: "eingegangen",
    extracted: "ausgelesen",
    council: "beim Council",
    pending_approval: "zur Freigabe offen",
    approved: "freigegeben",
    rejected: "abgelehnt",
  },
  role: { manager: "Manager", director: "Direktor", cfo: "CFO" },
  signOff: (role) => `Freigabe: ${role}`,
  queue: {
    title: "Offene Freigaben",
    intro: "Rechnungen, die der kontrollierte Agent Flow einem Menschen zur Freigabe vorgelegt hat.",
    empty: "Derzeit wartet nichts auf eine Freigabe.",
    unknownVendor: "Unbekannter Lieferant",
    rulesTriggered: (n, s) => `${s} ${plural(n, "Regel", "Regeln")} ausgelöst`,
    councilConsulted: "Council befragt",
  },
  detail: {
    back: "← Zurück zu den Freigaben",
    extracted: "Ausgelesene Rechnung (Document Intelligence)",
    fields: {
      invoiceNumber: "Rechnungsnr.",
      vendor: "Lieferant",
      amount: "Betrag",
      category: "Kategorie",
      country: "Land des Lieferanten",
      vatId: "USt-IdNr.",
      poNumber: "Bestellnr.",
      invoiceDate: "Rechnungsdatum",
      dueDate: "Fälligkeit",
      confidence: "Konfidenz der Extraktion",
    },
    policy: "Richtlinienprüfung (Regelwerk)",
    noRules: "Keine Regel ausgelöst.",
    council: "Entscheidungsvorlage des Councils (LLM Council)",
    consensus: (pct) => `Konfidenz des Konsenses: ${pct}`,
    recommendation: "Empfehlung:",
    dissent: "Abweichende Meinungen:",
    runIs: (status, note) => `Dieser Lauf ist ${status}${closeNote(note)}`,
  },
  decide: {
    noteLabel: "Begründung (wird im Prüfpfad gespeichert)",
    notePlaceholder: "Grund für die Entscheidung…",
    approve: "Freigeben",
    reject: "Ablehnen",
    failed: "Die Entscheidung konnte nicht gesendet werden",
  },
};

export const MESSAGES: Catalogue<Messages> = { en, it, nl, de };

/** A role's label, or the role as written when the rules engine sends one this catalogue lacks. */
export function roleLabel(t: Messages, role: string): string {
  return t.role[role as Role] ?? role;
}

/** A run status's label, or the status as written. */
export function statusLabel(t: Messages, status: string): string {
  return t.status[status as RunStatus] ?? status;
}
