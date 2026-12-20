import { describe, expect, it } from "vitest";
import { formatRubles, order, sumKopecks } from "./order";

describe("order fixture", () => {
  it("parses ten positions: nine matched and one pending", () => {
    expect(order.number).toBe("853933");
    expect(order.items).toHaveLength(10);
    expect(order.items.filter((item) => item.status === "matched")).toHaveLength(
      9,
    );
    expect(order.items.filter((item) => item.status === "pending")).toHaveLength(
      1,
    );
  });

  it("keeps the pending position without an offer", () => {
    const pending = order.items.find((item) => item.status === "pending");
    expect(pending).toBeDefined();
    expect(pending?.clientName).toBe("Тройник DN160/110 45°");
    expect(pending?.supplierName).toBeNull();
    expect(pending?.supplierSku).toBeNull();
    expect(pending?.unitPriceKopecks).toBeNull();
    expect(pending?.lineTotalKopecks).toBeNull();
    expect(pending?.shippingEta).toBeNull();
  });

  it("matches the stated total only for offered positions", () => {
    const offered = order.items.filter((item) => item.status === "matched");
    expect(sumKopecks(offered)).toBe(order.totalKopecks);
    expect(order.totalKopecks).toBe(13_178_600);
    expect(sumKopecks([...offered, ...order.items.filter((item) => item.status === "pending")])).toBe(
      order.totalKopecks,
    );
  });

  it("formats kopecks as rubles and keeps a missing amount explicit", () => {
    expect(formatRubles(13_178_600)).toBe("131\u00A0786\u00A0₽");
    expect(formatRubles(203_800)).toBe("2\u00A0038\u00A0₽");
    expect(formatRubles(86_210)).toBe("862,10\u00A0₽");
    expect(formatRubles(null)).toBe("—");
  });
});
