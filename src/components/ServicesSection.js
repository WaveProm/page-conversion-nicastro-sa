import ExpertiseActions from "@/components/ExpertiseActions";

export const Service = ({ icon, children }) => (
  <li className="flex items-center gap-4">
    <img src={icon} alt="" className="h-auto w-12 shrink-0 brightness-0" />
    <span>{children}</span>
  </li>
);

const ServicesSection = ({ title, subtitle, children }) => (
  <section className="flex min-h-svh flex-col justify-center gap-12 lg:flex-row-reverse lg:flex-wrap lg:content-center lg:items-start lg:gap-16 lg:pr-[min(6%,86px)]">
    <div className="px-3 md:px-18 lg:min-w-0 lg:flex-1 lg:px-0">
      <h2 className="text-3xl leading-[1.1] font-medium lg:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-xl leading-[1.2] lg:text-2xl">{subtitle}</p>
      <div className="@container mt-8 lg:mt-12">
        <ul className="grid auto-rows-fr justify-start gap-x-8 gap-y-8 text-lg @[480px]:grid-cols-[auto_auto] @[480px]:gap-x-4 @[480px]:text-base @[540px]:gap-x-8 @[540px]:text-lg">
          {children}
        </ul>
      </div>
      <div className="mt-4 lg:mt-8">
        <ExpertiseActions isOnPaper />
      </div>
    </div>
    <div
      aria-hidden="true"
      className="aspect-3/2 bg-black md:mx-4 lg:mx-0 lg:min-w-0 lg:flex-1"
    />
  </section>
);

export default ServicesSection;
