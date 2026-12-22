export const Step = ({ children }) => (
  <li className="flex gap-4 [counter-increment:step] before:w-6 before:shrink-0 before:text-[22px] before:leading-7 before:font-medium before:text-navy before:content-[counter(step)]">
    <p>{children}</p>
  </li>
);

const Steps = ({ children }) => (
  <ol className="grid gap-6 text-lg leading-7 text-copy [counter-reset:step]">
    {children}
  </ol>
);

export default Steps;
