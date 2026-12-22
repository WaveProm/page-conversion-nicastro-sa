import SectionHeading from "@/components/SectionHeading";

const Section = ({ title, subtitle, children }) => (
  <section className="flex min-h-svh flex-col justify-center gap-12 px-3 py-16 md:px-18 lg:max-w-[1420px] lg:gap-16 lg:py-24 lg:pr-6 [&>:only-child]:mb-auto">
    <SectionHeading title={title} subtitle={subtitle} />
    {children}
  </section>
);

export default Section;
