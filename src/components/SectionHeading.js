const SectionHeading = ({ title, subtitle }) => (
  <div className="@container">
    <div className="text-[clamp(30px,7.7cqi,48px)] leading-[1.1] lg:text-[clamp(36px,7.7cqi,48px)]">
      <h2 className="font-medium text-navy [text-box:trim-start_cap_alphabetic] not-supports-[text-box:trim-start_cap_alphabetic]:-mt-[0.2em]">
        {title}
      </h2>
      {subtitle && <p className="font-normal text-subdued">{subtitle}</p>}
    </div>
  </div>
);

export default SectionHeading;
