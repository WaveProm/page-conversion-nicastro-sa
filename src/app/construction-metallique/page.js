import Hero from "@/components/Hero";
import LogoInfinitCarrousel from "@/components/logoInfinitCarrousel";
import ExpertiseActions from "@/components/ExpertiseActions";
import AutoplayVideo from "@/components/AutoplayVideo";
import Watermarked from "@/components/Watermarked";
import ServicesSection, { Service } from "@/components/ServicesSection";
import FramedServicesSection from "@/components/FramedServicesSection";

const LocksmithServices = () => (
  <>
    <Service icon="/pictogrammes/coupefeu.svg">
      Portes coupe-feu &
      <br />
      blindées
    </Service>
    <Service icon="/pictogrammes/securite.svg">
      Contrôle d'accès &
      <br />
      haute sécurité
    </Service>
    <Service icon="/pictogrammes/grille.svg">
      Grilles de sécurité fixes &
      <br />
      amovibles
    </Service>
    <Service icon="/pictogrammes/portail.svg">
      Portails battants &
      <br />
      coulissants
    </Service>
    <Service icon="/pictogrammes/cloture.svg">
      Clôtures &
      <br />
      barrières
    </Service>
    <Service icon="/pictogrammes/vitrerie.svg">Vitrines</Service>
  </>
);

const Page = () => (
  <main data-theme="light" className="bg-paper text-ink font-sans">
    <Hero
      video={
        <AutoplayVideo
          src="/welding-hero.mp4"
          poster="/welding-hero-poster.webp"
        />
      }
      overlayClass="bg-ink/60"
      patternSrc="/pattern.svg"
      patternClass="opacity-50 mix-blend-overlay backdrop-saturate-120"
    >
      <h1 className="text-white text-3xl md:text-6xl font-medium">
        Serrurerie & Construction Métallique
      </h1>
      <p className="text-white text-md md:text-4xl">
        Durable | Précis | Sécurisé | Rapide | Esthétique
      </p>
      <div className="flex flex-row gap-4 pb-4">
        <div className="py-2 px-2 border border-[#bba201] w-fit">
          <p className="text-white text-lg">Depuis 1983</p>
        </div>
        <div className="py-2 px-2 border border-[#bba201] w-fit">
          <p className="text-white text-lg">+ 20'000 Interventions</p>
        </div>
      </div>
      <LogoInfinitCarrousel />

      <div className="my-4">
        <ExpertiseActions />
      </div>
    </Hero>

    <Watermarked>
      <ServicesSection
        title="Serrurerie, Sécurité & Vitrerie"
        subtitle="Pour des accès sécurisés fluides."
        image="/visuals/yellow-glazed-door.png"
        alt="Une porte métallique jaune vif à deux vantaux inégaux, vitrée dans sa moitié haute et surmontée de quatre carreaux, dans un mur clair, un lecteur de badge à sa droite."
      >
        <LocksmithServices />
      </ServicesSection>
      <FramedServicesSection
        title="Serrurerie, Sécurité & Vitrerie"
        subtitle="Pour des accès sécurisés fluides."
        image="/visuals/yellow-glazed-door.png"
        alt="Une porte métallique jaune vif à deux vantaux inégaux, vitrée dans sa moitié haute et surmontée de quatre carreaux, dans un mur clair, un lecteur de badge à sa droite."
      >
        <LocksmithServices />
      </FramedServicesSection>
    </Watermarked>
  </main>
);

export default Page;
