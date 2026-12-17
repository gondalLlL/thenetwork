import { describe, expect, test } from "vitest";
import { whatYouBuilt } from "../src/view.ts";

describe("cap-view-plural-radius-oasis", () => {
  test("cap-view-plural-radius-oasis", () => {
    const entry = (id: string, label: string) => ({ id, member: "a", t: 1, category: "organizing", sign: 1, amount: 4, base: 4, multiplier: 1, provenance: { eventId: id, eventType: "organized", counterparts: [], confirmedBy: [], outcome: "organized", label } }) as never;
    expect(whatYouBuilt([entry("e1", "radius"), entry("e2", "radius")])).toContain("2 radii");
    expect(whatYouBuilt([entry("e3", "oasis"), entry("e4", "oasis")])).toContain("2 oases");
    expect(whatYouBuilt([entry("e5", "Radius"), entry("e6", "Radius")])).toContain("2 Radii");
    expect(whatYouBuilt([entry("e7", "radius")])).toContain("a radius");
    expect(whatYouBuilt([entry("e8", "API"), entry("e9", "API")])).toContain("2 APIs");
    expect(whatYouBuilt([entry("e10", "New York"), entry("e11", "New York")])).toContain("2 New Yorks");
    expect(whatYouBuilt([entry("e12", "university")])).toContain("a university");
    expect(whatYouBuilt([entry("e13", "apple")])).toContain("an apple");
  });
});
