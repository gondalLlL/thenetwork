import { describe, expect, test } from "vitest";
import { cosine, localEmbed } from "../src/embed.ts";

describe("eng-embed-negation-forswear", () => {
  test("eng-embed-negation-forswear", () => {
    expect(cosine(localEmbed("forswear coffee"), localEmbed("no coffee"))).toBeGreaterThan(cosine(localEmbed("forswear coffee"), localEmbed("coffee")));
    expect(cosine(localEmbed("forswears coffee"), localEmbed("no coffee"))).toBeGreaterThan(cosine(localEmbed("forswears coffee"), localEmbed("coffee")));
    expect(cosine(localEmbed("forsworn coffee"), localEmbed("no coffee"))).toBeGreaterThan(cosine(localEmbed("forsworn coffee"), localEmbed("coffee")));
    expect(cosine(localEmbed("forswearing coffee"), localEmbed("no coffee"))).toBeGreaterThan(cosine(localEmbed("forswearing coffee"), localEmbed("coffee")));
    expect(cosine(localEmbed("coffee"), localEmbed("coffee"))).toBe(1);
  });
});
