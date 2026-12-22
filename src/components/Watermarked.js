const Watermarked = ({ children }) => (
  <div className="relative [--gutter-width:calc(100vh*70.6/573.35)]">
    <div
      aria-hidden="true"
      className="absolute inset-y-0 right-[1%] hidden w-(--gutter-width) lg:block"
    >
      <img
        src="/logo-blueprint-nicastrosa.svg"
        alt=""
        className="sticky top-0 h-screen w-full"
      />
    </div>
    <div className="lg:mr-[calc(1%+var(--gutter-width)+48px)]">{children}</div>
  </div>
);

export default Watermarked;
