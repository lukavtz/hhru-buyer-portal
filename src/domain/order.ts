import { z } from "zod";
import rawOrder from "../data/order.json";

export type ItemStatus = "matched" | "pending";

export type OrderItem = {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: ItemStatus;
};

export type Order = {
  number: string;
  paymentStatus: "unpaid";
  processedCount: number;
  totalCount: number;
  currency: "RUB";
  totalKopecks: number;
  payer: {
    name: string;
    inn: string;
    kpp: string;
    address: string;
    email: string;
    isFictional: boolean;
    note: string;
  };
  invoice: {
    number: string;
    filename: string;
    url: string;
    isTraining: boolean;
    note: string;
  };
  items: OrderItem[];
};

const orderItemSchema = z.object({
  id: z.number().int().positive(),
  clientName: z.string().min(1),
  supplierName: z.string().nullable(),
  supplierSku: z.string().nullable(),
  quantity: z.number().positive(),
  unit: z.string().min(1),
  unitPriceKopecks: z.number().int().nonnegative().nullable(),
  lineTotalKopecks: z.number().int().nonnegative().nullable(),
  shippingEta: z.string().nullable(),
  status: z.enum(["matched", "pending"]),
});

const orderSchema = z.object({
  number: z.string().min(1),
  paymentStatus: z.literal("unpaid"),
  processedCount: z.number().int().nonnegative(),
  totalCount: z.number().int().positive(),
  currency: z.literal("RUB"),
  totalKopecks: z.number().int().nonnegative(),
  payer: z.object({
    name: z.string().min(1),
    inn: z.string().min(1),
    kpp: z.string().min(1),
    address: z.string().min(1),
    email: z.string().min(1),
    isFictional: z.boolean(),
    note: z.string(),
  }),
  invoice: z.object({
    number: z.string().min(1),
    filename: z.string().min(1),
    url: z.string().min(1),
    isTraining: z.boolean(),
    note: z.string(),
  }),
  items: z.array(orderItemSchema),
});

export const order: Order = orderSchema.parse(rawOrder);

export const sumKopecks = (items: readonly OrderItem[]): number =>
  items.reduce((sum, item) => sum + (item.lineTotalKopecks ?? 0), 0);

const wholeRubles = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 0,
});
const fractionalRubles = new Intl.NumberFormat("ru-RU", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatRubles(kopecks: number | null): string {
  if (kopecks === null) return "—";
  const formatter = kopecks % 100 === 0 ? wholeRubles : fractionalRubles;
  return `${formatter.format(kopecks / 100)}\u00A0₽`;
}
