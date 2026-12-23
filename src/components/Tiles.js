import Image from "next/image";
import Link from "next/link";
import ProgressiveBlur from "@/components/ProgressiveBlur";

export const Tile = ({ href, image, isEmergency = false, children }) => (
  <li>
    <Link
      href={href}
      className={`relative flex aspect-square items-end overflow-hidden bg-black p-6 text-[22px] leading-[1.2] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black md:p-8 lg:text-[28px] ${isEmergency ? "text-emergency" : "text-white"}`}
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 768px) 75vw, 150vw"
        className="object-cover"
      />
      <ProgressiveBlur />
      <span
        className={`absolute inset-0 bg-linear-to-t to-transparent ${isEmergency ? "from-white/90 via-white/70 via-25% to-55%" : "from-ink/80 to-50%"}`}
      />
      <span className="relative flex items-center gap-[0.5em]">
        {children}
        <span className="aspect-square w-[1.14em] shrink-0 bg-current [mask:url(/pictogrammes/chevron-up-right-dotted-2.svg)_center/contain_no-repeat]" />
      </span>
    </Link>
  </li>
);

const Tiles = ({ children }) => (
  <ul className="grid gap-2 md:grid-cols-2">{children}</ul>
);

export default Tiles;
