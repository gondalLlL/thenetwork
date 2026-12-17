import { describe, expect, test } from "vitest";
import { isVoipLineType } from "../src/accounts.ts";

describe("plat-voip-ephemeral", () => {
  test("plat-voip-ephemeral", () => {
    expect(isVoipLineType("ephemeral")).toBe(true);
    expect(isVoipLineType("ephemeral_number")).toBe(true);
    expect(isVoipLineType("ephemeralnumber")).toBe(true);
    expect(isVoipLineType(" Ephemeral Number ")).toBe(true);
    expect(isVoipLineType("ephemeral-number")).toBe(true);
    expect(isVoipLineType("mobile")).toBe(false);
    expect(isVoipLineType("landline")).toBe(false);
    expect(isVoipLineType(null)).toBe(false);
    expect(isVoipLineType(undefined)).toBe(false);
    expect(isVoipLineType("")).toBe(false);
  });
});
