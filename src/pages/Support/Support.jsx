import { useEffect } from "react";
import Btn from "../../components/Btn/Btn";
import Dropdown from "../../components/Dropdown/Dropdown";
import styles from "./Support.module.scss";

const Support = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Support & Maintenance</h1>
        <div className={styles.subtitle}>
          Un site fiable, sans mauvaise surprise
        </div>
        <p className={styles.lead}>
          Un site, ce n’est pas un projet qu’on met en ligne et qu’on oublie.
          Comme une voiture, il a besoin de révisions régulières pour rester{" "}
          <strong>sécurisé</strong> et <strong>performant</strong>. La
          différence entre nos 3 formules tient surtout à un point : à quelle
          vitesse on intervient quand vous avez besoin de nous.
        </p>
      </header>

      <div className={styles.plans}>
        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.badge}>Essentiel</span>
            <h2>29€ /mois</h2>
          </div>
          <p className={styles.cardIntro}>
            Pour un site qui tourne sans incident majeur : l’essentiel est
            couvert, avec une réponse garantie sous <strong>72h</strong>.
          </p>
          <ul className={styles.list}>
            <li>Réponse sous 72h en cas de demande</li>
            <li>20 min/mois de modifications incluses</li>
            <li>Hébergement et nom de domaine inclus</li>
          </ul>
        </article>

        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={`${styles.badge} ${styles.badgePrimary}`}>
              Confort
            </span>
            <h2>59€ /mois</h2>
          </div>
          <p className={styles.cardIntro}>
            Le bon équilibre pour un site actif : réponse accélérée sous{" "}
            <strong>48h</strong> et supervision en heures ouvrées.
          </p>
          <ul className={styles.list}>
            <li>Réponse sous 48h en cas de demande</li>
            <li>45 min/mois de modifications incluses</li>
            <li>Supervision du serveur en heures ouvrées</li>
          </ul>
        </article>

        <article className={`${styles.card} ${styles.cardFull}`}>
          <div className={styles.cardMain}>
            <div className={styles.cardHeader}>
              <span className={`${styles.badge} ${styles.badgePrimary}`}>
                Sérénité
              </span>
              <h2>99€ /mois</h2>
            </div>

            <p className={styles.cardIntro}>
              Pour ne plus jamais surveiller vous-même : prise en charge{" "}
              <strong>prioritaire sous 12h</strong>, supervision continue et un
              contact direct dédié.
            </p>

            <ul className={styles.list}>
              <li>Prise en charge prioritaire sous 12h</li>
              <li>1h30/mois de modifications incluses</li>
              <li>Supervision continue 24/7 avec alertes</li>
              <li>Support par ticket + contact direct dédié</li>
            </ul>
          </div>

          <div className={styles.cardInfo}>
            <h3>Idéal pour les sites dynamiques</h3>
            <p>
              Cette formule est particulièrement adaptée aux sites web
              dynamiques et aux outils accessibles depuis un navigateur : espace
              administrateur, données personnalisées, formulaires avancés ou
              fonctionnalités métier.
            </p>
            <p>
              Lorsque votre activité dépend directement de votre site, vous
              bénéficiez d’un suivi renforcé et d’une prise en charge
              prioritaire en cas de problème.
            </p>
          </div>
        </article>
      </div>

      <section className={styles.ticketing}>
        <div className={styles.ticketingContent}>
          <h2>Un support clair et réactif avec GLPI</h2>
          <p>
            Fini les mails perdus ou les demandes floues. Grâce à notre outil de{" "}
            <strong>ticketing GLPI</strong>, vous disposez d’un accès
            personnalisé pour créer vos tickets, suivre l’avancement en temps
            réel et échanger directement avec notre équipe.
          </p>
          <div className={styles.actions}>
            <Btn
              onClick={() =>
                window.open(import.meta.env.VITE_SUPPORT_URL, "_blank")
              }
              buttonStyle={{ minWidth: "135px" }}
            >
              Ouvrir un ticket
            </Btn>
            <div className={styles.meta}>
              Traçabilité complète • Prise en charge selon votre forfait
            </div>
          </div>
        </div>
      </section>

      <section className={styles.faq}>
        <h2>Questions fréquentes</h2>
        <div className={styles.dropdowns}>
          <Dropdown title="Que couvrent exactement les « modifications incluses » ?">
            Ce sont les demandes courantes : changer un texte, une image, un
            tarif affiché, une information de contact. Une refonte de page ou
            l’ajout d’une nouvelle fonctionnalité reste{" "}
            <strong>hors forfait</strong> et fait l’objet d’un devis séparé.
          </Dropdown>

          <Dropdown title="Le temps de modification non utilisé est-il reporté le mois suivant ?">
            Non, il ne se cumule pas d’un mois sur l’autre. Si vous avez
            régulièrement besoin de plus de temps que votre forfait ne le
            prévoit, il est préférable de passer à la formule supérieure.
          </Dropdown>

          <Dropdown title="Quelle est la différence réelle entre les délais de 72h, 48h et 12h ?">
            C’est le délai maximum avant qu’on commence à traiter votre demande
            une fois le ticket ouvert. Plus votre activité dépend du site
            (prises de rendez-vous, ventes en ligne, inscriptions), plus un
            délai court devient important.
          </Dropdown>

          <Dropdown title="Comment signaler un problème ?">
            Connectez-vous à votre espace GLPI, ouvrez un ticket, et nous
            intervenons dans le délai prévu par votre forfait.
          </Dropdown>

          <Dropdown title="Puis-je changer de forfait en cours de route ?">
            Bien sûr, vous pouvez passer d’une formule à l’autre à tout moment
            sans interruption de service.
          </Dropdown>
        </div>
      </section>
    </div>
  );
};

export default Support;
