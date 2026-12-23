import Image from "next/image";
import Link from "next/link";

export const Tile = ({ href, image, children }) => (
  <li>
    <Link
      href={href}
      className="relative flex aspect-square items-end bg-black p-6 text-[22px] leading-[1.2] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black md:p-8 lg:text-[28px]"
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 768px) 75vw, 150vw"
        className="object-cover"
      />
      <span className="absolute inset-0 bg-linear-to-t from-ink/80 to-transparent to-50%" />
      <span className="relative flex items-center gap-[0.5em]">
        {children}
        <img
          src="/pictogrammes/chevron-up-right-dotted-2.svg"
          alt=""
          className="w-[1.14em] shrink-0"
        />
      </span>
    </Link>
  </li>
);

const Tiles = ({ children }) => (
  <ul className="grid gap-2 md:grid-cols-2">{children}</ul>
);

export default Tiles;
