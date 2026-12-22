import Hero from "@/components/Hero";
import LogoInfinitCarrousel from "@/components/logoInfinitCarrousel";
import PopUpWrapper from "@/components/PopUp/PopUpWrapper";
import CallButton from "@/components/CallButton";

const Page = () => (
  <main>
    <Hero
      src="/hero.mp4"
      patternSrc="/pattern.svg"
      patternClass="opacity-50 mix-blend-overlay backdrop-saturate-120"
      playsInline
    >
      <h1 className="text-white text-3xl md:text-6xl font-extralight">
        Serrurerie & Construction Métallique
      </h1>
      <p className="text-white text-md md:text-4xl font-extralight">
        Durable | Précis | Sécurisé | Rapide | Esthétique
      </p>
      <div className="flex flex-row gap-4 pb-4">
        <div className="py-2 px-2 border border-[#bba201] w-fit">
          <p className="text-white text-lg font-extralight">Depuis 1983</p>
        </div>
        <div className="py-2 px-2 border border-[#bba201] w-fit">
          <p className="text-white text-lg font-extralight">
            + 20'000 Interventions
          </p>
        </div>
      </div>
      <LogoInfinitCarrousel />

      <div className="flex flex-col items-start md:flex-row md:items-center md:gap-4">
        <PopUpWrapper offer="expertise offerte" />
        <CallButton />
      </div>
    </Hero>
  </main>
);

export default Page;
