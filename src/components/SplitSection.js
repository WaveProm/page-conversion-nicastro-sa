import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";

const SplitSection = ({ title, subtitle, image, alt, children }) => (
  <section className="flex min-h-svh flex-col justify-center py-16 lg:max-w-[1420px] lg:py-24 lg:pr-6">
    <div className="grid gap-y-12 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-16 xl:grid-cols-[minmax(0,1fr)_minmax(620px,1fr)] 2xl:gap-x-24">
      <div className="px-3 md:px-18 lg:col-start-2 lg:px-0">
        <SectionHeading title={title} subtitle={subtitle} />
      </div>
      <div className="relative aspect-4/5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="@container flex min-w-0 flex-col gap-12 px-3 md:px-18 lg:col-start-2 lg:px-0">
        {children}
      </div>
    </div>
  </section>
);

export default SplitSection;
