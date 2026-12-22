import Image from "next/image";
import ExpertiseActions from "@/components/ExpertiseActions";
import SectionHeading from "@/components/SectionHeading";

const FramedServicesSection = ({ title, subtitle, image, alt, children }) => (
  <section className="border-t border-line px-3 py-16 md:mx-14 md:border-x md:px-[15px] lg:mr-2 lg:max-w-[1280px] lg:py-24">
    <SectionHeading title={title} subtitle={subtitle} />
    <div className="mt-12 grid overflow-hidden rounded-md bg-panel lg:mt-16 lg:grid-cols-[2fr_3fr]">
      <div className="grid place-items-center bg-navy p-8 md:p-16 lg:p-8 xl:p-16">
        <div className="relative aspect-4/5 w-full max-w-[400px] overflow-hidden rounded-md">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 26vw, (min-width: 464px) 400px, 80vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className="flex flex-col justify-center gap-12 px-6 py-12 md:p-16 lg:p-12 xl:p-16">
        <div className="@container">
          <ul className="grid auto-rows-fr text-lg text-copy @[480px]:grid-cols-[auto_1fr] @[480px]:gap-x-4 @[480px]:text-base @[568px]:grid-cols-2 @[568px]:gap-x-2 @[568px]:text-lg [&>li]:border-t [&>li]:border-line [&>li]:py-6">
            {children}
          </ul>
        </div>
        <ExpertiseActions isOnPaper />
      </div>
    </div>
  </section>
);

export default FramedServicesSection;
