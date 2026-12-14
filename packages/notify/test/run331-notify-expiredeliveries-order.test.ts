import { describe, expect, test } from "vitest";
import { MemoryNotifyStore } from "../src/store.ts";

describe("notify-expiredeliveries-order", () => {
  test("notify-expiredeliveries-order", async () => {
    const store = new MemoryNotifyStore(); const a = await store.addItem({ personId: "p1", app: "friends", eventType: "plan", subjectId: "s1", urgency: "requested" as const, summary: "Dinner at 7." }, 1000); const b = await store.addItem({ ...{ personId: "p1", app: "friends", eventType: "plan", subjectId: "s1", urgency: "requested" as const, summary: "Dinner at 7." }, subjectId: "s2" }, 1000); await store.recordDelivery({ deliveryId: "ext_2", personId: "p1", itemIds: [b.item.id], target: "imessage", countsTowardCap: false, sentAt: 2000 }, 2); await store.recordDelivery({ deliveryId: "ext_1", personId: "p1", itemIds: [a.item.id], target: "imessage", countsTowardCap: false, sentAt: 1000 }, 2); expect((await store.expireDeliveries(3000, 4000)).map(d => d.deliveryId)).toEqual(["ext_1", "ext_2"]);
    expect(await store.expireDeliveries(3000, 4000)).toEqual([]);
  });
});
