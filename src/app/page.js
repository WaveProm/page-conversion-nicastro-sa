import Hero from "@/components/Hero";
import LogoInfinitCarrousel from "@/components/logoInfinitCarrousel";
import ShareDemo from "@/components/SharingConfig/ShareDemo";
import Form from "@/lib/next-js-form/ReactForm/Form";

export default function Page() {
  const p = "font-extralight text-lg text-white/70";
  return (
    <main>
      <Hero
        src="output.mp4"
        patternSrc="/pattern.svg"
        patternClass="opacity-50 mix-blend-overlay backdrop-saturate-120"
      >
        <h1 className="text-white text-6xl font-extralight">
          Serrurerie & Construction Métallique
        </h1>
        <h1 className="text-white  text-3xl md:text-4xl font-extralight">
          Durable | Précis | Sécurisé | Rapide | Esthétique
        </h1>
        <div className="flex flex-row gap-4 pb-4">
          <div className="py-2 px-2 border border-[#bba201] w-fit">
            <h2 className="text-white text-2xl font-extralight">Depuis 1983</h2>
          </div>
          <div className="py-2 px-2 border border-[#bba201] w-fit">
            <h2 className="text-white text-2xl font-extralight">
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
            href="tel:0761234567"
            className="text-center text-sm text-white bg-red-600/60 rounded-b-xl px-4 py-2 border border-red-600/25"
          >
            J'appel le +41 22 796 22 09
          </a>
        </div>

        <Form />
      </Hero>

      <section className="h-fit min-h-fit lg:h-screen w-full bg-black text-white/90">
        <header className="relative min-h-[300px] h-1/3 w-full">
          <img
            src="/rust.png"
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
          <div
            className="
                px-4 lg:px-24
                flex flex-col gap-y-4
                lg:grid
                grid-cols-1
                grid-rows-4
                lg:grid-cols-3 
                lg:grid-rows-4 
                lg:gap-y-16 
                justify-items-start w-full"
          >
            <h3 className="font-extralight text-2xl lg:text-3xl mb-4 lg:mb-0">
              Pour des constructions <br /> solides & esthétiques.
            </h3>
            <h3 className="text-xl lg:text-2xl font-extralight lg:col-span-2 leading-none mb-4 lg:mb-0">
              N'oubliez pas votre <br /> devis offert.
            </h3>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/1.svg" className="w-12 h-auto" />
              <p className={p}>
                Portes coupe feu &<br />
                Blindées
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/2.svg" className="w-12 h-auto" />
              <p className={p}>
                Maintenance &<br />
                Entretien
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/3.svg" className="w-12 h-auto" />
              <p className={p}>
                Soudures &<br />
                Remplacements
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/4.svg" className="w-12 h-auto" />
              <p className={p}>
                Escaliers &<br />
                Rampes
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/5.svg" className="w-12 h-auto" />
              <p className={p}>
                Portes coupe feu &<br />
                Blindées
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/1.svg" className="w-12 h-auto" />
              <p className={p}>
                Portes coupe feu &<br />
                Blindées
              </p>
            </div>
            <ShareDemo />
          </div>
        </div>
      </section>

      <section className="h-fit min-h-fit lg:h-screen w-full bg-black text-white/90">
        <header className="relative min-h-[300px] h-1/3 w-full">
          <img
            src="/cylindre.png"
            alt="Ouvrage de construction métallique"
            className="h-full w-full object-cover object-top-right"
          />
          {/* Overlay */}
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
          <div
            className="
                px-4 lg:px-24
                flex flex-col gap-y-4
                lg:grid
                grid-cols-1
                grid-rows-4
                lg:grid-cols-3 
                lg:grid-rows-4 
                lg:gap-y-16 
                justify-items-start w-full"
          >
            <h3 className="font-extralight text-2xl lg:text-3xl mb-4 lg:mb-0">
              Pour des constructions <br /> solides & esthétiques.
            </h3>
            <h3 className="text-xl lg:text-2xl font-extralight lg:col-span-2 leading-none mb-4 lg:mb-0">
              N'oubliez pas votre <br />
              devis offert.
            </h3>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/1.svg" className="w-12 h-auto" />
              <p className={p}>
                Portes coupe feu &<br />
                Blindées
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/2.svg" className="w-12 h-auto" />
              <p className={p}>
                Maintenance &<br />
                Entretien
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/3.svg" className="w-12 h-auto" />
              <p className={p}>
                Soudures &<br />
                Remplacements
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/4.svg" className="w-12 h-auto" />
              <p className={p}>
                Escaliers &<br />
                Rampes
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/5.svg" className="w-12 h-auto" />
              <p className={p}>
                Portes coupe feu &<br />
                Blindées
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/1.svg" className="w-12 h-auto" />
              <p className={p}>
                Portes coupe feu &<br />
                Blindées
              </p>
            </div>
            <ShareDemo />
          </div>
        </div>
      </section>

      <section className="h-fit min-h-fit lg:h-screen w-full bg-black text-white/90">
        <header className="relative min-h-[300px] h-1/3 w-full">
          <img
            src="/metal.png"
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
          <div
            className="
                px-4 lg:px-24
                flex flex-col gap-y-4
                lg:grid
                grid-cols-1
                grid-rows-4
                lg:grid-cols-3 
                lg:grid-rows-4 
                lg:gap-y-16 
                justify-items-start w-full"
          >
            <h3 className="font-extralight text-2xl lg:text-3xl mb-4 lg:mb-0">
              Pour des constructions <br /> solides & esthétiques.
            </h3>
            <h3 className="text-xl lg:text-2xl font-extralight lg:col-span-2 leading-none mb-4 lg:mb-0">
              N'oubliez pas votre <br /> devis offert.
            </h3>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/1.svg" className="w-12 h-auto" />
              <p className={p}>
                Portes coupe feu &<br />
                Blindées
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/2.svg" className="w-12 h-auto" />
              <p className={p}>
                Maintenance &<br />
                Entretien
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/3.svg" className="w-12 h-auto" />
              <p className={p}>
                Soudures &<br />
                Remplacements
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/4.svg" className="w-12 h-auto" />
              <p className={p}>
                Escaliers &<br />
                Rampes
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/5.svg" className="w-12 h-auto" />
              <p className={p}>
                Portes coupe feu &<br />
                Blindées
              </p>
            </div>
            <div className="flex flex-row items-center gap-8">
              <img src="/pictogrammes/1.svg" className="w-12 h-auto" />
              <p className={p}>
                Portes coupe feu &<br />
                Blindées
              </p>
            </div>
            <ShareDemo />
          </div>
        </div>
      </section>

      <section className="h-fit min-h-fit lg:h-screen w-full bg-black text-white/90">
        <header className="relative min-h-[300px] h-1/3 w-full">
          <img
            src="/plateau.png"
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
            <h2 className="px-4 text-4xl lg:px-24 pb-4  lg:text-6xl font-extralight">
              Pourquoi NICASTRO SA ?
            </h2>
          </div>
        </header>
        <div className="min-h-fit h-2/3 py-8 flex items-center justify-center">
          <div
            className="
                px-4 lg:px-24
                flex flex-col gap-y-4
                lg:grid
                grid-cols-3
                grid-rows-4
                lg:grid-rows-4 
                lg:gap-y-12 
                justify-items-start w-full"
          >
            <p className="text-md lg:text-3xl font-extralight mb-4 lg:mb-0 col-span-3">
              Un gage de précision
            </p>
            <p className="text-md lg:text-lg font-extralight mb-4 lg:mb-0">
              <span className="font-medium">Esthétique préservée</span>
              <br />
              <span className="text-white/70 lg:text-md">
                Des lignes fines qui modernisent sans dénaturer
              </span>
            </p>

            <p className="text-md lg:text-lg font-extralight mb-4 lg:mb-0">
              <span className="font-medium">Sécurité accrue</span>
              <br />
              <span className="text-white/70 lg:text-md">
                Des ouvrages qui protègent durablement
              </span>
            </p>

            <p className="text-md lg:text-lg font-extralight mb-4 lg:mb-0">
              <span className="font-medium">Sur-mesure sans friction</span>
              <br />
              <span className="text-white/70 lg:text-md">
                Mesures justes, pose nette, délais tenus.
              </span>
            </p>
            <div className="flex flex-row items-center gap-8">
              <img src="/ge.svg" className="w-12 h-auto" />
              <p className={p}>
                Artisans
                <br />
                Locaux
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
            <div className="flex flex-row items-center gap-8">
              <img src="/ch.svg" className="w-12 h-auto" />
              <p className={p}>
                Qualité
                <br />
                Suisse
              </p>
            </div>

            <div className="flex flex-row items-center gap-8">
              <img src="/amsuisse.svg" className="w-18 h-auto" />
              <p className={p}>
                Membre
                <br />
                AM Suisse
              </p>
            </div>

            <div className="flex flex-row items-center gap-8">
              <img src="/formatrice.svg" className="w-14 h-auto" />
              <p className={p}>
                Entreprise
                <br />
                Formatrice
              </p>
            </div>
            <ShareDemo className="col-span-3" />

            <LogoInfinitCarrousel className="col-span-3" />
          </div>
        </div>
      </section>
      <section className="flex flex-col gap-8 min-h-fit h-fit w-full text-white/90 px-4 lg:px-24 lg:my-16">
        <h2 className="text-4xl  pb-4  lg:text-6xl font-extralight">
          Finalement, les 5 étapes pour réaliser votre projet
        </h2>
        <div className="flex flex-row items-center gap-8">
          <img src="/pictogrammes/n1.svg" className="w-12 h-auto" />
          <p className={p}>
            Contactez-nous par formulaire ou au{" "}
            <a href="tel:+41227962209" className="text-[#ffdd00] underline">
              +41 22 796 22 09
            </a>{" "}
            pour bénéficier d’une prise en charge rapide.
          </p>
        </div>
        <div className="flex flex-row items-center gap-8">
          <img src="/pictogrammes/n2.svg" className="w-12 h-auto" />
          <p className={p}>
            Nous concevons et planifions votre projet sur mesure dans les
            moindres détails.
          </p>
        </div>
        <div className="flex flex-row items-center gap-8">
          <img src="/pictogrammes/n3.svg" className="w-12 h-auto" />
          <p className={p}>
            Nous fabriquons vos réalisations avec les meilleurs matériaux et
            méthodes.
          </p>
        </div>
        <div className="flex flex-row items-center gap-8">
          <img src="/pictogrammes/n4.svg" className="w-12 h-auto" />
          <p className={p}>
            Nous installons avec précision dans le plus grand respect de votre
            propriété.
          </p>
        </div>
        <div className="flex flex-row items-center gap-8">
          <img src="/pictogrammes/n5.svg" className="w-12 h-auto" />
          <p className={p}>
            Vous profitez de constructions durables, sécurisées et esthétiques.
          </p>
        </div>
        <ShareDemo />
      </section>
    </main>
  );
}
