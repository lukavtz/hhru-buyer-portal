import { order } from "../domain/order";
import styles from "../styles/ui.module.css";

export function BuyerPanel() {
  return (
    <section className={styles.panel} aria-labelledby="buyer-title">
      <div className={styles.panelHead}>
        <h2 id="buyer-title">Покупатель</h2>
        <span className={styles.panelHint}>учебные реквизиты</span>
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
          <dt>Адрес</dt>
          <dd>{order.payer.address}</dd>
        </div>
        <div>
          <dt>Почта</dt>
          <dd>
            <a href={`mailto:${order.payer.email}`}>{order.payer.email}</a>
          </dd>
        </div>
      </dl>
      <p className={styles.invoiceNote}>{order.payer.note}</p>
    </section>
  );
}
