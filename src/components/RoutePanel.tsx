import { Check, CircleAlert } from "lucide-react";
import type { CSSProperties } from "react";
import { processingCopy } from "../data/ui";
import { PROCESSING_STATUSES, type OrderView } from "../domain/state";
import styles from "../styles/ui.module.css";

type Props = { view: OrderView };

export function RoutePanel({ view }: Props) {
  const currentIndex = PROCESSING_STATUSES.indexOf(view.status);
  const copy = processingCopy[view.status];
  const routeProgress = currentIndex / (PROCESSING_STATUSES.length - 1);
  const routeStyle = {
    "--route-progress": routeProgress,
  } as CSSProperties;

  return (
    <section className={styles.panel} aria-labelledby="route-title">
      <div className={styles.panelHead}>
        <h2 id="route-title">Маршрут заявки</h2>
        <span className={styles.panelHint}>
          обработка и оплата — разные процессы
        </span>
      </div>

      <ol
        className={styles.route}
        style={routeStyle}
        aria-label="Этапы обработки заявки"
      >
        <span className={styles.routeFill} aria-hidden="true" />
        {PROCESSING_STATUSES.map((status, index) => {
          const state =
            index < currentIndex
              ? "done"
              : index === currentIndex
                ? "current"
                : "upcoming";

          return (
            <li
              key={status}
              className={`${styles.step} ${
                state === "done" ? styles.stepDone : ""
              } ${state === "current" ? styles.stepCurrent : ""}`}
              aria-current={state === "current" ? "step" : undefined}
            >
              <span className={styles.stepMark} aria-hidden="true">
                {state === "done" ? <Check size={13} /> : index + 1}
              </span>
              <strong>{processingCopy[status].label}</strong>
              <span className={styles.stepNote}>
                {state === "done"
                  ? "пройдено"
                  : state === "current"
                    ? "сейчас"
                    : "впереди"}
              </span>
            </li>
          );
        })}
      </ol>

      <div key={view.status} className={styles.statusCallout}>
        <div>
          <p className={styles.calloutKicker}>Текущий статус</p>
          <h3>{copy.label}</h3>
          <p>{copy.description}</p>
          <p className={styles.nextStep}>{copy.next}</p>
        </div>
        {copy.actionRequired && (
          <span className={styles.actionBadge}>
            <CircleAlert size={14} aria-hidden="true" />
            Нужно ваше действие
          </span>
        )}
      </div>
    </section>
  );
}
