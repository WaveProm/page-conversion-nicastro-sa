const CallButton = ({ isOnPaper = false }) => (
  <a
    href="tel:+41227962209"
    className={`grid place-items-center text-center border p-2 rounded-2xl ${
      isOnPaper
        ? "text-navy border-navy/40"
        : "text-white bg-black/40 border-white/40"
    }`}
  >
    <span>
      J'appelle le <span className="whitespace-nowrap">+41 22 796 22 09</span>
    </span>
  </a>
);

export default CallButton;
