export default function Hero({
  video,
  src,
  poster,
  overlayClass = "bg-black/70",
  patternSrc,
  patternClass = "",
  heightClass = "min-h-[1080px] h-[calc(100vh+5vh)]",
  contentClass = "pb-32",
  className = "",
  videoClass = "",
  children,
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
}) {
  return (
    <section
      className={`relative w-full ${heightClass} overflow-hidden ${className}`}
    >
      {video ?? (
        <video
          className={`absolute inset-0 w-full h-full object-cover ${videoClass}`}
          src={src}
          poster={poster}
          autoPlay={autoPlay}
          muted={muted}
          loop={loop}
          playsInline={playsInline}
        />
      )}

      <div className={`absolute inset-0 ${overlayClass}`} aria-hidden="true" />

      <img
        src={patternSrc}
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full object-contain pointer-events-none ${patternClass}`}
      />

      <div className="absolute top-0 right-6 z-1 pointer-events-none">
        <img
          src="/nicastro.svg"
          alt="NICASTRO SA"
          className="w-[120px] lg:w-[150px] h-auto"
        />
      </div>

      <div className="absolute top-0 left-3 md:left-18 z-1 pointer-events-none">
        <img src="ge.svg" className="h-20 md:h-[90px] w-auto opacity-85" />
      </div>

      <div
        className={`${contentClass} absolute inset-0 flex items-end md:items-center justify-start`}
      >
        <div className="py-3 flex flex-col gap-4 px-3 md:px-18 lg:max-w-3/4 relative z-10 w-full max-w-full min-w-0">
          {children}
        </div>
      </div>
    </section>
  );
}
