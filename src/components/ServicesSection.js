import ExpertiseActions from "@/components/ExpertiseActions";

export const Service = ({ icon, children }) => (
  <li className="flex items-center gap-6 md:flex-col md:gap-4">
    <img
      src={icon}
      alt=""
      className="size-12 shrink-0 object-contain brightness-0"
    />
    <span className="text-lg font-light text-balance">{children}</span>
  </li>
);

const ServicesSection = ({ title, subtitle, children }) => (
  <section className="flex min-h-svh flex-col justify-center gap-12 lg:gap-16">
    <div className="px-3 md:px-18 md:text-center">
      <h2 className="text-3xl md:text-5xl font-extralight text-balance">
        {title}
      </h2>
      <p className="mt-4 text-xl md:text-3xl font-extralight text-balance">
        {subtitle}
      </p>
      <ul className="mt-12 grid gap-6 md:grid-cols-3 md:gap-x-8 md:gap-y-12 lg:mt-16">
        {children}
      </ul>
      <div className="mt-8 md:flex md:justify-center lg:mt-12">
        <ExpertiseActions isOnPaper />
      </div>
    </div>
    <div aria-hidden="true" className="aspect-3/2 bg-black md:mx-4 lg:mx-0" />
  </section>
);

export default ServicesSection;
