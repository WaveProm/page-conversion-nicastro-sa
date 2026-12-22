import PopUpWrapper from "@/components/PopUp/PopUpWrapper";
import CallButton from "@/components/CallButton";

const ExpertiseActions = ({ isOnPaper = false }) => (
  <div className="flex gap-2 max-md:justify-center">
    <PopUpWrapper
      offer="expertise offerte"
      className={`min-w-0 basis-[323px] [&>button]:my-0 [&>button]:w-full [&>button]:min-w-0 [&>button]:self-stretch [&>button]:px-2 [&>button]:text-balance ${
        isOnPaper ? "[&>button]:bg-ink [&>button]:text-paper" : ""
      }`}
    />
    <CallButton isOnPaper={isOnPaper} />
  </div>
);

export default ExpertiseActions;
