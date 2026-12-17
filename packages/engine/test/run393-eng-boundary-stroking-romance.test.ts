import { describe, expect, test } from "vitest";
import { boundaryRelevance } from "../src/judgeCommon.ts";

describe("eng-boundary-stroking-romance", () => {
  test("eng-boundary-stroking-romance", () => {
    expect(boundaryRelevance(["no stroking"], { category: "romance", attendingCount: 2 })).toEqual(["category"]);
    expect(boundaryRelevance(["no stroking"], { category: "professional", attendingCount: 2 })).toEqual([]);
  });
});
