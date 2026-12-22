import { useEffect, useState } from "react";
import ServiceCard from "./ServiceCard/ServiceCard";
import styles from "./Services.module.scss";
import Btn from "../../../../components/Btn/Btn";
import PricingTable from "./PricingTable/PricingTable";
import { services } from "../../../../data/pricing";

const Services = () => {
  const [openTooltips, setOpenTooltips] = useState([]);

  // Ferme toutes les infobulles quand on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Si le clic n'est pas sur un bouton "détails"
      if (!event.target.closest('[aria-label^="Détails du tarif"]')) {
        setOpenTooltips([]);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const toggleTooltip = (id) => {
    setOpenTooltips((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Services & Tarifs</h2>
      <div className={styles.cardContainer}>
        <div className={styles.price}>
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              {...service}
              isOpen={openTooltips.includes(service.title)}
              onToggle={() => toggleTooltip(service.title)}
            />
          ))}
        </div>
        <div className={styles.support}>
          <div className={styles.titleSupportContainer}>
            <h2 className={styles.titleSupport}>Support et maintenance</h2>
          </div>
          <div className={styles.description}>
            Des services complets pour garantir la sécurité, la performance et
            le bon fonctionnement de votre infrastructure
          </div>

          <PricingTable />

          <div className={styles.hostingNote}>
            Hébergement + nom de domaine disponibles séparément à partir de
            9€/mois (sans support)
          </div>

          <div className={styles.btnContainer}>
            <Btn onClick={() => (window.location.href = "/support")}>
              Découvrir le support en détail
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
