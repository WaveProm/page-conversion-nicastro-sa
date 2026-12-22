import Image from "next/image";
import ExpertiseActions from "@/components/ExpertiseActions";

export const Service = ({ icon, children }) => (
  <li className="flex items-center gap-4">
    <img src={icon} alt="" className="h-auto w-12 shrink-0 brightness-0" />
    <span>{children}</span>
  </li>
);

const ServicesSection = ({ title, subtitle, image, alt, children }) => (
  <section className="flex min-h-svh flex-col justify-center gap-16 py-16 lg:max-w-[1420px] lg:flex-row-reverse lg:flex-wrap lg:content-center lg:items-center lg:py-24 lg:pr-6 2xl:gap-24">
    <div className="flex flex-col gap-12 px-3 md:px-18 lg:min-w-0 lg:flex-1 lg:px-0">
      <div className="space-y-4">
        <h2 className="text-[30px] leading-[1.1] font-medium lg:text-[36px]">
          {title}
        </h2>
        <p className="text-[22px] leading-[1.2] lg:text-[28px]">{subtitle}</p>
      </div>
      <div className="@container">
        <ul className="grid auto-rows-fr justify-start gap-y-8 text-lg @[480px]:grid-cols-[auto_auto] @[480px]:gap-x-4 @[480px]:text-base @[568px]:grid-cols-2 @[568px]:justify-stretch @[568px]:gap-x-2 @[568px]:text-lg">
          {children}
        </ul>
      </div>
      <ExpertiseActions isOnPaper />
    </div>
    <div className="relative aspect-4/5 lg:min-w-0 lg:flex-1">
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 42vw, 100vw"
        className="object-cover"
      />
    </div>
  </section>
);

export default ServicesSection;
