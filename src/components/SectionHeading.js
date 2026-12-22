const SectionHeading = ({ title, subtitle }) => (
  <div className="text-[clamp(30px,7.7cqi,56px)] lg:text-[clamp(36px,7.7cqi,56px)] leading-[1.1] font-medium">
    <h2 className="text-navy [text-box:trim-start_cap_alphabetic] not-supports-[text-box:trim-start_cap_alphabetic]:-mt-[0.2em]">
      {title}
    </h2>
    <p className="text-subdued">{subtitle}</p>
  </div>
);

export default SectionHeading;
