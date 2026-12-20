import { ChevronUp } from "lucide-react";
import { useState } from "react";
import { paymentCopy, processingCopy } from "../data/ui";
import {
  PROCESSING_STATUSES,
  type PaymentStatus,
  type ProcessingStatus,
} from "../domain/state";
import styles from "../styles/ui.module.css";

type Props = {
  status: ProcessingStatus;
  paymentStatus: PaymentStatus;
  onStatusChange: (status: ProcessingStatus) => void;
  onPaymentChange: (status: PaymentStatus) => void;
};

const paymentOptions: readonly PaymentStatus[] = ["unpaid", "paid"];

export function DemoTray({
  status,
  paymentStatus,
  onStatusChange,
  onPaymentChange,
}: Props) {
  const [open, setOpen] = useState(false);

  const selectStatus = (option: ProcessingStatus) => {
    onStatusChange(option);
    setOpen(false);
  };

  const selectPayment = (option: PaymentStatus) => {
    onPaymentChange(option);
    setOpen(false);
  };

  return (
    <aside
      className={`${styles.demoTray} ${open ? styles.demoTrayOpen : ""}`}
      aria-label="Демо-режим"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        className={styles.demoToggle}
        aria-expanded={open}
        aria-controls="demo-controls"
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.demoBadge}>Демо</span>
        <span className={styles.demoCurrent}>
          {processingCopy[status].short} · {paymentCopy[paymentStatus]}
        </span>
        <ChevronUp
          size={15}
          aria-hidden="true"
          className={open ? styles.demoChevronOpen : undefined}
        />
      </button>

      <div id="demo-controls" className={styles.demoControls}>
        <div
          className={styles.demoGroup}
          role="group"
          aria-label="Этап обработки заявки"
        >
          <span className={styles.demoLabel}>Обработка</span>
          {PROCESSING_STATUSES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === status}
              className={option === status ? styles.demoActive : undefined}
              onClick={() => selectStatus(option)}
            >
              {processingCopy[option].short}
            </button>
          ))}
        </div>
        <div
          className={styles.demoGroup}
          role="group"
          aria-label="Статус оплаты"
        >
          <span className={styles.demoLabel}>Оплата</span>
          {paymentOptions.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === paymentStatus}
              className={
                option === paymentStatus ? styles.demoActive : undefined
              }
              onClick={() => selectPayment(option)}
            >
              {paymentCopy[option]}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
