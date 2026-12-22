import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faApple, faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import {
  faArrowUpRightFromSquare,
  faBook,
  faChevronLeft,
  faChevronRight,
  faGlobe,
} from "@fortawesome/free-solid-svg-icons";
import styles from "./Achievements.module.scss";
import homepage from "../../../../assets/Homepage.webp";
import bartimeApp1 from "../../../../assets/bartime-app-1.webp";
import bartimeApp2 from "../../../../assets/bartime-app-2.webp";
import bartimeSite from "../../../../assets/bartime-site.webp";
import bartimeDoc from "../../../../assets/bartime-doc.webp";

const bartimeSlides = [
  { key: "app", label: "Application mobile" },
  { key: "site", label: "Site vitrine" },
  { key: "doc", label: "Documentation" },
];

const Achievements = () => {
  const [slide, setSlide] = useState(0);
  const slideCount = bartimeSlides.length;
  const goTo = (index) => setSlide((index + slideCount) % slideCount);

  return (
    <div className={styles.container}>
      <h2 className={styles.sectionTitle}>Mes réalisations</h2>

      <div className={styles.grid}>
        <article className={styles.card}>
          <div className={styles.tagsBar}>
            <span>Site vitrine</span>
            <span>Espace admin</span>
            <span>Responsive</span>
          </div>
          <div className={styles.media}>
            <img
              className={styles.mediaImg}
              src={homepage.src}
              alt="Aperçu du site web bien-être réalisé"
            />
          </div>
          <div className={styles.body}>
            <h3 className={styles.cardTitle}>Site Web Bien-être</h3>
            <p className={styles.cardText}>
              Création d'un site web moderne pour une esthéticienne, incluant
              une interface utilisateur élégante et une interface
              d'administration pour gérer les services, les réservations et les
              tarifs.
            </p>
            <p className={styles.cardText}>
              Le design est optimisé pour tous les appareils, ce qui permet une
              navigation facile et confortable sur les écrans de toutes tailles,
              du téléphone à l'ordinateur.
            </p>
            <div className={styles.actions}>
              <a
                className={styles.btn}
                href="https://éclatdebeauté.fr"
                target="_blank"
                rel="noopener noreferrer"
              >
                Voir le site
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </a>
            </div>
          </div>
        </article>

        <article className={styles.card}>
          <div className={styles.tagsBar}>
            <span>iOS</span>
            <span>Android</span>
            <span>Web</span>
            <span>Docs</span>
          </div>
          <div className={`${styles.media} ${styles.mediaBartime}`}>
            <div
              className={styles.carousel}
              role="group"
              aria-roledescription="carrousel"
              aria-label="Aperçus du projet BarTime"
            >
              <div
                className={styles.track}
                style={{ transform: `translateX(-${slide * 100}%)` }}
              >
                <div className={styles.slide}>
                  <div className={styles.phones}>
                    <div className={styles.phone}>
                      <img
                        src={bartimeApp1.src}
                        alt="Écran de commande de l'application BarTime"
                      />
                    </div>
                    <div className={`${styles.phone} ${styles.phoneOffset}`}>
                      <img
                        src={bartimeApp2.src}
                        alt="Écran de la carte de l'application BarTime"
                      />
                    </div>
                  </div>
                </div>
                <div className={styles.slide}>
                  <img
                    className={styles.slideShot}
                    src={bartimeSite.src}
                    alt="Aperçu du site vitrine BarTime"
                  />
                </div>
                <div className={styles.slide}>
                  <img
                    className={styles.slideShot}
                    src={bartimeDoc.src}
                    alt="Aperçu de la documentation BarTime"
                  />
                </div>
              </div>

              <button
                type="button"
                className={`${styles.arrow} ${styles.arrowPrev}`}
                onClick={() => goTo(slide - 1)}
                aria-label="Aperçu précédent"
              >
                <FontAwesomeIcon icon={faChevronLeft} />
              </button>
              <button
                type="button"
                className={`${styles.arrow} ${styles.arrowNext}`}
                onClick={() => goTo(slide + 1)}
                aria-label="Aperçu suivant"
              >
                <FontAwesomeIcon icon={faChevronRight} />
              </button>
              <div className={styles.dots}>
                {bartimeSlides.map((item, index) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`${styles.dot} ${
                      index === slide ? styles.dotActive : ""
                    }`}
                    onClick={() => goTo(index)}
                    aria-label={`Afficher : ${item.label}`}
                    aria-current={index === slide}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className={styles.body}>
            <h3 className={styles.cardTitle}>BarTime</h3>
            <p className={styles.cardTagline}>
              La buvette digitale de votre club.
            </p>
            <p className={styles.cardText}>
              Application mobile iOS et Android, site vitrine et documentation
              complète pour aider les clubs et associations à gérer les ventes,
              les paiements et les équipes de leur buvette.
            </p>
            <div className={styles.actions}>
              <a
                className={styles.btn}
                href="https://apps.apple.com/fr/app/bartime-buvette-de-club/id6823729030"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faApple} /> App Store
              </a>
              <a
                className={styles.btn}
                href="https://play.google.com/store/apps/details?id=fr.samuelgustin.bartime"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faGooglePlay} /> Google Play
              </a>
              <a
                className={`${styles.btn} ${styles.btnGhost}`}
                href="https://bartime.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faGlobe} /> Site web
              </a>
              <a
                className={`${styles.btn} ${styles.btnGhost}`}
                href="https://doc.bartime.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faBook} /> Documentation
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default Achievements;
