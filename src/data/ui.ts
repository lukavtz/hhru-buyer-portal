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
