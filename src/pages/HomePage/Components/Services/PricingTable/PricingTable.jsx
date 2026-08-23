import styles from "./PricingTable.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-regular-svg-icons";
import { faMinus } from "@fortawesome/free-solid-svg-icons";

// Données des 3 forfaits — à faire évoluer facilement ici
const plans = [
  {
    title: "Essentiel",
    price: "29",
    highlight: false,
  },
  {
    title: "Confort",
    price: "59",
    highlight: true, // forfait mis en avant (le plus choisi)
  },
  {
    title: "Sérénité",
    price: "99",
    highlight: false,
  },
];

// Chaque ligne = un critère comparé sur les 3 forfaits
const rows = [
  {
    label: "Délai de prise en charge",
    values: ["Réponse sous 72h", "Réponse sous 48h", "Prioritaire sous 12h"],
  },
  {
    label: "Modifications incluses",
    values: ["20 min/mois", "45 min/mois", "1h30/mois"],
  },
  {
    label: "Mises à jour serveur & code",
    values: [true, true, true],
  },
  {
    label: "Sauvegarde base de données",
    values: [true, true, true],
  },
  {
    label: "Hébergement + nom de domaine",
    values: ["Inclus", "Inclus", "Inclus"],
  },
  {
    label: "Supervision",
    values: [false, "Heures ouvrées", "Continue 24/7 + alertes"],
  },
  {
    label: "Support",
    values: ["Ticket GLPI", "Ticket prioritaire", "Ticket + contact direct"],
  },
];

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
