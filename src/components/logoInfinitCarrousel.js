export default function LogoInfinitCarrousel({ className = "" }) {
  const logos = [
    "grange-white",
    "rosset-white",
    "borycie",
    "gerofinance",
    "vdg",
    "vernier",
    "hesso",
  ];
  const items = [...logos, ...logos];

  return (
    <div className={`group relative w-full overflow-hidden my-8 ${className}`}>
      <div className="logo-track flex gap-8 md:gap-10 will-change-transform">
        {items.map((logo, i) => (
          <img
            key={`${logo}-${i}`}
            src={`/logos_clients/${logo}.svg`}
            alt={logo}
            className="h-10 md:h-12 w-auto shrink-0 filter brightness-0 invert pointer-events-none select-none"
            loading="eager"
            decoding="async"
            draggable="false"
            aria-hidden={i >= logos.length ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
