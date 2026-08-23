import { useEffect } from "react";
import ServiceCard from "./ServiceCard/ServiceCard";
import styles from "./Services.module.scss";
import Btn from "../../../../components/Btn/Btn";
import { useNavigate } from "react-router-dom";
import PricingTable from "./PricingTable/PricingTable";

const Services = () => {
  const navigate = useNavigate();

  // Ferme toutes les infobulles quand on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Si le clic n'est pas sur un bouton "détails"
      if (!event.target.closest('[aria-label^="Détails du tarif"]')) {
        // Ferme toutes les infobulles ouvertes
        document
          .querySelectorAll('[aria-expanded="true"]')
          .forEach((button) => {
            button.click();
          });
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Services & Tarifs</h2>
      <div className={styles.cardContainer}>
        <div className={styles.price}>
          <ServiceCard
            title="Landing-page"
            description="Une page organisée comme un mini-site pour présenter votre activité et capter vos visiteurs"
            upfrontFee="200"
            monthlyPrice="19"
            duration="24"
            items={[
              "Page organisée en plusieurs sections",
              "Menu avec navigation par section",
              "Page contact avec formulaire dédié",
              "Design personnalisé",
              "Optimisation SEO",
              "Optimisation mobile",
            ]}
          />
          <ServiceCard
            title="Site vitrine"
            description="Un site professionnel pour présenter clairement votre entreprise, vos services ou vos activités"
            upfrontFee="600"
            monthlyPrice="49"
            duration="24"
            items={[
              "Présentation de l'entreprise",
              "5 à 8 pages statiques",
              "Liste des services",
              "Galerie de réalisations ou produits",
              "Formulaire de contact",
              "Intégration des réseaux sociaux",
              "Optimisation SEO",
              "Optimisation mobile",
              "Design personnalisé",
            ]}
          />
          <ServiceCard
            title="Site web dynamique"
            description="Un site web évolutif avec espace d'administration et fonctionnalités personnalisées"
            upfrontFee="800"
            monthlyPrice="79"
            duration="24"
            items={[
              "Contenu et fonctionnalités dynamiques",
              "Base de données dédiée",
              "Gestion des contenus depuis votre espace",
              "Interface administrateur",
              "Formulaire de contact",
              "Suivi des statistiques",
              "Intégration des réseaux sociaux",
              "Optimisation SEO",
              "Optimisation mobile",
              "Design personnalisé",
            ]}
          />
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
            <Btn onClick={() => navigate("/support")}>
              Découvrir le support en détail
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
