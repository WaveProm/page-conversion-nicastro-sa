import styles from "./ProgressiveBlur.module.css";

const ProgressiveBlur = () => (
  <span
    aria-hidden="true"
    className={`pointer-events-none absolute inset-x-0 bottom-0 h-3/5 *:absolute *:inset-0 before:absolute before:inset-0 before:bg-linear-to-t before:from-black/60 before:to-transparent ${styles.blur}`}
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
