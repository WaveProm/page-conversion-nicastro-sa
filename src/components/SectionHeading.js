const SectionHeading = ({ title, subtitle }) => (
  <div className="text-[30px] leading-[1.1] font-medium lg:text-[36px]">
    <h2 className="text-navy">{title}</h2>
    <p className="text-subdued">{subtitle}</p>
  </div>
);

export default SectionHeading;
