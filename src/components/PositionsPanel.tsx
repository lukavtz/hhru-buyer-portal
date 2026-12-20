import { Check, Clock3, Search, X } from "lucide-react";
import { useState } from "react";
import { formatRubles, order, type OrderItem } from "../domain/order";
import type { OrderView } from "../domain/state";
import styles from "../styles/ui.module.css";

type Props = { view: OrderView };

const searchableText = (item: OrderItem) =>
  [item.clientName, item.supplierName, item.supplierSku]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

export function PositionsPanel({ view }: Props) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const visibleItems = needle
    ? view.items.filter((item) => searchableText(item).includes(needle))
    : view.items;

  return (
    <section
      className={`${styles.panel} ${styles.positions}`}
      aria-labelledby="positions-title"
    >
      <div className={styles.panelHead}>
        <div>
          <h2 id="positions-title">Позиции заявки</h2>
          <span className={styles.panelHint}>
            {order.totalCount} позиций · подобрано {view.matchedCount}
          </span>
        </div>
        <div className={styles.searchField}>
          <Search size={15} aria-hidden="true" />
          <label htmlFor="positions-search" className={styles.srOnly}>
            Поиск по позициям
          </label>
          <input
            id="positions-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Название или артикул"
          />
          {query && (
            <button
              type="button"
              className={styles.clearSearch}
              onClick={() => setQuery("")}
              aria-label="Очистить поиск"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <div className={styles.empty} role="status">
          <p>По запросу «{query.trim()}» ничего не найдено.</p>
          <button type="button" onClick={() => setQuery("")}>
            Сбросить поиск
          </button>
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption className={styles.srOnly}>
              Позиции заявки: исходное наименование, предложение поставщика,
              количество, цена, сумма, срок отгрузки и статус
            </caption>
            <thead>
              <tr>
                <th scope="col" className={styles.colIndex}>
                  №
                </th>
                <th scope="col">Позиция в заявке</th>
                <th scope="col">Предложение поставщика</th>
                <th scope="col" className={styles.colQty}>
                  Кол-во
                </th>
                <th scope="col" className={styles.colMoney}>
                  Цена
                </th>
                <th scope="col" className={styles.colMoney}>
                  Сумма
                </th>
                <th scope="col" className={styles.colEta}>
                  Отгрузка
                </th>
                <th scope="col">Статус</th>
              </tr>
            </thead>
            <tbody>
              {visibleItems.map((item) => {
                const pending = item.status === "pending";

                return (
                  <tr
                    key={item.id}
                    className={pending ? styles.pendingRow : undefined}
                  >
                    <td data-label="№" className={styles.number}>
                      {item.id}
                    </td>
                    <td data-label="В заявке">
                      <span className={styles.clientName}>
                        {item.clientName}
                      </span>
                    </td>
                    <td data-label="Предложение">
                      {pending ? (
                        <>
                          <span className={styles.pendingText}>
                            Подбираем вариант поставщика
                          </span>
                          <span className={styles.cellNote}>
                            предложение появится здесь
                          </span>
                        </>
                      ) : (
                        <>
                          <span className={styles.supplierName}>
                            {item.supplierName}
                          </span>
                          <span className={styles.sku}>
                            Артикул {item.supplierSku}
                          </span>
                        </>
                      )}
                    </td>
                    <td data-label="Кол-во" className={styles.number}>
                      {item.quantity} {item.unit}
                    </td>
                    <td
                      data-label="Цена"
                      className={`${styles.number} ${styles.moneyCell}`}
                    >
                      {formatRubles(item.unitPriceKopecks)}
                    </td>
                    <td
                      data-label="Сумма"
                      className={`${styles.number} ${styles.moneyCell}`}
                    >
                      {pending ? (
                        <>
                          <span>—</span>
                          <span className={styles.cellNote}>не в итоге</span>
                        </>
                      ) : (
                        formatRubles(item.lineTotalKopecks)
                      )}
                    </td>
                    <td data-label="Отгрузка">
                      {pending ? (
                        <span className={styles.cellNote}>
                          уточним после подбора
                        </span>
                      ) : (
                        item.shippingEta
                      )}
                    </td>
                    <td data-label="Статус">
                      <span
                        className={`${styles.chip} ${
                          pending ? styles.chipPending : styles.chipDone
                        }`}
                      >
                        {pending ? (
                          <Clock3 size={13} aria-hidden="true" />
                        ) : (
                          <Check size={13} aria-hidden="true" />
                        )}
                        {pending ? "Ожидает подбора" : "Подобрано"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
