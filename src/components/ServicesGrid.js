export const Service = ({ icon, children }) => (
  <li className="flex flex-col gap-2 @[722px]:flex-row @[722px]:items-center @[722px]:gap-4">
    <img
      src={icon}
      alt=""
      className="size-10 shrink-0 object-contain object-left brightness-0 @[722px]:h-auto @[722px]:w-12"
    />
    <span>{children}</span>
  </li>
);

const ServicesGrid = ({ isWide = true, children }) => (
  <div className="@container">
    <ul
      className={`grid grid-cols-2 gap-x-4 gap-y-6 text-base leading-snug text-copy @[480px]:grid-cols-3 @[722px]:auto-rows-fr @[722px]:gap-y-12 @[722px]:text-lg ${isWide ? "@[1164px]:grid-cols-4" : ""} [&_br]:hidden @[872px]:[&_br]:inline`}
    >
      {children}
    </ul>
  </div>
);

export default ServicesGrid;
