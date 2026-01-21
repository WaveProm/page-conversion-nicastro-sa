import Hero from "@/components/Hero";
import LogoInfinitCarrousel from "@/components/logoInfinitCarrousel";
import PopUpWrapper from "@/components/PopUp/PopUpWrapper";
import Form from "@/lib/next-js-form/ReactForm/Form";
import GallerySwitcher from "@/components/gallery/gallery.switch";

export default function Page() {
  const p = "font-extralight text-lg text-white/70";
  return (
    <main>
      <Hero
        src="hero.mp4"
        patternSrc="/pattern.svg"
        patternClass="opacity-50 mix-blend-overlay backdrop-saturate-120"
        playsInline
      >
        <h1 className="text-white text-3xl md:text-6xl font-extralight">
          Serrurerie & Construction Métallique
        </h1>
        <h1 className="text-white text-md md:text-4xl font-extralight">
          Durable | Précis | Sécurisé | Rapide | Esthétique
        </h1>
        <div className="flex flex-row gap-4 pb-4">
          <div className="py-2 px-2 border border-[#bba201] w-fit">
            <h2 className="text-white text-lg font-extralight">Depuis 1983</h2>
          </div>
          <div className="py-2 px-2 border border-[#bba201] w-fit">
            <h2 className="text-white text-lg font-extralight">
              + 20'000 Interventions
            </h2>
          </div>
        </div>
        <LogoInfinitCarrousel />

        <div className="flex flex-col w-full md:w-fit md:min-w-[490px] md:mx-0 gap-2 bg-black border-t border-white/25 rounded-2xl">
          <p className="text-white font-medium text-sm md:text-lg mt-4 px-2.5">
            <span className="px-1 py-1 mr-1 text-red-500">Une urgence ?</span>
            Nous vous dépannons rapidement.
          </p>
          <a
            href="tel:+41227962209"
            className="text-center text-sm text-white bg-red-600/60 rounded-b-xl px-4 py-2 border border-red-600/25"
          >
            J'appelle le +41 22 796 22 09
          </a>
        </div>

        <Form />
      </Hero>

      <section className="h-fit min-h-fit lg:h-screen w-full bg-black text-white/90">
        <header className="relative min-h-[300px] h-1/3 w-full">
          <img
            src="/headers/rust.avif"
            alt="Ouvrage de construction métallique"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-[#140606]/40 saturate-150"
            aria-hidden="true"
          />
          <img
            src="/pattern-orange.svg"
            alt="pattern NICASTRO SA"
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-contain pointer-events-none opacity-45 mix-blend-overlay object-left`}
          />
          <div className="absolute bottom-0 pointer-events-none">
            <h2 className="px-4 text-4xl lg:px-24 pb-4 lg:text-6xl font-extralight">
              Dépannage, Entretien & Réparation
            </h2>
          </div>
        </header>
        <div className="min-h-fit h-2/3 py-8 flex items-center justify-center">
          <div className="px-4 lg:px-24 flex flex-col gap-y-6 lg:grid grid-cols-1 grid-rows-4 lg:grid-cols-3 lg:grid-rows-4 lg:gap-y-16 justify-items-start w-full">
            <h3 className="font-extralight text-2xl lg:text-3xl mb-4 lg:mb-0">
              Pour une intervention rapide <br />& problème réglé efficacement.
            </h3>
            <h3 className="text-xl lg:text-2xl font-extralight lg:col-span-2 leading-none mb-4 lg:mb-0">
              N'oubliez pas votre <br /> devis offert.
            </h3>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/ouverture.svg" className="w-12 h-auto" />
              <p className={p}>
                Ouvertures &<br />
                réparation de portes
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/serrure.svg" className="w-12 h-auto" />
              <p className={p}>
                Réparation de serrures &<br />
                verrous
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/cloture.svg" className="w-12 h-auto" />
              <p className={p}>
                Réparation de portails &<br />
                clôtures
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/soudure.svg" className="w-12 h-auto" />
              <p className={p}>
                Soudures &<br />
                remplacements
              </p>
            </div>
            <div className="flex flex-row items-center gap-8 col-span-2">
              <img
                src="/pictogrammes/maintenance.svg"
                className="w-12 h-auto"
              />
              <p className={p}>
                Maintenance &
                <br />
                entretien
              </p>
            </div>

            <PopUpWrapper />
          </div>
        </div>
      </section>

      <section className="h-fit min-h-fit lg:h-screen w-full bg-black text-white/90">
        <header className="relative min-h-[300px] h-1/3 w-full">
          <img
            src="/headers/cylindre.avif"
            alt="Ouvrage de construction métallique"
            className="h-full w-full object-cover object-top-right"
          />
          <div className="absolute inset-0 bg-black/75" aria-hidden="true" />
          <img
            src="/pattern.svg"
            alt="pattern NICASTRO SA"
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-contain pointer-events-none opacity-10 mix-blend-overlay object-left`}
          />
          <img
            src="/pattern.svg"
            alt="pattern NICASTRO SA"
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-contain pointer-events-none opacity-3 mix-blend-exclusion object-left`}
          />

          <div className="absolute bottom-0 pointer-events-none">
            <h2 className="px-4 text-4xl lg:px-24 pb-4  lg:text-6xl font-extralight">
              Serrurerie, Sécurité & Vitrerie
            </h2>
          </div>
        </header>
        <div className="min-h-fit h-2/3 py-8 flex items-center justify-center">
          <div className="px-4 lg:px-24 flex flex-col gap-y-6 lg:grid grid-cols-1 grid-rows-4 lg:grid-cols-3 lg:grid-rows-4 lg:gap-y-16 justify-items-start w-full">
            <h3 className="font-extralight text-2xl lg:text-3xl mb-4 lg:mb-0">
              Pour des accès sécurisés
              <br /> fluides.
            </h3>
            <h3 className="text-xl lg:text-2xl font-extralight lg:col-span-2 leading-none mb-4 lg:mb-0">
              N'oubliez pas votre <br />
              devis offert.
            </h3>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/coupefeu.svg" className="w-12 h-auto" />
              <p className={p}>
                Portes coupe feu &<br />
                blindées
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/securite.svg" className="w-12 h-auto" />
              <p className={p}>
                Contrôle d'accès &<br />
                haute sécurité
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/grille.svg" className="w-12 h-auto" />
              <p className={p}>
                Grilles de sécurité fixes &<br />
                amovibles
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/portail.svg" className="w-12 h-auto" />
              <p className={p}>
                Portails battants &<br />
                coulissants
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/cloture.svg" className="w-12 h-auto" />
              <p className={p}>
                Clotûres &<br />
                barrières
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/vitrerie.svg" className="w-12 h-auto" />
              <p className={p}>Vitrines</p>
            </div>
            <PopUpWrapper />
          </div>
        </div>
      </section>

      <section className="h-fit min-h-fit lg:h-screen w-full bg-black text-white/90">
        <header className="relative min-h-[300px] h-1/3 w-full">
          <img
            src="/headers/metal.avif"
            fetchPriority="low"
            alt="Ouvrage de construction métallique"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/33" aria-hidden="true" />
          <img
            src="/pattern.svg"
            alt="pattern NICASTRO SA"
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-contain pointer-events-none opacity-75 mix-blend-overlay object-left`}
          />
          <img
            src="/pattern.svg"
            alt="pattern NICASTRO SA"
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-contain pointer-events-none opacity-3 mix-blend-exclusion object-left`}
          />
          <div className="absolute bottom-0 pointer-events-none">
            <h2 className="px-4 text-4xl lg:px-24 pb-4  lg:text-6xl font-extralight">
              Construction Métallique sur Mesure
            </h2>
          </div>
        </header>

        <div className="min-h-fit h-2/3 py-8 flex items-center justify-center">
          <div className="px-4 lg:px-24 flex flex-col gap-y-6 lg:grid grid-cols-1 grid-rows-4 lg:grid-cols-3 lg:grid-rows-4 lg:gap-y-16 justify-items-start w-full">
            <h3 className="font-extralight text-2xl lg:text-3xl mb-4 lg:mb-0">
              Pour des constructions <br /> solides, précises & esthétiques.
            </h3>
            <h3 className="text-xl lg:text-2xl font-extralight lg:col-span-2 leading-none mb-4 lg:mb-0">
              N'oubliez pas votre <br /> devis offert.
            </h3>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/escaliers.svg" className="w-12 h-auto" />
              <p className={p}>
                Escaliers &
                <br />
                rampes
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/grille.svg" className="w-12 h-auto" />
              <p className={p}>
                Garde-corps &
                <br />
                balustrades
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/abri.svg" className="w-12 h-auto" />
              <p className={p}>Abris métalliques</p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/verriere.svg" className="w-12 h-auto" />
              <p className={p}>
                Pergolas &<br />
                Auvents
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/vitrerie.svg" className="w-12 h-auto" />
              <p className={p}>
                Verrières &
                <br />
                Cloisons
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/boite.svg" className="w-12 h-auto" />
              <p className={p}>Boîtes aux lettres</p>
            </div>
            <PopUpWrapper />
          </div>
        </div>
      </section>

      <section className="h-fit min-h-fit lg:h-screen w-full bg-black text-white/90">
        <header className="relative min-h-[300px] h-1/3 w-full">
          <img
            src="/headers/plateau.avif"
            fetchPriority="low"
            alt="Ouvrage de construction métallique"
            className="h-full w-full object-cover object-bottom"
          />

          <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
          <img
            src="/pattern.svg"
            alt="pattern NICASTRO SA"
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-contain pointer-events-none opacity-50 mix-blend-overlay object-left`}
          />
          <div className="absolute bottom-0 pointer-events-none">
            <h2 className="px-4 text-4xl lg:px-24 pb-4 lg:text-6xl font-extralight">
              Pourquoi NICASTRO SA ?
            </h2>
          </div>
        </header>
        <div className="min-h-fit h-2/3 py-8 flex items-center justify-center">
          <div className="px-4 lg:px-24 grid grid-cols-2 gap-y-4 lg:grid-cols-3 lg:gap-y-12 justify-items-start w-full">
            <h3 className="font-extralight text-2xl lg:text-3xl mb-4 lg:mb-0 col-span-2 lg:col-span-3">
              Un gage de précision
            </h3>
            <p className="text-md lg:text-lg font-extralight mb-4 lg:mb-0 col-span-2">
              <span className="font-medium">Esthétique préservée</span>
              <br />
              <span className="text-white/70 lg:text-md">
                Des lignes fines qui modernisent sans dénaturer
              </span>
            </p>

            <p className="text-md lg:text-lg font-extralight mb-4 lg:mb-0 col-span-2">
              <span className="font-medium">Sécurité accrue</span>
              <br />
              <span className="text-white/70 lg:text-md">
                Des ouvrages qui protègent durablement
              </span>
            </p>

            <p className="text-md lg:text-lg font-extralight mb-4 lg:mb-0 col-span-2 lg:col-span-3">
              <span className="font-medium">Sur-mesure sans friction</span>
              <br />
              <span className="text-white/70 lg:text-md">
                Mesures justes, pose nette, délais tenus.
              </span>
            </p>
            <div className="flex flex-row items-center gap-4 md:gap-8">
              <img src="/ge.svg" className="w-12 h-auto" />
              <p className={p}>
                Artisans
                <br />
                Locaux
              </p>
            </div>

            <div className="flex flex-row items-center gap-4 md:gap-8 my-4">
              <img src="/ch.svg" className="w-12 h-auto" />
              <p className={p}>
                Qualité
                <br />
                Suisse
              </p>
            </div>
            <p className="text-[#ffdd00] text-2xl font-extralight">
              Depuis
              <br />
              1983
            </p>

            <p className="text-[#ffdd00] text-2xl font-extralight">
              + 20'000
              <br />
              Interventions
            </p>

            <div className="flex flex-row items-center gap-4 md:gap-8 my-4">
              <img src="/amsuisse.svg" className="w-12 md:w-18 h-auto" />
              <p className={p}>
                Membre
                <br />
                AM Suisse
              </p>
            </div>

            <div className="flex flex-row items-center gap-4 md:gap-8 my-4">
              <img src="/formatrice.svg" className="w-12 md:w-14 h-auto" />
              <p className={p}>
                Entreprise
                <br />
                Formatrice
              </p>
            </div>
            <PopUpWrapper className="col-span-2 lg:col-span-3" />

            <LogoInfinitCarrousel className="col-span-2 lg:col-span-3" />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-8 min-h-fit h-fit w-full text-white/90 px-4 lg:px-24 lg:my-16">
        <h2 className="text-4xl  pb-4  lg:text-6xl font-extralight">
          Les 5 étapes pour réaliser votre projet
        </h2>
        <div className="flex flex-row items-center gap-8">
          <img src="/pictogrammes/n1.svg" className="w-10 md:w-12 h-auto" />
          <p className={p}>
            Contactez-nous par formulaire ou au{" "}
            <a href="tel:+41227962209" className="text-[#ffdd00] underline">
              +41 22 796 22 09
            </a>{" "}
            pour bénéficier d’une prise en charge rapide.
          </p>
        </div>
        <div className="flex flex-row items-center gap-8">
          <img src="/pictogrammes/n2.svg" className="w-10 md:w-12 h-auto" />
          <p className={p}>
            Nous concevons et planifions votre projet sur mesure dans les
            moindres détails.
          </p>
        </div>
        <div className="flex flex-row items-center gap-8">
          <img src="/pictogrammes/n3.svg" className="w-10 md:w-12 h-auto" />
          <p className={p}>
            Nous fabriquons vos réalisations avec les meilleurs matériaux et
            méthodes.
          </p>
        </div>
        <div className="flex flex-row items-center gap-8">
          <img src="/pictogrammes/n4.svg" className="w-10 md:w-12 h-auto" />
          <p className={p}>
            Nous installons avec précision dans le plus grand respect de votre
            propriété.
          </p>
        </div>
        <div className="flex flex-row items-center gap-8">
          <img src="/pictogrammes/n5.svg" className="w-10 md:w-12 h-auto" />
          <p className={p}>
            Vous profitez de constructions durables, sécurisées et esthétiques.
          </p>
        </div>
        <PopUpWrapper />
      </section>
      <section className="mt-8 md:mt-0 min-h-fit lg:h-screen w-full bg-black text-white/90">
        <header className="relative min-h-[300px] h-1/3 w-full">
          <div className="absolute inset-0 bg-black/63" aria-hidden="true" />
          <img
            src="/headers/outil.webp"
            fetchPriority="low"
            alt="Ouvrage de construction métallique"
            className="h-full w-full object-cover object-bottom"
          />
          <img
            src="/pattern.svg"
            alt="pattern NICASTRO SA"
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-contain pointer-events-none opacity-33 object-left mix-blend-overlay`}
          />
          <img
            src="/pattern.svg"
            alt="pattern NICASTRO SA"
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-contain pointer-events-none opacity-3 mix-blend-exclusion object-left`}
          />
          <div className="absolute bottom-0 pointer-events-none">
            <h2 className="px-4 text-4xl lg:px-24 pb-4 lg:text-6xl font-extralight">
              Quelques réalisations
            </h2>
            <p className="ml-0.5 px-4 text-md lg:px-24 pb-4 lg:text-xl font-extralight text-[#ffdd00]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                className="mr-2 mb-1 inline"
                viewBox="0 0 16 16"
              >
                <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2" />
              </svg>
              Cliquez sur l'image pour découvrir le projet
            </p>
          </div>
        </header>
        <div className="flex">
          <GallerySwitcher />
        </div>
      </section>
    </main>
  );
}
