export const Step = ({ icon, children }) => (
  <li className="flex items-center gap-4 md:gap-6">
    <img src={icon} alt="" className="h-auto w-10 shrink-0 md:w-12" />
    <p>{children}</p>
  </li>
);

const Steps = ({ children }) => (
  <ol className="grid gap-6 text-lg leading-7 text-copy">{children}</ol>
);

export default Steps;
