import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";

const SplitSection = ({ title, subtitle, image, alt, children }) => (
  <section className="flex flex-col gap-16 py-16 lg:max-w-[1420px] lg:flex-row-reverse lg:items-start lg:py-24 lg:pr-6 2xl:gap-24">
    <div className="flex flex-col gap-12 px-3 md:px-18 lg:min-w-0 lg:flex-1 lg:px-0">
      <SectionHeading title={title} subtitle={subtitle} />
      {children}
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

export default SplitSection;
