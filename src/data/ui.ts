import type { PaymentStatus, ProcessingStatus } from "../domain/state";

export const navigation = [
  { label: "Заявки", icon: "orders", current: true },
  { label: "Счета", icon: "invoice", current: false },
  { label: "Поставщики", icon: "suppliers", current: false },
  { label: "Отчёты", icon: "reports", current: false },
  { label: "Настройки", icon: "settings", current: false },
] as const;

export type NavigationIcon = (typeof navigation)[number]["icon"];

export const processingCopy: Record<
  ProcessingStatus,
  {
    label: string;
    short: string;
    description: string;
    next: string;
    invoiceNote: string;
    actionRequired: boolean;
  }
> = {
  received: {
    label: "Заявка получена",
    short: "Получена",
    description:
      "Заявка поступила в работу: менеджер проверяет состав и реквизиты.",
    next: "Дальше — подбор товаров у поставщиков.",
    invoiceNote: "Счёт появится, когда предложение будет сформировано.",
    actionRequired: false,
  },
  matching: {
    label: "Подбираем товары",
    short: "Подбор",
    description:
      "Подбираем аналоги у поставщиков и сверяем количества по каждой позиции.",
    next: "Дальше — предложение, счёт и предварительный итог.",
    invoiceNote: "Счёт появится, когда предложение будет сформировано.",
    actionRequired: false,
  },
  partial: {
    label: "Предложение готово частично",
    short: "Частично",
    description:
      "Подбор почти завершён: одна позиция пока без предложения поставщика.",
    next: "Дальше — последняя позиция и окончательный итог.",
    invoiceNote:
      "В счёт вошли 9 подобранных позиций; позиция 10 не включена в сумму.",
    actionRequired: false,
  },
  ready: {
    label: "Предложение готово",
    short: "Готово",
    description:
      "Все позиции получили предложения поставщиков, итог сформирован.",
    next: "Дальше — ваше подтверждение предложения.",
    invoiceNote:
      "Учебный PDF-счёт из материалов задания содержит 9 позиций — это демо-файл.",
    actionRequired: false,
  },
  awaiting_confirmation: {
    label: "Ожидает подтверждения",
    short: "Подтверждение",
    description:
      "Предложение ждёт вашего подтверждения. До него сумма остаётся предварительной.",
    next: "Требуется ваше действие: подтвердить предложение.",
    invoiceNote:
      "Учебный PDF-счёт из материалов задания содержит 9 позиций — это демо-файл.",
    actionRequired: true,
  },
};

export const paymentCopy: Record<PaymentStatus, string> = {
  unpaid: "Не оплачено",
  paid: "Оплачено (демо)",
};

export const activityEvents: ReadonlyArray<{
  status: ProcessingStatus;
  title: string;
  time: string;
}> = [
  { status: "received", title: "Заявка получена", time: "Сегодня, 10:24" },
  { status: "matching", title: "Начат подбор товаров", time: "Сегодня, 10:52" },
  {
    status: "partial",
    title: "Предложение сформировано частично",
    time: "Сегодня, 11:26",
  },
  {
    status: "ready",
    title: "Предложение и счёт готовы",
    time: "Сегодня, 12:10",
  },
  {
    status: "awaiting_confirmation",
    title: "Ждём подтверждения покупателя",
    time: "Сегодня, 12:12",
  },
];
