import { useState } from "react";
import styles from "./ServiceCard.module.scss";

function ServiceCard({
  title,
  description,
  upfrontFee,
  monthlyPrice,
  duration,
  items,
}) {
  const [showDetails, setShowDetails] = useState(false);

  // Calcul du total
  const total =
    parseInt(upfrontFee) + parseInt(monthlyPrice) * parseInt(duration);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>

      <div className={styles.prices}>
        <div className={styles.priceContainer}>
          <div className={styles.price}>{monthlyPrice}€</div>
          <div className={styles.perMonth}>/mois</div>
        </div>

        <button
          className={styles.detailsButton}
          onClick={() => setShowDetails(!showDetails)}
          aria-label={`Détails du tarif pour ${title}`}
          aria-expanded={showDetails}
        >
          détails
        </button>

        {showDetails && (
          <div className={styles.detailsTooltip}>
            <span className={styles.detailItem}>
              {upfrontFee}€ à la commande
            </span>
            <span className={styles.detailItem}>
              {monthlyPrice}€/mois pendant {duration} mois
            </span>
            <span className={styles.total}>Soit {total}€</span>
          </div>
        )}

        <div className={styles.disclaimer}>Tarification hors support</div>
      </div>

      <div>
        {items.map((item, index) => (
          <p key={index} className={styles.item}>
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}

export default ServiceCard;
