import { describe, expect, it } from "vitest";
import { order, formatRubles } from "./order";

describe("buyer order adapter", () => {
  it("loads the supplied order with nine matched and one pending item", () => {
    expect(order.number).toBe("853933");
    expect(order.items).toHaveLength(10);
    expect(
      order.items.filter((item) => item.status === "matched"),
    ).toHaveLength(9);
    expect(
      order.items.filter((item) => item.status === "pending"),
    ).toHaveLength(1);
  });

  it("formats currency from kopecks and preserves a missing amount", () => {
    expect(formatRubles(order.totalKopecks)).toBe("131 786 ₽");
    expect(formatRubles(null)).toBe("—");
  });

  it("keeps pending lines outside the supplied invoice total", () => {
    const calculated = order.items.reduce(
      (sum, item) => sum + (item.lineTotalKopecks ?? 0),
      0,
    );
    expect(calculated).toBe(order.totalKopecks);
  });
});
