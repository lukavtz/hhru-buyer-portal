import { Check } from "lucide-react";
import { activityEvents } from "../data/ui";
import { PROCESSING_STATUSES, type OrderView } from "../domain/state";
import styles from "../styles/ui.module.css";

type Props = { view: OrderView };

export function ActivityPanel({ view }: Props) {
  const currentIndex = PROCESSING_STATUSES.indexOf(view.status);
  const events = activityEvents.slice(0, currentIndex + 1);

  return (
    <section className={styles.panel} aria-labelledby="activity-title">
      <div className={styles.panelHead}>
        <h2 id="activity-title">Журнал заявки</h2>
      </div>
      <ol className={styles.activityList}>
        {events.map((event, index) => {
          const current = index === events.length - 1;

          return (
            <li
              key={event.status}
              className={`${styles.event} ${current ? styles.eventCurrent : ""}`}
            >
              <span className={styles.eventMark} aria-hidden="true">
                {current ? (
                  <span className={styles.eventDot} />
                ) : (
                  <Check size={11} />
                )}
              </span>
              <div>
                <p className={styles.eventTitle}>{event.title}</p>
                <span className={styles.eventTime}>{event.time}</span>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
