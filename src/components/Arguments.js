export const Argument = ({ title, children }) => (
  <li>
    <h3 className="text-[22px] leading-[1.2] font-medium text-navy">{title}</h3>
    <p className="mt-2 text-lg text-copy">{children}</p>
  </li>
);

const Arguments = ({ children }) => (
  <ul className="grid gap-8 md:grid-cols-3 md:gap-4">{children}</ul>
);

export default Arguments;
