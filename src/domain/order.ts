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
  totalKopecks: number;
  processedCount: number;
  totalCount: number;
  currency: "RUB";
  payer: {
    name: string;
    inn: string;
    kpp: string;
    address: string;
    email: string;
    isFictional: boolean;
  };
  invoice: {
    number: string;
    filename: string;
    url: string;
    isTraining: boolean;
  };
  items: OrderItem[];
};

const orderSchema = z.object({
  number: z.string(),
  paymentStatus: z.literal("unpaid"),
  totalKopecks: z.number().int().nonnegative(),
  processedCount: z.number().int().nonnegative(),
  totalCount: z.number().int().positive(),
  currency: z.literal("RUB"),
  payer: z.object({
    name: z.string(),
    inn: z.string(),
    kpp: z.string(),
    address: z.string(),
    email: z.string(),
    isFictional: z.boolean(),
  }),
  invoice: z.object({
    number: z.string(),
    filename: z.string(),
    url: z.string(),
    isTraining: z.boolean(),
  }),
  items: z.array(
    z.object({
      id: z.number().int(),
      clientName: z.string(),
      supplierName: z.string().nullable(),
      supplierSku: z.string().nullable(),
      quantity: z.number().nonnegative(),
      unit: z.string(),
      unitPriceKopecks: z.number().int().nonnegative().nullable(),
      lineTotalKopecks: z.number().int().nonnegative().nullable(),
      shippingEta: z.string().nullable(),
      status: z.enum(["matched", "pending"]),
    }),
  ),
});

export const order: Order = orderSchema.parse(rawOrder);
export const pendingCount = order.items.filter(
  (item) => item.status === "pending",
).length;
export const matchedCount = order.items.filter(
  (item) => item.status === "matched",
).length;
export const formatRubles = (kopecks: number | null) =>
  kopecks === null
    ? "—"
    : `${new Intl.NumberFormat("ru-RU").format(kopecks / 100)} ₽`;
