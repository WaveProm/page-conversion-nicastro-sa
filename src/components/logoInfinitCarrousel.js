import MarqueeTrack from "@/components/MarqueeTrack";

const LOGOS = [
  "grange-white",
  "rosset-white",
  "borycie",
  "gerofinance",
  "vdg",
  "vernier",
  "hesso",
];

export default function LogoInfinitCarrousel({ className = "" }) {
  return (
    <div
      className={`relative w-full overflow-hidden my-8 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] ${className}`}
    >
      <MarqueeTrack>
        {LOGOS.map((logo) => (
          <img
            key={logo}
            src={`/logos_clients/${logo}.svg`}
            alt={logo}
            className="h-10 md:h-12 w-auto shrink-0 filter brightness-0 invert pointer-events-none select-none"
            loading="eager"
            decoding="async"
            draggable="false"
          />
        ))}
      </MarqueeTrack>
    </div>
  );
}
