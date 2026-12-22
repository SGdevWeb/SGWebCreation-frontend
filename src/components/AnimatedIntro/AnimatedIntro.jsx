import { useEffect, useRef, useState } from "react";
import logo from "../../assets/logo.svg";
import styles from "./AnimatedIntro.module.scss";

const AnimatedIntro = () => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const today = new Date().toISOString().split("T")[0]; // Date au format YYYY-MM-DD
    const lastSeenDate = localStorage.getItem("animationDate");

    // Si l'animation a déjà été vue aujourd'hui, on ne l'affiche pas
    if (lastSeenDate === today) {
      setIsChecking(false);
      return;
    }

    setIsVisible(true);
    setIsChecking(false);

    // Met à jour la date de la dernière animation vue
    const dateTimer = setTimeout(
      () => localStorage.setItem("animationDate", today),
      1000
    );

    // Lancer l'animation puis retirer l'overlay après 2 secondes
    const revealTimer = setTimeout(() => setIsRevealed(true), 1000);
    const hideTimer = setTimeout(() => setIsVisible(false), 2000);

    return () => {
      clearTimeout(dateTimer);
      clearTimeout(revealTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (isChecking || !isVisible) return null;

  return (
    <div
      className={`${styles.imageContainer} ${
        isRevealed ? styles.revealed : ""
      }`}
      aria-hidden="true"
    >
      <img
        src={logo.src}
        alt=""
        className={`${styles.image} ${styles.imageLeft} ${
          isRevealed ? styles.revealed : ""
        }`}
      />
      <img
        src={logo.src}
        alt=""
        className={`${styles.image} ${styles.imageRight} ${
          isRevealed ? styles.revealed : ""
        }`}
      />
    </div>
  );
};

export default AnimatedIntro;
