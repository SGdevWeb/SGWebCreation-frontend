import styles from "./HeaderMenuMobile.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faXmark } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import btnStyles from "../../Btn/Btn.module.scss";

const HeaderMenuMobile = ({
  showHeaderMenuMobile,
  setShowHeaderMenuMobile,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (showHeaderMenuMobile) {
      setIsVisible(true);
      // petit timeout pour déclencher l'animation
      setTimeout(() => setIsOpen(true), 10);
    } else if (isVisible) {
      setIsOpen(false);
      // après la durée de l'animation, on retire le menu du DOM
      const timer = setTimeout(() => setIsVisible(false), 400);
      return () => clearTimeout(timer);
    }
  }, [showHeaderMenuMobile, isVisible]);

  if (!isVisible) return null;

  return createPortal(
    <div
      className={`${styles.menuMobileContainer} ${
        isOpen ? styles.open : styles.closed
      }`}
    >
      <div className={styles.icons}>
        <a
          onClick={() => setShowHeaderMenuMobile(false)}
          className={styles.home}
          href="/"
          aria-label="Accueil"
        >
          <FontAwesomeIcon icon={faHouse} />
        </a>
        <button
          type="button"
          className={styles.xmark}
          onClick={() => setShowHeaderMenuMobile(false)}
          aria-label="Fermer le menu de navigation"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      </div>

      <ul className={styles.menuMobile}>
        <li
          onClick={() => setShowHeaderMenuMobile(false)}
          className={styles.menuMobileListItem}
        >
          <a className={styles.link} href="/">
            Accueil
          </a>
        </li>
        <li
          onClick={() => setShowHeaderMenuMobile(false)}
          className={styles.menuMobileListItem}
        >
          <a className={styles.link} href="/#services">
            Services
          </a>
        </li>
        <li
          onClick={() => setShowHeaderMenuMobile(false)}
          className={styles.menuMobileListItem}
        >
          <a className={styles.link} href="/support">
            Support
          </a>
        </li>
        <li
          onClick={() => setShowHeaderMenuMobile(false)}
          className={styles.menuMobileListItem}
        >
          <a className={styles.link} href="/contact">
            Contact
          </a>
        </li>
        <li>
          <div className={styles.btnContainer}>
            <a
              className={`${btnStyles.btn} ${btnStyles.primary}`}
              href="/contact?type=quote"
              onClick={() => setShowHeaderMenuMobile(false)}
              style={{
                width: "100%",
                borderRadius: "5px",
                fontSize: "1.2rem",
                height: "50px",
              }}
            >
              Demander un devis
            </a>
          </div>
        </li>
      </ul>
    </div>,
    document.body
  );
};

export default HeaderMenuMobile;
