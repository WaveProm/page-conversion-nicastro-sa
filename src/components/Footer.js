export default function Footer() {
  const addr = "DN Nicastro SA";
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    addr
  )}`;

  return (
    <footer className="w-full bg-black text-white">
      <div
        className="
              px-4
              pb-[130px] 
              pt-[110px]
              grid 
              grid-cols-2
              justify-items-start
              gap-y-16
              w-full
              lg:px-24
              lg:grid-cols-3
              lg:grid-rows-1
              "
      >
        <img
          src="/nicastro.svg"
          alt="NICASTRO SA"
          className="mt-1.5 h-[110px] w-auto"
        />
        <div className="text-sm leading-6">
          <p className="font-medium">NICASTRO SA</p>
          <p>
            <a href={maps} target="_blank" className="hover:underline">
              Ch. De-Maisonneuve 10
              <br />
              1219 Châtelaine
            </a>
          </p>
          <p>
            <a href="tel:+41227962209" className="hover:underline">
              +41 22 796 22 09
            </a>
          </p>
          <p>
            <a
              href="mailto:info@nicastrosa.ch"
              target="_blank"
              className="hover:underline"
            >
              info@nicastrosa.ch
            </a>
          </p>
        </div>
        <a href="https://www.waveprom.com/">
          <p>
            Site réalisé par
            <img src="/waveprom.svg" className="h-5 w-auto mt-2" />
          </p>
        </a>
        <small className="text-white/50 col-span-2 translate-y-[100px]">
          Mentions légales & <br /> Politique de confidentialité
        </small>
      </div>
    </footer>
  );
}
