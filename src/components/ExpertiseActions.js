import PopUpWrapper from "@/components/PopUp/PopUpWrapper";
import CallButton from "@/components/CallButton";

const ExpertiseActions = ({ isOnPaper = false }) => (
  <div className="grid gap-2 md:grid-cols-[repeat(2,minmax(0,323px))]">
    <PopUpWrapper
      offer="expertise offerte"
      className={`[&>button]:my-0 [&>button]:w-full [&>button]:min-w-0 [&>button]:self-stretch [&>button]:px-2 [&>button]:text-balance ${
        isOnPaper ? "[&>button]:bg-navy [&>button]:text-paper" : ""
      }`}
    />
    <CallButton isOnPaper={isOnPaper} />
  </div>
);

export default ExpertiseActions;
