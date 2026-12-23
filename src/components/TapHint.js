import styles from "./TapHint.module.css";

const TapHint = () => (
  <span aria-hidden="true" className={styles.hint}>
    <span className={styles.wave} />
    <img
      src="/pictogrammes/hand-rays-fill-rays.svg"
      alt=""
      className={styles.rays}
    />
    <img
      src="/pictogrammes/hand-rays-fill-hand.svg"
      alt=""
      className={styles.hand}
    />
  </span>
);

export default TapHint;
