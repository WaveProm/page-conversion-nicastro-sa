export const ClientLogo = ({ src, name, className }) => (
  <li>
    <img src={src} alt={name} className={`w-auto ${className}`} />
  </li>
);

const ClientLogos = ({ children }) => (
  <ul className="flex flex-wrap items-center gap-x-10 gap-y-6 md:gap-x-14">
    {children}
  </ul>
);

export default ClientLogos;
