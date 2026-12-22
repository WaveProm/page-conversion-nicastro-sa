import Image from "next/image";
import ExpertiseActions from "@/components/ExpertiseActions";
import SectionHeading from "@/components/SectionHeading";

export const Project = ({ image, alt, title, place }) => (
  <li className="grid gap-6 lg:grid-cols-2 lg:gap-16 xl:grid-cols-[minmax(0,1fr)_minmax(620px,1fr)] 2xl:gap-24">
    <div className="relative aspect-4/5">
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 42vw, 100vw"
        className="object-cover"
      />
    </div>
    <div className="px-3 text-[22px] leading-[1.2] md:px-18 lg:px-0 lg:text-[30px]">
      <h3 className="font-medium text-navy [text-box:trim-start_cap_alphabetic]">
        {title}
      </h3>
      <p className="font-normal text-subdued">{place}</p>
    </div>
  </li>
);

const ProjectsSection = ({ title, children }) => (
  <section className="flex min-h-svh flex-col gap-12 py-16 lg:max-w-[1420px] lg:gap-16 lg:py-24 lg:pr-6">
    <div className="px-3 md:px-18">
      <SectionHeading title={title} />
    </div>
    <ul className="grid gap-16">{children}</ul>
    <div className="px-3 md:px-18">
      <ExpertiseActions />
    </div>
  </section>
);

export default ProjectsSection;
