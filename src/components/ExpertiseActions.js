import PopUpWrapper from "@/components/PopUp/PopUpWrapper";
import CallButton from "@/components/CallButton";

const ExpertiseActions = ({ isOnPaper = false }) => (
  <div className="flex flex-col items-start md:flex-row md:flex-wrap md:items-center md:gap-x-4">
    <PopUpWrapper
      offer="expertise offerte"
      className={isOnPaper ? "[&>button]:bg-ink [&>button]:text-paper" : ""}
    />
    <CallButton isOnPaper={isOnPaper} />
  </div>
);

export default ExpertiseActions;
