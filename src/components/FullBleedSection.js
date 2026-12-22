import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";

const FullBleedSection = ({ title, image, alt, media, children }) => (
  <section
    data-full-bleed
    className="relative flex min-h-svh flex-col justify-end overflow-hidden [--color-copy:#fff] [--color-navy:#fff]"
  >
    {media ?? (
      <Image src={image} alt={alt} fill sizes="100vw" className="object-cover" />
    )}
    <div className="absolute inset-0 bg-ink/60" />
    <div className="relative flex flex-col gap-12 px-3 py-16 md:px-18 lg:gap-16 lg:py-24 lg:pr-[calc(1%+var(--gutter-width)+48px)]">
      <SectionHeading title={title} />
      {children}
    </div>
  </section>
);

export default FullBleedSection;
