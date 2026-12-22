import styles from "./Contact.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faComments,
  faEnvelope,
  faFileSignature,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";
import Form from "../../components/Form/Form";

const benefits = [
  {
    icon: faFileSignature,
    title: "Devis gratuit",
    text: "Décrivez votre projet et recevez une estimation détaillée, sans engagement.",
  },
  {
    icon: faHandshake,
    title: "Accompagnement sur mesure",
    text: "Une idée encore floue ? Nous vous aidons à la structurer et à la prioriser.",
  },
  {
    icon: faComments,
    title: "Un seul interlocuteur",
    text: "Du premier échange jusqu'à la mise en ligne, vous gardez le même contact.",
  },
];

const steps = [
  {
    title: "Vous décrivez",
    text: "Remplissez le formulaire en 2 minutes, choisissez le bon sujet.",
  },
  {
    title: "Nous répondons",
    text: "Sous 24 à 48 h, un échange pour cadrer vos besoins.",
  },
  {
    title: "Devis gratuit",
    text: "Vous recevez une proposition claire et détaillée, sans engagement.",
  },
];

const Contact = ({ typeFromUrl = "" }) => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.badge}>
          <span className={styles.dot} aria-hidden="true" />
          Disponible pour de nouveaux projets
        </span>
        <h1 className={styles.title}>Une question ou un projet ?</h1>
        <p className={styles.subtitle}>
          Décrivez-nous votre idée : nous vous répondons sous 24 à 48 h avec
          des conseils concrets, sans engagement.
        </p>
        <div className={styles.meta}>
          <span>
            <FontAwesomeIcon icon={faClock} aria-hidden="true" />
            Réponse sous 24-48 h
          </span>
          <a href="mailto:contact@sgwebcreation.fr">
            <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
            contact@sgwebcreation.fr
          </a>
        </div>
      </div>

      <div className={styles.grid}>
        <aside className={styles.infos}>
          <h2>Pourquoi nous écrire ?</h2>
          <p className={styles.intro}>
            Vous avez une idée en tête ou simplement une question ? Nous vous
            accompagnons à chaque étape, même si votre projet n'est pas encore
            défini.
          </p>
          <ul className={styles.benefits}>
            {benefits.map((benefit) => (
              <li key={benefit.title}>
                <FontAwesomeIcon
                  icon={benefit.icon}
                  className={styles.icon}
                  aria-hidden="true"
                />
                <div>
                  <strong>{benefit.title}</strong>
                  <span>{benefit.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        <div className={styles.formCard}>
          <h2 className={styles.formTitle}>Décrivez votre besoin</h2>
          <Form initialType={typeFromUrl} />
        </div>
      </div>

      <section className={styles.steps} aria-labelledby="steps-title">
        <h2 id="steps-title" className={styles.stepsTitle}>
          Comment ça marche
        </h2>
        <div className={styles.stepsGrid}>
          {steps.map((step, index) => (
            <div className={styles.step} key={step.title}>
              <span className={styles.stepNum} aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Contact;
