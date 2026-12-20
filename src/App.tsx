import {
  ClipboardList,
  Download,
  FileText,
  LayoutDashboard,
  Settings,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ActivityPanel } from "./components/ActivityPanel";
import { BuyerPanel } from "./components/BuyerPanel";
import { DemoTray } from "./components/DemoTray";
import { InvoicePanel } from "./components/InvoicePanel";
import { PositionsPanel } from "./components/PositionsPanel";
import { RoutePanel } from "./components/RoutePanel";
import { SummaryTiles } from "./components/SummaryTiles";
import { invoiceHref } from "./data/invoice";
import {
  navigation,
  paymentCopy,
  processingCopy,
  type NavigationIcon,
} from "./data/ui";
import { order } from "./domain/order";
import {
  buildOrderView,
  parsePaymentStatus,
  parseProcessingStatus,
  type PaymentStatus,
  type ProcessingStatus,
} from "./domain/state";
import styles from "./styles/ui.module.css";

const icons: Record<NavigationIcon, LucideIcon> = {
  orders: ClipboardList,
  invoice: FileText,
  suppliers: Truck,
  reports: LayoutDashboard,
  settings: Settings,
};

export function App() {
  const [status, setStatus] = useState<ProcessingStatus>(() =>
    parseProcessingStatus(new URLSearchParams(window.location.search).get("state")),
  );
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>(() =>
    parsePaymentStatus(new URLSearchParams(window.location.search).get("payment")),
  );
  const view = buildOrderView(status, paymentStatus);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set("state", status);
    params.set("payment", paymentStatus);
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}?${params.toString()}`,
    );
  }, [status, paymentStatus]);

  return (
    <>
      <div className={styles.app}>
        <a className={styles.skipLink} href="#order">
          Перейти к содержимому
        </a>

        <aside className={styles.sidebar}>
          <a
            className={styles.brand}
            href="#order"
            aria-label="Снаб — кабинет покупателя"
          >
            <span className={styles.brandMark} aria-hidden="true">
              С
            </span>
            <span>
              <b>Снаб</b>
              <small>кабинет покупателя</small>
            </span>
          </a>

          <nav aria-label="Разделы кабинета">
            <ul className={styles.navList}>
              {navigation.map((item) => {
                const Icon = icons[item.icon];
                return (
                  <li key={item.label}>
                    {item.current ? (
                      <a
                        className={styles.navLink}
                        href="#order"
                        aria-current="page"
                      >
                        <Icon size={17} aria-hidden="true" />
                        <span>{item.label}</span>
                      </a>
                    ) : (
                      <span
                        className={styles.navDisabled}
                        aria-disabled="true"
                        title="Демо-раздел"
                      >
                        <Icon size={17} aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.sidebarFoot}>
            <span className={styles.avatar} aria-hidden="true">
              УП
            </span>
            <div>
              <b>{order.payer.name}</b>
              <small>{order.payer.email}</small>
            </div>
          </div>
        </aside>

        <div className={styles.mainCol}>
          <header className={styles.topbar}>
            <div className={styles.topLeft}>
              <span className={styles.mobileBrand}>
                <span className={styles.brandMark} aria-hidden="true">
                  С
                </span>
                <b>Снаб</b>
              </span>
              <div className={styles.breadcrumb}>
                <span>Кабинет</span>
                <span aria-hidden="true">/</span>
                <b>Заявка № {order.number}</b>
              </div>
            </div>
            <div className={styles.topActions}>
              <span className={styles.demoTag}>Учебные данные</span>
              <span className={styles.avatar} aria-hidden="true">
                УП
              </span>
            </div>
          </header>

          <main id="order" className={styles.content}>
            <div className={styles.pageHead}>
              <div>
                <h1>Заявка на закупку № {order.number}</h1>
                <p>
                  {order.payer.name} · ИНН {order.payer.inn} · КПП{" "}
                  {order.payer.kpp}
                </p>
              </div>
              <div className={styles.pageActions}>
                <span
                  key={status}
                  className={styles.statusPill}
                  data-status={status}
                >
                  {processingCopy[status].label}
                </span>
                {view.invoiceReady && (
                  <a
                    className={`${styles.primaryButton} ${styles.headerCta}`}
                    href={invoiceHref}
                    download="invoice-demo.pdf"
                  >
                    <Download size={16} aria-hidden="true" />
                    Скачать счёт PDF
                  </a>
                )}
              </div>
            </div>

            <SummaryTiles view={view} />

            <div className={styles.workspace}>
              <div className={styles.primaryColumn}>
                <RoutePanel view={view} />
                <PositionsPanel view={view} />
              </div>
              <div className={styles.aside}>
                <InvoicePanel view={view} />
                <BuyerPanel />
                <ActivityPanel view={view} />
              </div>
            </div>

            <DemoTray
              status={status}
              paymentStatus={paymentStatus}
              onStatusChange={setStatus}
              onPaymentChange={setPaymentStatus}
            />

            <footer className={styles.footer}>
              <span>Учебный прототип. Все реквизиты и документы вымышлены.</span>
              <span>Заявка № {order.number}</span>
            </footer>
          </main>
        </div>
      </div>

      <p className={styles.liveRegion} role="status" aria-live="polite">
        Статус обработки: {processingCopy[status].label}. Оплата:{" "}
        {paymentCopy[paymentStatus]}.
      </p>
    </>
  );
}
