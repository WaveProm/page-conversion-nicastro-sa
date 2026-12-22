export const Argument = ({ title, children }) => (
  <li>
    <h3 className="text-[22px] leading-[1.2] font-medium text-navy">{title}</h3>
    <p className="mt-2 text-lg text-copy">{children}</p>
  </li>
);

const Arguments = ({ className = "", children }) => (
  <ul className={`grid gap-8 ${className}`}>{children}</ul>
);

export default Arguments;
