export const Credential = ({ icon, iconClassName = "", children }) => (
  <li className="flex items-center gap-4">
    {icon && (
      <img src={icon} alt="" className={`h-auto w-12 shrink-0 ${iconClassName}`} />
    )}
    <span>{children}</span>
  </li>
);

export const Figure = ({ children }) => (
  <Credential>
    <span className="text-2xl leading-tight font-medium text-navy">
      {children}
    </span>
  </Credential>
);

const Credentials = ({ children }) => (
  <div className="@container">
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 text-base leading-snug text-copy @[600px]:grid-cols-3 @[600px]:text-lg @[1100px]:grid-cols-6">
      {children}
    </ul>
  </div>
);

export default Credentials;
