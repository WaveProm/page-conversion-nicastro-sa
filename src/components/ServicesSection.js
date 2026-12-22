import ExpertiseActions from "@/components/ExpertiseActions";

export const Service = ({ icon, children }) => (
  <li className="flex items-center gap-3">
    <img src={icon} alt="" className="h-auto w-12 shrink-0 brightness-0" />
    <span>{children}</span>
  </li>
);

const ServicesSection = ({ title, subtitle, children }) => (
  <section className="flex min-h-svh flex-col justify-center gap-16 py-20 lg:max-w-[1420px] lg:flex-row-reverse lg:flex-wrap lg:content-center lg:py-24 lg:pr-6 2xl:gap-24">
    <div className="flex flex-col justify-between gap-14 px-3 md:px-18 lg:min-w-0 lg:flex-1 lg:gap-16 lg:px-0">
      <div className="space-y-6">
        <h2 className="text-[30px] leading-[1.1] font-medium lg:text-[36px]">
          {title}
        </h2>
        <p className="text-[22px] leading-[1.2] lg:text-[28px]">{subtitle}</p>
      </div>
      <div className="@container">
        <ul className="grid auto-rows-fr justify-start gap-y-8 text-lg @[480px]:grid-cols-[auto_auto] @[480px]:gap-x-4 @[480px]:gap-y-12 @[480px]:text-base @[540px]:grid-cols-2 @[540px]:justify-stretch @[540px]:gap-x-2 @[540px]:gap-y-16 @[540px]:text-[17px] @[560px]:text-lg">
          {children}
        </ul>
      </div>
      <ExpertiseActions isOnPaper />
    </div>
    <div
      aria-hidden="true"
      className="aspect-4/5 bg-black lg:min-w-0 lg:flex-1 lg:self-start"
    />
  </section>
);

export default ServicesSection;
