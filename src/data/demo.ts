import type { OrderItem } from "../domain/order";

// Synthetic offer used only by the two "all positions matched" demo scenarios.
// The fixture and the training PDF keep nine positions; the UI labels that PDF as demo.
export const demoPendingOffer: OrderItem = {
  id: 10,
  clientName: "Тройник DN160/110 45°",
  supplierName: "Тройник ПВХ для наружной канализации DN160/110, 45°",
  supplierSku: "DEMO-010",
  quantity: 4,
  unit: "шт.",
  unitPriceKopecks: 64000,
  lineTotalKopecks: 256000,
  shippingEta: "5-7 рабочих дней после оплаты",
  status: "matched",
};
