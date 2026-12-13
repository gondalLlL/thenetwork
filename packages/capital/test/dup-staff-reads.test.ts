import { describe, expect, test } from "vitest";
import { CapitalLedger } from "../src/ledger.ts";
import { MemoryCapitalStore } from "../src/store.ts";
describe("CapitalLedger staff-read replay", () => {
  test("exact duplicate reads audit once", () => {
    const store = new MemoryCapitalStore();
    const read = { t: 1, staff: "s1", role: "support", reason: "ticket", member: "m1" as never };
    store.appendRead(read);
    store.appendRead({ ...read });
    store.appendRead({ ...read, reason: "follow-up" });
    const ledger = new CapitalLedger({}, { store });
    expect(ledger.audit()).toHaveLength(2);
  });
});
