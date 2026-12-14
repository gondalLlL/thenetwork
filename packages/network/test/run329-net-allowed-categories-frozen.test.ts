import { describe, expect, test } from "vitest";
import { ALLOWED_CATEGORIES } from "../src/network.ts";

describe("net-allowed-categories-frozen", () => {
  test("net-allowed-categories-frozen", () => {
    expect(Object.isFrozen(ALLOWED_CATEGORIES)).toBe(true); expect(Object.isFrozen(ALLOWED_CATEGORIES.slop)).toBe(true);
    expect(ALLOWED_CATEGORIES.slop).toEqual(["romance"]); expect(ALLOWED_CATEGORIES.friends).toEqual(["social", "hobby"]);
  });
});
