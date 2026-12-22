import styles from "./Header.module.scss";
import logo from "../../assets/logo.svg";
import { useEffect, useState } from "react";
import HeaderMenuMobile from "./HeaderMenuMobile/HeaderMenuMobile";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

const Header = ({ pathname = "" }) => {
  const [showHeaderMenuMobile, setShowHeaderMenuMobile] = useState(false);

  useEffect(() => {
    if (showHeaderMenuMobile) {
      document.body.style.overflow = "hidden"; // page bloquée
    } else {
      document.body.style.overflow = "auto"; // page débloquée
    }

    // Nettoyage si le composant est démonté
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showHeaderMenuMobile]);

  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const isActive = (href) => currentPath === href;

  return (
    <header className={`${styles.container} ${styles.animate}`}>
      <a className={styles.logo} href="/">
        <img src={logo.src} alt="logo de l'entreprise SG Web Creation" />
      </a>
      <nav className={styles.nav}>
        <ul className={styles.headerMenu}>
          <li>
            <a
              href="/"
              className={`${styles.navLink} ${isActive("/") ? styles.active : ""}`}
              aria-current={isActive("/") ? "page" : undefined}
            >
              Accueil
            </a>
          </li>
          <li>
            <a href="/#services" className={styles.navLink}>
              Services
            </a>
          </li>
          <li>
            <a
              href="/support"
              className={`${styles.navLink} ${isActive("/support") ? styles.active : ""}`}
              aria-current={isActive("/support") ? "page" : undefined}
            >
              Support
            </a>
          </li>
          <li>
            <a
              href="/contact"
              className={`${styles.navLink} ${isActive("/contact") ? styles.active : ""}`}
              aria-current={isActive("/contact") ? "page" : undefined}
            >
              Contact
            </a>
          </li>
        </ul>
        <button
          type="button"
          className={styles.headerMenuMobileIcon}
          aria-label={
            showHeaderMenuMobile
              ? "Fermer le menu de navigation"
              : "Ouvrir le menu de navigation"
          }
          aria-expanded={showHeaderMenuMobile}
          onClick={() => setShowHeaderMenuMobile(!showHeaderMenuMobile)}
        >
          <FontAwesomeIcon icon={showHeaderMenuMobile ? faXmark : faBars} />
        </button>

        <HeaderMenuMobile
          showHeaderMenuMobile={showHeaderMenuMobile}
          setShowHeaderMenuMobile={setShowHeaderMenuMobile}
        />
      </nav>
      <a href="/contact?type=quote" className={styles.quotationButton}>
        Demander un devis
      </a>
    </header>
  );
};

export default Header;
