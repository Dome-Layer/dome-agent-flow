import { describe, expect, it } from "vitest";
import { MESSAGES, closeNote, roleLabel, statusLabel } from "./messages";

/** The shape of a catalogue, with functions and arrays reduced to markers, for comparing languages. */
function shape(value: unknown): unknown {
  if (typeof value === "function") return `fn/${value.length}`;
  if (Array.isArray(value)) return `array/${value.length}`;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, shape((value as Record<string, unknown>)[key])])
    );
  }
  return typeof value;
}

const LOCALES = ["en", "it", "nl", "de"] as const;

describe('Agent Flow catalogue (roadmap row "tools in every site language")', () => {
  it("has the same keys, functions and list lengths in every language", () => {
    const english = shape(MESSAGES.en);
    for (const locale of ["it", "nl", "de"] as const) {
      expect(shape(MESSAGES[locale]), locale).toEqual(english);
    }
  });

  it("labels every decision, run status and sign-off role the backend sends", () => {
    for (const locale of LOCALES) {
      const t = MESSAGES[locale];
      for (const d of ["auto_approve", "route_to_council", "require_human", "reject"] as const) {
        expect(t.decision[d], `${locale} ${d}`).toBeTruthy();
      }
      for (const s of ["received", "extracted", "council", "pending_approval", "approved", "rejected"]) {
        expect(t.status[s as keyof typeof t.status], `${locale} ${s}`).toBeTruthy();
      }
      for (const r of ["manager", "director", "cfo"]) {
        expect(roleLabel(t, r), `${locale} ${r}`).toBeTruthy();
      }
    }
  });

  it("shows an unknown role or status as written, and words the closing sentence", () => {
    expect(roleLabel(MESSAGES.de, "board")).toBe("board");
    expect(statusLabel(MESSAGES.it, "archived")).toBe("archived");
    expect(MESSAGES.de.detail.runIs(statusLabel(MESSAGES.de, "approved"), "ok")).toBe("Dieser Lauf ist freigegeben: ok.");
    expect(MESSAGES.en.detail.runIs(statusLabel(MESSAGES.en, "rejected"), null)).toBe("This run is rejected.");
  });
});

describe("run sentence", () => {
  it("never ends on a double full stop", () => {
    expect(MESSAGES.de.detail.runIs("freigegeben", "Approved. PO matched.")).toBe(
      "Dieser Lauf ist freigegeben: Approved. PO matched.",
    );
    expect(MESSAGES.en.detail.runIs("approved", "PO matched")).toBe("This run is approved: PO matched.");
    expect(MESSAGES.it.detail.runIs("approvata", null)).toBe("Questa esecuzione è approvata.");
    expect(closeNote("  ")).toBe(".");
    expect(closeNote("Really?")).toBe(": Really?");
  });
});
