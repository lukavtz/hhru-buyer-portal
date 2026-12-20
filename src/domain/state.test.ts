import { describe, expect, it } from "vitest";
import {
  buildOrderView,
  parsePaymentStatus,
  parseProcessingStatus,
  PROCESSING_STATUSES,
} from "./state";

describe("buyer order view", () => {
  it("opens on the supplied fixture: 9 of 10 positions and 131 786 ₽", () => {
    const view = buildOrderView("partial");
    expect(view.matchedCount).toBe(9);
    expect(view.pendingCount).toBe(1);
    expect(view.totalKopecks).toBe(13_178_600);
    expect(view.invoiceReady).toBe(true);
  });

  it("projects every demo stage onto the same ten positions", () => {
    const matched = PROCESSING_STATUSES.map(
      (status) => buildOrderView(status).matchedCount,
    );
    const totals = PROCESSING_STATUSES.map(
      (status) => buildOrderView(status).totalKopecks,
    );

    expect(matched).toEqual([0, 4, 9, 10, 10]);
    expect(totals).toEqual([
      null,
      5_473_400,
      13_178_600,
      13_434_600,
      13_434_600,
    ]);
  });

  it("withholds the invoice until an offer exists", () => {
    expect(buildOrderView("received").invoiceReady).toBe(false);
    expect(buildOrderView("matching").invoiceReady).toBe(false);
    expect(buildOrderView("partial").invoiceReady).toBe(true);
    expect(buildOrderView("ready").invoiceReady).toBe(true);
    expect(buildOrderView("awaiting_confirmation").invoiceReady).toBe(true);
  });

  it("keeps payment independent from processing", () => {
    const unpaid = buildOrderView("partial", "unpaid");
    const paid = buildOrderView("partial", "paid");
    expect(unpaid.totalKopecks).toBe(paid.totalKopecks);
    expect(unpaid.matchedCount).toBe(paid.matchedCount);
  });

  it("falls back to the fixture state for unknown query values", () => {
    expect(parseProcessingStatus("ready")).toBe("ready");
    expect(parseProcessingStatus("unknown")).toBe("partial");
    expect(parseProcessingStatus(null)).toBe("partial");
    expect(parsePaymentStatus("paid")).toBe("paid");
    expect(parsePaymentStatus("unknown")).toBe("unpaid");
  });
});
