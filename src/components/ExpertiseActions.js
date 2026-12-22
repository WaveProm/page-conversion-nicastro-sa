import PopUpWrapper from "@/components/PopUp/PopUpWrapper";
import CallButton from "@/components/CallButton";
import styles from "./ExpertiseActions.module.css";

const ExpertiseActions = ({ hasCall = true }) => (
  <div
    className={`grid gap-2 md:w-fit md:max-w-full ${hasCall ? "md:grid-cols-2" : ""} ${styles.actions}`}
  >
    <div className={styles.expertise}>
      <PopUpWrapper offer="expertise offerte" />
      <span
        className={styles.symbol}
        data-label="Je veux mon expertise offerte"
      >
        <img src="/pictogrammes/chevron-up-right-dotted-2.svg" alt="" />
      </span>
    </div>
    {hasCall && <CallButton />}
  </div>
);

export default ExpertiseActions;
