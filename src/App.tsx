import {
  Bell,
  ChevronDown,
  Download,
  FileText,
  LayoutDashboard,
  Menu,
  Search,
  Settings,
  ShoppingCart,
  Truck,
  Users,
  WalletCards,
} from "lucide-react";
import { order, formatRubles } from "./domain/order";
import styles from "./App.module.css";
import {
  activityEvents,
  navigation,
  routeSteps,
  statusCopy,
  uiCopy,
} from "./data/ui";

const icons = {
  cart: ShoppingCart,
  truck: Truck,
  layout: LayoutDashboard,
  file: FileText,
  wallet: WalletCards,
  settings: Settings,
};

function Metric({
  label,
  value,
  detail,
  tone = "default",
}: {
  label: string;
  value: string;
  detail: string;
  tone?: "default" | "warning";
}) {
  return (
    <article
      className={`${styles.metric} ${tone === "warning" ? styles.metricWarning : ""}`}
    >
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

function Route() {
  return (
    <section className={styles.panel} aria-labelledby="route-title">
      <div className={styles.panelHead}>
        <h2 id="route-title">{uiCopy.routeTitle}</h2>
        <button
          className={styles.iconButton}
          aria-label="Открыть меню маршрута"
        >
          <Menu size={17} />
        </button>
      </div>
      <div className={styles.route}>
        <div className={styles.routeLine} />
        {routeSteps.map((step) => (
          <div
            key={step.title}
            className={`${styles.routeStep} ${step.pending ? styles.routePending : ""}`}
          >
            <span className={styles.routeNode}>{step.pending ? "!" : "✓"}</span>
            <strong>{step.title}</strong>
            <small>
              {step.lines[0]}
              <br />
              {step.lines[1]}
            </small>
          </div>
        ))}
      </div>
    </section>
  );
}

function PositionsTable() {
  return (
    <section
      className={`${styles.panel} ${styles.positions}`}
      aria-labelledby="positions-title"
    >
      <div className={styles.panelHead}>
        <div>
          <h2 id="positions-title">{uiCopy.positionsTitle}</h2>
          <span className={styles.muted}>
            {order.totalCount} позиций · {order.processedCount} подобраны
          </span>
        </div>
        <div className={styles.tableTools}>
          <button className={styles.secondaryButton}>
            Все позиции <ChevronDown size={15} />
          </button>
          <button className={styles.iconButton} aria-label="Настроить таблицу">
            <Menu size={17} />
          </button>
        </div>
      </div>
      <div className={styles.tableWrap}>
        <table>
          <thead>
            <tr>
              <th>№</th>
              <th>Наименование в заявке</th>
              <th>Предложение поставщика</th>
              <th>Кол-во</th>
              <th>Цена за ед.</th>
              <th>Сумма</th>
              <th>Срок</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr
                key={item.id}
                className={item.status === "pending" ? styles.pendingRow : ""}
              >
                <td>{item.id}</td>
                <td>{item.clientName}</td>
                <td>
                  {item.supplierName ?? (
                    <span className={styles.pendingText}>
                      {statusCopy.pendingSupplier}
                    </span>
                  )}
                </td>
                <td>
                  {item.quantity} {item.unit}
                </td>
                <td>{formatRubles(item.unitPriceKopecks)}</td>
                <td>{formatRubles(item.lineTotalKopecks)}</td>
                <td>{item.shippingEta ?? "—"}</td>
                <td>
                  <span
                    className={`${styles.status} ${item.status === "pending" ? styles.statusPending : styles.statusDone}`}
                  >
                    <i />
                    {item.status === "pending"
                      ? statusCopy.pending
                      : statusCopy.matched}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function InvoicePanel() {
  return (
    <aside className={styles.aside}>
      <section className={styles.panel}>
        <div className={styles.panelHead}>
          <h2>{uiCopy.invoiceTitle}</h2>
          <FileText size={17} />
        </div>
        <strong className={styles.invoiceNumber}>{order.invoice.number}</strong>
        <div className={styles.invoiceTotal}>
          <span>Предварительный итог</span>
          <b>{formatRubles(order.totalKopecks)}</b>
        </div>
        <a className={styles.primaryButton} href={order.invoice.url} download>
          <Download size={16} /> Скачать PDF
        </a>
        <p className={styles.note}>
          В счёт включены только 9 подобранных позиций. Сумма изменится после
          подбора десятой.
        </p>
      </section>
      <section className={styles.panel}>
        <div className={styles.panelHead}>
          <h2>{uiCopy.buyerTitle}</h2>
          <Users size={17} />
        </div>
        <dl className={styles.details}>
          <div>
            <dt>Организация</dt>
            <dd>{order.payer.name}</dd>
          </div>
          <div>
            <dt>ИНН / КПП</dt>
            <dd>
              {order.payer.inn} / {order.payer.kpp}
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{order.payer.email}</dd>
          </div>
          <div>
            <dt>Адрес</dt>
            <dd>{order.payer.address}</dd>
          </div>
        </dl>
      </section>
      <section className={styles.panel}>
        <div className={styles.panelHead}>
          <h2>{uiCopy.activityTitle}</h2>
          <Bell size={17} />
        </div>
        <ol className={styles.timeline}>
          {activityEvents.map(([title, time]) => (
            <li key={title}>
              <b>{title}</b>
              <span>{time}</span>
            </li>
          ))}
        </ol>
      </section>
    </aside>
  );
}

export function App() {
  return (
    <div className={styles.app}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <span className={styles.brandMark}>H</span>
          <strong>
            Закупки
            <br />
            B2B
          </strong>
        </div>
        <nav aria-label="Основная навигация">
          {navigation.map(({ label, icon, active }) => {
            const Icon = icons[icon];
            return (
              <a
                key={label}
                className={active ? styles.navActive : ""}
                href={`#${label.toLowerCase()}`}
              >
                <Icon size={17} />
                <span>{label}</span>
              </a>
            );
          })}
        </nav>
        <div className={styles.sidebarFoot}>
          <span className={styles.avatar}>АП</span>
          <div>
            <b>Алексей Петров</b>
            <small>Менеджер закупок</small>
          </div>
        </div>
      </aside>
      <main className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.breadcrumb}>
            Заявки <span>/</span> <b>№ {order.number}</b>
          </div>
          <label className={styles.search}>
            <Search size={16} />
            <input placeholder={uiCopy.searchPlaceholder} aria-label="Поиск" />
          </label>
          <button className={styles.iconButton} aria-label="Уведомления">
            <Bell size={18} />
          </button>
          <span className={styles.avatar}>АП</span>
        </header>
        <div className={styles.content}>
          <div className={styles.pageTitle}>
            <div>
              <h1>
                {uiCopy.orderTitle} № {order.number}
              </h1>
              <p>
                Создана сегодня, 10:24 <span>·</span> Обновлена сегодня, 11:26
              </p>
            </div>
            <button className={styles.statusControl}>
              <i />В работе <ChevronDown size={15} />
            </button>
          </div>
          <div className={styles.metrics}>
            <Metric
              label="Обработано"
              value={`${order.processedCount} / ${order.totalCount}`}
              detail="позиций подобрано"
            />
            <Metric
              label="Сумма заявки"
              value={formatRubles(order.totalKopecks)}
              detail="по подобранным позициям"
            />
            <Metric
              label="Статус оплаты"
              value={statusCopy.unpaid}
              detail="счёт доступен"
            />
            <Metric
              label="Требует решения"
              value={`${order.totalCount - order.processedCount} позиция`}
              detail="ожидает подбора"
              tone="warning"
            />
          </div>
          <div className={styles.workspace}>
            <div className={styles.primary}>
              <Route />
              <PositionsTable />
            </div>
            <InvoicePanel />
          </div>
          <footer className={styles.footer}>
            <span>Учебный прототип. Все реквизиты вымышленные.</span>
            <span>Заявка № {order.number}</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
