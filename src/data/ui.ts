export const navigation = [
  { label: "Заявки", icon: "cart", active: true },
  { label: "Поставщики", icon: "truck", active: false },
  { label: "Каталог", icon: "layout", active: false },
  { label: "Договоры", icon: "file", active: false },
  { label: "Отчёты", icon: "wallet", active: false },
  { label: "Настройки", icon: "settings", active: false },
] as const;

export const uiCopy = {
  brand: "Закупки B2B",
  searchPlaceholder: "Поиск по заявкам, позициям, поставщикам",
  orderTitle: "Заявка на закупку",
  routeTitle: "Маршрут заявки",
  positionsTitle: "Позиции заявки",
  invoiceTitle: "Счёт",
  buyerTitle: "Данные покупателя",
  activityTitle: "Журнал действий",
} as const;

export const routeSteps = [
  { title: "Заявка", lines: ["Получена", "Сегодня, 10:24"], pending: false },
  { title: "Подбор поставщиков", lines: ["Завершён", "Сегодня, 11:03"], pending: false },
  { title: "Предложение", lines: ["9 из 10 позиций", "готовы"], pending: false },
  { title: "Нужно решение", lines: ["1 позиция ожидает", "подбора"], pending: true },
] as const;

export const activityEvents = [
  ["Заявка создана", "Сегодня, 10:24"],
  ["Поставщики подобраны", "Сегодня, 11:03"],
  ["Предложение готово частично", "Сегодня, 11:26"],
] as const;

export const statusCopy = {
  unpaid: "Не оплачено",
  matched: "Подобрано",
  pending: "Требует решения",
  pendingSupplier: "Предложение подбирается",
} as const;
