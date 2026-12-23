import PopUpWrapper from "@/components/PopUp/PopUpWrapper";
import CallButton from "@/components/CallButton";
import EmergencyButton from "@/components/EmergencyButton";
import styles from "./ExpertiseActions.module.css";

const Action = ({ backdrop, className = "", children }) => (
  <div className={`${styles.action} ${className}`}>
    {backdrop && <img src={backdrop} alt="" className={styles.backdrop} />}
    {children}
  </div>
);

const ExpertiseActions = ({ isEmergency = false, backdrop }) => (
  <div
    className={`grid gap-2 md:w-fit md:max-w-full ${isEmergency ? "xl:grid-cols-2" : "md:grid-cols-2"} ${styles.actions}`}
  >
    {isEmergency && (
      <Action className={styles.emergency}>
        <EmergencyButton />
      </Action>
    )}
    <Action backdrop={backdrop}>
      <PopUpWrapper offer="expertise offerte" />
      <span
        className={styles.symbol}
        data-label="Je veux mon expertise offerte"
      >
        <img src="/pictogrammes/chevron-up-right-dotted-2.svg" alt="" />
      </span>
    </Action>
    {!isEmergency && (
      <Action backdrop={backdrop}>
        <CallButton />
      </Action>
    )}
  </div>
);

export default ExpertiseActions;
