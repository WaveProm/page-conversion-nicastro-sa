export const Credential = ({ icon, iconClassName = "", children }) => (
  <li className="flex items-center gap-4">
    {icon && (
      <img src={icon} alt="" className={`h-auto w-12 shrink-0 ${iconClassName}`} />
    )}
    <span>{children}</span>
  </li>
);

const Credentials = ({ children }) => (
  <ul className="grid grid-cols-2 gap-x-2 gap-y-8 text-base leading-snug text-copy md:text-lg">
    {children}
  </ul>
);

export default Credentials;
