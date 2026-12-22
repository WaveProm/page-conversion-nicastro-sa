import PopUpWrapper from "@/components/PopUp/PopUpWrapper";
import CallButton from "@/components/CallButton";
import styles from "./ExpertiseActions.module.css";

const Action = ({ backdrop, children }) => (
  <div className={styles.action}>
    {backdrop && <img src={backdrop} alt="" className={styles.backdrop} />}
    {children}
  </div>
);

const ExpertiseActions = ({ hasCall = true, backdrop }) => (
  <div
    className={`grid gap-2 md:w-fit md:max-w-full ${hasCall ? "md:grid-cols-2" : ""} ${styles.actions}`}
  >
    <Action backdrop={backdrop}>
      <PopUpWrapper offer="expertise offerte" />
      <span
        className={styles.symbol}
        data-label="Je veux mon expertise offerte"
      >
        <img src="/pictogrammes/chevron-up-right-dotted-2.svg" alt="" />
      </span>
    </Action>
    {hasCall && (
      <Action backdrop={backdrop}>
        <CallButton />
      </Action>
    )}
  </div>
);

export default ExpertiseActions;
