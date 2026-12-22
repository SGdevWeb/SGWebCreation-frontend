import styles from "./Btn.module.scss";

function Btn({
  children,
  onClick,
  fontSize,
  buttonStyle,
  variant = "primary",
  type = "button",
  disabled = false,
  ...rest
}) {
  const customStyle = {
    fontSize: fontSize,
    ...buttonStyle,
  };

  const buttonClass = variant === "primary" ? styles.primary : styles.secondary;

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${styles.btn} ${buttonClass}`}
      onClick={onClick}
      style={customStyle}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Btn;
