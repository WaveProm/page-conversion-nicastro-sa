import Hero from "@/components/Hero";
import LogoInfinitCarrousel from "@/components/logoInfinitCarrousel";
import ExpertiseActions from "@/components/ExpertiseActions";
import AutoplayVideo from "@/components/AutoplayVideo";
import Watermarked from "@/components/Watermarked";
import Section from "@/components/Section";
import ProjectsSection, { Project } from "@/components/ProjectsSection";
import Steps, { Step } from "@/components/Steps";
import SplitSection from "@/components/SplitSection";
import FullBleedSection from "@/components/FullBleedSection";
import Arguments, { Argument } from "@/components/Arguments";
import ServicesGrid, { Service } from "@/components/ServicesGrid";
import Credentials, { Credential } from "@/components/Credentials";

const Page = () => (
  <main
    data-theme="light"
    className="peer relative z-10 bg-paper text-ink font-sans"
  >
    <Hero
      video={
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
        title="NICASTRO SA, depuis 1983"
        subtitle="+ 20'000 interventions"
        image="/visuals/rahman-babayigit-company-van.png"
        alt="Rahman Babayigit, à la tête de NICASTRO SA, en pull noir au nom de l'entreprise, debout devant sa camionnette blanche, un conteneur jaune en arrière-plan."
      >
        <p className="text-lg text-copy">
          Notre équipe proactive réalise vos constructions métalliques sur
          mesure rapidement et en garantit la qualité, la sécurité et la
          durabilité.
        </p>
        <Credentials>
          <Credential icon="/ge.svg">
            Artisans <br />
            Locaux
          </Credential>
          <Credential icon="/ch.svg">
            Qualité <br />
            Suisse
          </Credential>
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
      </SplitSection>

      <FullBleedSection
        title="Vos bénéfices"
        image="/visuals/steel-frame-corner-3x2.png"
        alt="Angle d'un cadre en acier brut, la surface meulée brillant sous la lumière de l'atelier."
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
        <ExpertiseActions backdrop="/visuals/steel-frame-corner-3x2-blurred.jpg" />
      </FullBleedSection>

      <FullBleedSection
        title="Les 5 étapes pour réaliser votre projet"
        image="/visuals/steel-piece-close-up-3x2.png"
        alt="Gros plan d'une pièce d'acier brut, sa surface marquée de rouille et d'éclats de métal."
      >
        <Steps>
          <Step>
            Contactez-nous par formulaire ou au{" "}
            <a
              href="tel:+41227962209"
              className="whitespace-nowrap underline underline-offset-4"
            >
              +41 22 796 22 09
            </a>{" "}
            pour bénéficier d'une prise en charge rapide.
          </Step>
          <Step>
            Nous concevons et planifions votre projet sur mesure dans les
            moindres détails.
          </Step>
          <Step>
            Nous fabriquons vos réalisations avec les meilleurs matériaux et
            méthodes.
          </Step>
          <Step>
            Nous installons avec précision dans le plus grand respect de votre
            propriété.
          </Step>
          <Step>
            Vous profitez de constructions durables, sécurisées et esthétiques.
          </Step>
        </Steps>
        <ExpertiseActions backdrop="/visuals/steel-piece-close-up-3x2-blurred.jpg" />
      </FullBleedSection>

      <ProjectsSection title="Nos réalisations">
        <Project
          image="/visuals/shopfront-rue-du-stand.png"
          alt="Vitrine en métal noir avec porte vitrée, dans une arcade en pierre, une passante devant au crépuscule."
          title="Vitrine"
          place="Rue du Stand"
        />
      </ProjectsSection>
    </Watermarked>
  </main>
);

export default Page;
