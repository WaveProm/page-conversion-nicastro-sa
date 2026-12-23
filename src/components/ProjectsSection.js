import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";

const Photo = ({ image, imageClassName = "", isLandscape = false, alt }) => (
  <div className={`relative ${isLandscape ? "aspect-3/2" : "aspect-4/5"}`}>
    <Image
      src={image}
      alt={alt}
      fill
      sizes={`(min-width: 1024px) ${isLandscape ? "68vw" : "42vw"}, 100vw`}
      className={`object-cover ${imageClassName}`}
    />
  </div>
);

export const Project = ({
  image,
  imageClassName,
  secondPhoto,
  isLandscape,
  alt,
  title,
  place,
}) => (
  <li
    className={`grid gap-3 lg:gap-16 2xl:gap-24 ${
      isLandscape || secondPhoto
        ? "lg:grid-cols-[minmax(0,1fr)_13rem]"
        : "lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(620px,1fr)]"
    }`}
  >
    <div className={`grid gap-3 ${secondPhoto ? "lg:grid-cols-2" : ""}`}>
      <Photo
        image={image}
        imageClassName={imageClassName}
        isLandscape={isLandscape}
        alt={alt}
      />
      {secondPhoto && <Photo {...secondPhoto} />}
    </div>
    <div className="px-3 text-lg leading-6 md:px-18 lg:px-0">
      <h3 className="font-medium text-copy [text-box:trim-start_cap_alphabetic]">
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
  </section>
);

export default ProjectsSection;
