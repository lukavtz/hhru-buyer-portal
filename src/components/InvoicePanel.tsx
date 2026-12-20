import { Download, FileClock } from "lucide-react";
import { invoiceHref } from "../data/invoice";
import { paymentCopy, processingCopy } from "../data/ui";
import { formatRubles, order } from "../domain/order";
import type { OrderView } from "../domain/state";
import styles from "../styles/ui.module.css";

type Props = { view: OrderView };

export function InvoicePanel({ view }: Props) {
  return (
    <section
      className={styles.invoiceCard}
      id="invoice"
      aria-labelledby="invoice-title"
    >
      <div className={styles.invoiceHead}>
        <h2 id="invoice-title">Счёт</h2>
        <span className={styles.invoiceNumber}>{order.invoice.number}</span>
      </div>

      <p className={styles.invoiceLabel}>Предварительный итог</p>
      <strong className={styles.invoiceAmount}>
        {formatRubles(view.totalKopecks)}
      </strong>

      <dl className={styles.invoiceMeta}>
        <div>
          <dt>Позиций в счёте</dt>
          <dd>
            {view.matchedCount} из {order.totalCount}
          </dd>
        </div>
        <div>
          <dt>Оплата</dt>
          <dd>{paymentCopy[view.paymentStatus]}</dd>
        </div>
      </dl>

      {view.invoiceReady ? (
        <a
          className={styles.invoiceLink}
          href={invoiceHref}
          download="invoice-demo.pdf"
        >
          <Download size={14} aria-hidden="true" />
          Скачать PDF
        </a>
      ) : (
        <p className={styles.invoicePending}>
          <FileClock size={15} aria-hidden="true" />
          Счёт ещё не сформирован
        </p>
      )}

      <p className={styles.invoiceNote}>
        {processingCopy[view.status].invoiceNote}
      </p>
      <p className={styles.invoiceNote}>
        Учебный документ. Не для реальных платежей.
      </p>
    </section>
  );
}
