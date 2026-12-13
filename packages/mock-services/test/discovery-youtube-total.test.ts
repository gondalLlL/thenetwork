import { afterEach, describe, expect, it } from "vitest";
import { startMockServices, type MockServicesServer } from "../src/index.ts";
describe("mock YouTube discovery totals", () => {
  const servers: MockServicesServer[] = [];
  afterEach(async () => { while (servers.length > 0) await servers.pop()!.stop(true); });
  it("reports totalResults beyond the page and trims channel_id", async () => {
    const mock = await startMockServices({ seed: 271 });
    servers.push(mock);
    const res = await fetch(`${mock.url}/discovery/youtube?channel_id=%20UC1%20&limit=1`);
    expect(res.status).toBe(200);
    const xml = await res.text();
    expect(xml).toContain("<yt:channelId>UC1</yt:channelId>");
    const total = Number(/<opensearch:totalResults>(\d+)<\/opensearch:totalResults>/.exec(xml)?.[1]);
    expect(total).toBeGreaterThan(1);
    expect(xml).toContain("<opensearch:itemsPerPage>1</opensearch:itemsPerPage>");
  });
});
