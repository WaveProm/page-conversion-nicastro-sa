import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";

const FullBleedSection = ({ title, image, alt, children }) => (
  <section className="relative flex min-h-svh flex-col justify-end overflow-hidden [--color-copy:#fff] [--color-navy:#fff]">
    <Image src={image} alt={alt} fill sizes="100vw" className="object-cover" />
    <div className="absolute inset-0 bg-ink/60" />
    <div className="relative flex flex-col gap-12 px-3 py-16 md:px-18 lg:gap-16 lg:py-24">
      <SectionHeading title={title} />
      {children}
    </div>
  </section>
);

export default FullBleedSection;
