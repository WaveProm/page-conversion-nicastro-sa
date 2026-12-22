import PopUpWrapper from "@/components/PopUp/PopUpWrapper";
import CallButton from "@/components/CallButton";
import styles from "./ExpertiseActions.module.css";

const ExpertiseActions = () => (
  <div
    className={`grid gap-2 md:grid-cols-[repeat(2,minmax(0,323px))] ${styles.actions}`}
  >
    <PopUpWrapper offer="expertise offerte" />
    <CallButton />
  </div>
);

export default ExpertiseActions;
