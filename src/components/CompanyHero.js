import Hero from "@/components/Hero";
import LogoInfinitCarrousel from "@/components/logoInfinitCarrousel";
import ExpertiseActions from "@/components/ExpertiseActions";
import AutoplayVideo from "@/components/AutoplayVideo";

const CompanyHero = () => (
  <Hero
    media={
      <AutoplayVideo
        src="/welding-hero.mp4"
        poster="/welding-hero-poster.webp"
      />
    }
    overlayClass="bg-ink/60"
    heightClass="h-[calc(100svh-1px)] min-h-[552px] landscape:min-h-[582px]"
    contentClass="pt-28 pb-9 lg:pb-17 short:pb-4! md:items-end!"
    patternSrc="/pattern.svg"
    patternClass="object-bottom opacity-50 mix-blend-overlay backdrop-saturate-120"
  >
    <h1 className="text-white text-[22px] leading-[1.15] md:text-[40px] xl:text-[44px] font-medium uppercase">
      Serrurerie & Construction Métallique
    </h1>
    <p className="text-white text-md md:text-4xl">
      Durable · Précis · Sécurisé · Rapide · Esthétique
    </p>
    <div className="flex flex-row gap-4 pb-4 short:pb-0">
      <div className="py-2 px-2 border border-[#bba201] w-fit">
        <p className="text-white text-lg">Depuis 1983</p>
      </div>
      <div className="py-2 px-2 border border-[#bba201] w-fit">
        <p className="text-white text-lg">+ 20'000 Interventions</p>
      </div>
    </div>
    <LogoInfinitCarrousel className="short:my-2!" />

    <div data-full-bleed className="my-4 short:my-0">
      <ExpertiseActions />
    </div>
  </Hero>
);

export default CompanyHero;
