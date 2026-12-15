import { describe, expect, test } from "vitest";
import { checkArgs } from "../src/tools.ts";
import { defaultApps } from "../src/apps.ts";

describe("mcp-prepare-home-city-snake", () => {
  test("mcp-prepare-home-city-snake", () => {
    const host = defaultApps().slop;
    const result = checkArgs("prepare_signup", { firstName: "Ana", home_city: "nyc" }, ["slop"], host);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.draft?.homeCity).toBe("nyc");
  });
});
