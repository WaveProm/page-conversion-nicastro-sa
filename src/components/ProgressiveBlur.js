import styles from "./ProgressiveBlur.module.css";

const ProgressiveBlur = () => (
  <span
    aria-hidden="true"
    className={`pointer-events-none absolute inset-x-0 bottom-0 h-1/3 *:absolute *:inset-0 ${styles.blur}`}
  >
    <span />
    <span />
    <span />
    <span />
    <span />
    <span />
    <span />
    <span />
  </span>
);

export default ProgressiveBlur;
