import styles from "./PricingTable.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-regular-svg-icons";
import { faMinus } from "@fortawesome/free-solid-svg-icons";
import { plans, pricingRows as rows } from "../../../../../data/pricing";

function Cell({ value }) {
  if (value === true) {
    return <FontAwesomeIcon icon={faCircleCheck} className={styles.check} />;
  }
  if (value === false) {
    return <FontAwesomeIcon icon={faMinus} className={styles.dash} />;
  }
  return <span>{value}</span>;
}

function PricingTable() {
  return (
    <div className={styles.container}>
      {/* --- Version tableau (desktop / tablette) --- */}
      <div className={styles.table}>
        <div className={styles.headerRow}>
          <div className={styles.labelCol} />
          {plans.map((plan) => (
            <div
              key={plan.title}
              className={`${styles.planHeader} ${
                plan.highlight ? styles.highlight : ""
              }`}
            >
              {plan.highlight && (
                <div className={styles.badge}>Le plus choisi</div>
              )}
              <h3>{plan.title}</h3>
              <div className={styles.price}>
                {plan.price}€ <span>/mois</span>
              </div>
            </div>
          ))}
        </div>

        {rows.map((row) => (
          <div key={row.label} className={styles.row}>
            <div className={styles.labelCol}>{row.label}</div>
            {row.values.map((value, i) => (
              <div
                key={i}
                className={`${styles.valueCol} ${
                  plans[i].highlight ? styles.highlight : ""
                }`}
              >
                <Cell value={value} />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* --- Version cartes empilées (mobile) --- */}
      <div className={styles.cards}>
        {plans.map((plan, i) => (
          <div
            key={plan.title}
            className={`${styles.card} ${
              plan.highlight ? styles.highlight : ""
            }`}
          >
            {plan.highlight && (
              <div className={styles.badge}>Le plus choisi</div>
            )}
            <h3>{plan.title}</h3>
            <div className={styles.price}>
              {plan.price}€ <span>/mois</span>
            </div>
            <div className={styles.cardRows}>
              {rows.map((row) => (
                <div key={row.label} className={styles.cardRow}>
                  <span className={styles.cardLabel}>{row.label}</span>
                  <span className={styles.cardValue}>
                    <Cell value={row.values[i]} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PricingTable;
