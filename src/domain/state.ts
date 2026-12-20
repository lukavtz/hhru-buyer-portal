import { demoPendingOffer } from "../data/demo";
import { order, sumKopecks, type OrderItem } from "./order";

export const PROCESSING_STATUSES = [
  "received",
  "matching",
  "partial",
  "ready",
  "awaiting_confirmation",
] as const;

export type ProcessingStatus = (typeof PROCESSING_STATUSES)[number];
export type PaymentStatus = "unpaid" | "paid";

export type OrderView = {
  status: ProcessingStatus;
  paymentStatus: PaymentStatus;
  items: OrderItem[];
  matchedCount: number;
  pendingCount: number;
  totalKopecks: number | null;
  invoiceReady: boolean;
};

const matchedLimit: Record<ProcessingStatus, number> = {
  received: 0,
  matching: 4,
  partial: 9,
  ready: 10,
  awaiting_confirmation: 10,
};

const invoiceStages: readonly ProcessingStatus[] = [
  "partial",
  "ready",
  "awaiting_confirmation",
];

const withoutOffer = (item: OrderItem): OrderItem =>
  item.status === "pending"
    ? item
    : {
        ...item,
        supplierName: null,
        supplierSku: null,
        unitPriceKopecks: null,
        lineTotalKopecks: null,
        shippingEta: null,
        status: "pending",
      };

function projectItems(status: ProcessingStatus): OrderItem[] {
  if (status === "partial") return order.items;
  if (status === "ready" || status === "awaiting_confirmation") {
    return order.items.map((item) =>
      item.status === "pending" ? demoPendingOffer : item,
    );
  }
  const limit = matchedLimit[status];
  return order.items.map((item, index) =>
    index < limit ? item : withoutOffer(item),
  );
}

export function buildOrderView(
  status: ProcessingStatus,
  paymentStatus: PaymentStatus = "unpaid",
): OrderView {
  const items = projectItems(status);
  const matched = items.filter((item) => item.status === "matched");
  const pending = items.filter((item) => item.status === "pending");

  return {
    status,
    paymentStatus,
    items,
    matchedCount: matched.length,
    pendingCount: pending.length,
    totalKopecks: matched.length > 0 ? sumKopecks(matched) : null,
    invoiceReady: invoiceStages.includes(status),
  };
}

export function parseProcessingStatus(value: string | null): ProcessingStatus {
  return PROCESSING_STATUSES.find((status) => status === value) ?? "partial";
}

export function parsePaymentStatus(value: string | null): PaymentStatus {
  return value === "paid" ? "paid" : "unpaid";
}
