const Section = ({ title, subtitle, children }) => (
  <section className="flex flex-col gap-12 px-3 py-16 md:px-18 lg:max-w-[1420px] lg:gap-16 lg:py-24 lg:pr-6">
    <div className="text-[30px] leading-[1.1] font-medium md:text-[48px]">
      <h2 className="text-navy [text-box:trim-start_cap_alphabetic] not-supports-[text-box:trim-start_cap_alphabetic]:-mt-[0.2em]">
        {title}
      </h2>
      {subtitle && <p className="text-subdued">{subtitle}</p>}
    </div>
    {children}
  </section>
);

export default Section;
