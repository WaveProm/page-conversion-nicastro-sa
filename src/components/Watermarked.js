const Watermarked = ({ children }) => (
  <div className="relative [--gutter-width:calc(100vh*70.6/573.35)] lg:[&>section:not([data-full-bleed])]:mr-[calc(1%+var(--gutter-width)+48px)]">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-[1%] z-10 hidden w-(--gutter-width) mix-blend-difference lg:block"
    >
      <img
        src="/logo-blueprint-nicastrosa-difference.svg"
        alt=""
        className="sticky top-0 h-screen w-full"
      />
    </div>
    {children}
  </div>
);

export default Watermarked;
