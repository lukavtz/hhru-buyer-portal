import { Boxes, CreditCard, Truck, WalletCards } from "lucide-react";
import { paymentCopy } from "../data/ui";
import { formatRubles, order } from "../domain/order";
import type { OrderView } from "../domain/state";
import styles from "../styles/ui.module.css";

type Props = { view: OrderView };

export function SummaryTiles({ view }: Props) {
  const { matchedCount, pendingCount, totalKopecks, paymentStatus, status } =
    view;
  const progress = matchedCount / order.totalCount;

  const pendingDetail =
    pendingCount === 0
      ? "все позиции подобраны"
      : pendingCount === 1
        ? "одна позиция ожидает подбора"
        : `${pendingCount} позиции ожидают подбора`;

  const totalDetail =
    status === "received"
      ? "пока нечего оценивать"
      : status === "matching"
        ? "предложение ещё формируется"
        : status === "partial"
          ? "позиция 10 не входит в сумму"
          : "итог зафиксируется после подтверждения";

  return (
    <section className={styles.summary} aria-label="Сводка по заявке">
      <article className={styles.metric}>
        <div className={styles.metricTop}>
          <span>Подобрано позиций</span>
          <Boxes size={16} aria-hidden="true" />
        </div>
        <strong key={status}>
          {matchedCount} / {order.totalCount}
        </strong>
        <div
          className={styles.progress}
          role="progressbar"
          aria-label="Подобрано позиций"
          aria-valuemin={0}
          aria-valuemax={order.totalCount}
          aria-valuenow={matchedCount}
        >
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <small>{pendingDetail}</small>
      </article>

      <article className={styles.metric}>
        <div className={styles.metricTop}>
          <span>Предварительный итог</span>
          <WalletCards size={16} aria-hidden="true" />
        </div>
        <strong key={totalKopecks ?? "empty"}>
          {formatRubles(totalKopecks)}
        </strong>
        <small>{totalDetail}</small>
      </article>

      <article className={styles.metric}>
        <div className={styles.metricTop}>
          <span>Статус оплаты</span>
          <CreditCard size={16} aria-hidden="true" />
        </div>
        <strong key={paymentStatus}>{paymentCopy[paymentStatus]}</strong>
        <small>оплата — отдельно от обработки</small>
      </article>

      <article className={styles.metric}>
        <div className={styles.metricTop}>
          <span>Срок отгрузки</span>
          <Truck size={16} aria-hidden="true" />
        </div>
        <strong key={matchedCount}>
          {matchedCount > 0 ? "2–7 дней" : "—"}
        </strong>
        <small>
          {matchedCount > 0
            ? "рабочих, после оплаты"
            : "станет известен после подбора"}
        </small>
      </article>
    </section>
  );
}
