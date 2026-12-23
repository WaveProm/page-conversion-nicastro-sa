import Hero from "@/components/Hero";
import LogoInfinitCarrousel from "@/components/logoInfinitCarrousel";
import ExpertiseActions from "@/components/ExpertiseActions";
import AutoplayVideo from "@/components/AutoplayVideo";
import Watermarked from "@/components/Watermarked";
import Section from "@/components/Section";
import SplitSection from "@/components/SplitSection";
import FullBleedSection from "@/components/FullBleedSection";
import Arguments, { Argument } from "@/components/Arguments";
import ServicesGrid, { Service } from "@/components/ServicesGrid";
import ClientLogos, { ClientLogo } from "@/components/ClientLogos";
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
      heightClass="h-[calc(100svh-1px)] min-h-[600px] max-lg:landscape:min-h-[690px]"
      contentClass="pt-28 pb-9 xl:pb-17 short:pb-4! md:items-end!"
      patternSrc="/pattern.svg"
      patternClass="object-bottom opacity-50 mix-blend-overlay backdrop-saturate-120"
    >
      <h1 className="text-white text-[22px] leading-[1.15] md:text-[40px] xl:text-[44px] font-medium uppercase">
        Serrurerie et dépannage d'urgence à Genève
      </h1>
      <p className="text-white text-md md:text-4xl">
        Durable · Précis · Sécurisé · Rapide · Esthétique
      </p>
      <div className="flex flex-row gap-4">
        <div className="py-2 px-2 border border-[#bba201] w-fit">
          <p className="text-white text-lg">Depuis 1983</p>
        </div>
        <div className="py-2 px-2 border border-[#bba201] w-fit">
          <p className="text-white text-lg">+ 20'000 Interventions</p>
        </div>
      </div>
      <LogoInfinitCarrousel className="my-4! short:my-0!" />

      <div data-full-bleed className="mb-4 short:mb-0">
        <ExpertiseActions isEmergency />
      </div>
    </Hero>

    <Watermarked>
      <Section title="Ce que nous couvrons">
        <ServicesGrid isWide={false}>
          <Service icon="/pictogrammes/ouverture-cutout.svg">
            Ouvertures & <br />
            réparation de portes
          </Service>
          <Service icon="/pictogrammes/serrure.svg">
            Réparation de serrures & <br />
            verrous
          </Service>
          <Service icon="/pictogrammes/serrure.svg">
            Clés cassées & <br />
            perdues
          </Service>
          <Service icon="/pictogrammes/reparation.svg">
            Portes qui <br />
            ferment mal
          </Service>
          <Service icon="/pictogrammes/cloture.svg">
            Réparation de portails & <br />
            clôtures
          </Service>
          <Service icon="/pictogrammes/coupefeu.svg">
            Réparation de portes <br />
            coupe-feu & blindées
          </Service>
          <Service icon="/pictogrammes/boite.svg">
            Réparation de <br />
            boîtes aux lettres
          </Service>
          <Service icon="/pictogrammes/soudure.svg">
            Soudures & <br />
            remplacements
          </Service>
          <Service icon="/pictogrammes/maintenance.svg">
            Maintenance & <br />
            entretien
          </Service>
        </ServicesGrid>
        <p className="text-lg text-copy">
          Un autre problème ? Votre dépanneur trouve la solution sur place.
        </p>
        <ExpertiseActions isEmergency />
      </Section>

      <SplitSection
        title="NICASTRO SA, depuis 1983"
        subtitle="+ 20'000 interventions"
        image="/visuals/rahman-babayigit-company-van.png"
        alt="Rahman Babayigit, à la tête de NICASTRO SA, en pull noir au nom de l'entreprise, debout devant sa camionnette blanche, un conteneur jaune en arrière-plan."
      >
        <p className="text-lg text-copy">
          Notre équipe proactive réalise vos dépannages rapidement et en
          garantit la qualité, la sécurité et la durabilité.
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
        <ExpertiseActions isEmergency />
      </SplitSection>

      <FullBleedSection
        title="Vos garanties"
        image="/visuals/steel-frame-corner-3x2.png"
        alt="Angle d'un cadre en acier brut, la surface meulée brillant sous la lumière de l'atelier."
      >
        <Arguments>
          <Argument title="Panne réglée une bonne fois pour toutes">
            Un seul appel suffit.
          </Argument>
          <Argument title="Retour offert">
            Un petit souci après notre passage ? Nous revenons le régler.
          </Argument>
          <Argument title="Prix à la hauteur du problème">
            Une petite panne, un petit prix.
          </Argument>
        </Arguments>
        <ExpertiseActions
          isEmergency
          backdrop="/visuals/steel-frame-corner-3x2-blurred.jpg"
        />
      </FullBleedSection>

      <FullBleedSection
        title="Vous êtes une régie ?"
        media={
          <AutoplayVideo
            src="/geneva-skyline.mp4"
            poster="/geneva-skyline-poster.webp"
          />
        }
      >
        <p className="text-lg text-copy">
          Nous intervenons toute l'année auprès des régies genevoises, pour une
          porte qui ferme mal, une serrure à changer, une clé perdue ou une
          boîte aux lettres abîmée.
        </p>
        <ClientLogos>
          <ClientLogo
            src="/logos_clients/grange-white.svg"
            name="Grange"
            className="h-7"
          />
          <ClientLogo
            src="/logos_clients/rosset-white.svg"
            name="Rosset Immobilier"
            className="h-16"
          />
          <ClientLogo
            src="/logos_clients/borycie.svg"
            name="Bory Immobilier"
            className="h-9"
          />
          <ClientLogo
            src="/logos_clients/gerofinance.svg"
            name="Gérofinance Régie du Rhône"
            className="h-7"
          />
        </ClientLogos>
        <p className="text-lg text-copy">
          Confiez-nous les dépannages de tous vos immeubles.
          <br />
          Chaque demande est réglée rapidement, et vos locataires gardent un
          immeuble sûr.
        </p>
        <ExpertiseActions isEmergency />
      </FullBleedSection>

      <Section title="Construction Métallique sur Mesure">
        <ServicesGrid isWide={false}>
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
        <p className="text-lg text-copy">
          Un projet sur mesure ? Votre expertise est offerte.
        </p>
        <ExpertiseActions isEmergency />
      </Section>
    </Watermarked>
  </main>
);

export default Page;
