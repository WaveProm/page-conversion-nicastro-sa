import Hero from "@/components/Hero";
import LogoInfinitCarrousel from "@/components/logoInfinitCarrousel";
import ExpertiseActions from "@/components/ExpertiseActions";
import AutoplayVideo from "@/components/AutoplayVideo";
import Watermarked from "@/components/Watermarked";
import Section from "@/components/Section";
import SplitSection from "@/components/SplitSection";
import ServicesGrid, { Service } from "@/components/ServicesGrid";
import Arguments, { Argument } from "@/components/Arguments";
import Credentials, { Credential, Figure } from "@/components/Credentials";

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
      heightClass="h-[calc(100svh-1px)] min-h-[552px] landscape:min-h-[582px]"
      contentClass="pt-28 pb-4 md:pb-12"
      patternSrc="/pattern.svg"
      patternClass="opacity-50 mix-blend-overlay backdrop-saturate-120"
    >
      <h1 className="text-white text-3xl md:text-6xl font-medium">
        Serrurerie & Construction Métallique
      </h1>
      <p className="text-white text-md md:text-4xl">
        Durable | Précis | Sécurisé | Rapide | Esthétique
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

      <div className="my-4 short:my-0">
        <ExpertiseActions />
      </div>
    </Hero>

    <Watermarked>
      <Section title="Nos services">
        <ServicesGrid>
          <Service icon="/pictogrammes/coupefeu.svg">
            Portes coupe-feu & <br />
            blindées
          </Service>
          <Service icon="/pictogrammes/securite.svg">
            Contrôle d'accès & <br />
            haute sécurité
          </Service>
          <Service icon="/pictogrammes/grille.svg">
            Grilles de sécurité fixes & <br />
            amovibles
          </Service>
          <Service icon="/pictogrammes/portail.svg">
            Portails battants & <br />
            coulissants
          </Service>
          <Service icon="/pictogrammes/cloture.svg">
            Clôtures & <br />
            barrières
          </Service>
          <Service icon="/pictogrammes/vitrerie.svg">Vitrines</Service>
          <Service icon="/pictogrammes/escaliers.svg">
            Escaliers & <br />
            rampes
          </Service>
          <Service icon="/pictogrammes/grille.svg">
            Garde-corps & <br />
            balustrades
          </Service>
          <Service icon="/pictogrammes/abri.svg">Abris métalliques</Service>
          <Service icon="/pictogrammes/verriere.svg">
            Pergolas & <br />
            Auvents
          </Service>
          <Service icon="/pictogrammes/vitrerie.svg">
            Verrières & <br />
            Cloisons
          </Service>
          <Service icon="/pictogrammes/boite.svg">Boîtes aux lettres</Service>
        </ServicesGrid>
        <ExpertiseActions />
      </Section>

      <SplitSection
        title="Pourquoi NICASTRO SA ?"
        subtitle="Un gage de précision"
        image="/visuals/rahman-babayigit-company-van.png"
        alt="Rahman Babayigit, à la tête de NICASTRO SA, en pull noir au nom de l'entreprise, debout devant sa camionnette blanche, un conteneur jaune en arrière-plan."
      >
        <Arguments>
          <Argument title="Esthétique préservée">
            Des lignes fines qui modernisent sans dénaturer
          </Argument>
          <Argument title="Sécurité accrue">
            Des ouvrages qui protègent durablement
          </Argument>
          <Argument title="Sur-mesure sans friction">
            Mesures justes, pose nette, délais tenus.
          </Argument>
        </Arguments>
        <Credentials>
          <Credential icon="/ge.svg">
            Artisans <br />
            Locaux
          </Credential>
          <Credential icon="/ch.svg">
            Qualité <br />
            Suisse
          </Credential>
          <Figure>
            Depuis <br />
            1983
          </Figure>
          <Figure>
            + 20'000 <br />
            Interventions
          </Figure>
          <Credential
            icon="/amsuisse.svg"
            iconClassName="brightness-0 opacity-70"
          >
            Membre <br />
            AM Suisse
          </Credential>
          <Credential icon="/formatrice.svg">
            Entreprise <br />
            Formatrice
          </Credential>
        </Credentials>
        <ExpertiseActions />
        <LogoInfinitCarrousel className="my-0! [&_img]:invert-0" />
      </SplitSection>

      <Section title="Quelques réalisations" />
    </Watermarked>
  </main>
);

export default Page;
