const EmergencyCard = () => (
  <div className="w-full rounded-2xl border-t border-white/25 bg-black md:w-fit md:min-w-[490px]">
    <p className="px-4 py-3 text-sm font-medium text-white md:text-lg">
      <span className="text-red-500">Une urgence ?</span> Nous vous dépannons
      rapidement.
    </p>
    <a
      href="tel:+41227962209"
      className="block rounded-b-2xl bg-red-600/60 px-4 py-3 text-center text-white"
    >
      J'appelle le +41 22 796 22 09
    </a>
  </div>
);

export default EmergencyCard;
