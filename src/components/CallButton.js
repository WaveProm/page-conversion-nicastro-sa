const CallButton = ({ isOnPaper = false }) => (
  <a
    href="tel:+41227962209"
    className={`text-center border py-2 px-12 rounded-2xl ${
      isOnPaper
        ? "text-ink border-ink/40"
        : "text-white bg-black/40 border-white/40"
    }`}
  >
    J'appelle le +41 22 796 22 09
  </a>
);

export default CallButton;
