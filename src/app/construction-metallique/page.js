import CompanyHero from "@/components/CompanyHero";
import ExpertiseActions from "@/components/ExpertiseActions";
import Watermarked from "@/components/Watermarked";
import Section from "@/components/Section";
import ProjectsSection, { Project } from "@/components/ProjectsSection";
import Steps, { Step } from "@/components/Steps";
import SplitSection from "@/components/SplitSection";
import FullBleedSection from "@/components/FullBleedSection";
import Arguments, { Argument } from "@/components/Arguments";
import ServicesGrid, { Service } from "@/components/ServicesGrid";
import Credentials, { Credential } from "@/components/Credentials";
import Tiles from "@/components/Tiles";
import EmergencyTile from "@/components/EmergencyTile";

const Page = () => (
  <main
    data-theme="light"
    className="peer relative z-10 bg-paper text-ink font-sans"
  >
    <CompanyHero />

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
        image="/visuals/brushed-steel-edge-mirrored-3x2.png"
        alt="Gros plan de profilés en acier brossé, leurs arêtes brillantes de part et d'autre d'un joint brun."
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
        <ExpertiseActions backdrop="/visuals/brushed-steel-edge-mirrored-3x2-blurred.jpg" />
      </FullBleedSection>

      <ProjectsSection title="Nos réalisations">
        <Project
          image="/visuals/shopfront-rue-du-stand.png"
          alt="Vitrine en métal noir avec porte vitrée, dans une arcade en pierre, une passante devant au crépuscule."
          title="Vitrine"
          place="Rue du Stand"
        />
        <Project
          image="/visuals/brass-railing-police-station.png"
          imageClassName="object-top"
          alt="Garde-corps en laiton patiné aux barreaux verticaux, fixé sur un muret blanc en haut d'un escalier en béton, un extincteur au mur."
          title="Garde-corps en laiton"
          place="Poste de police"
        />
        <Project
          image="/visuals/glass-stainless-railing-eaux-vives.png"
          alt="Garde-corps en verre et inox d'une terrasse dallée, avec un pare-vue en verre dépoli, face aux toits de Genève et au Jet d'eau."
          title="Garde-corps verre & inox"
          place="Eaux-Vives"
        />
        <Project
          image="/visuals/shopfronts-pradier.png"
          isLandscape
          alt="Trois vitrines au cadre de métal noir, aux vitrages ocre décorés de motifs géométriques, dans une façade en pierre."
          title="Vitrines"
          place="Pradier"
        />
        <Project
          image="/visuals/skylights-navigation.png"
          alt="Quatre verrières en pyramide, au cadre de métal sombre, sur le toit-terrasse dallé d'une cour entourée d'immeubles à coursives."
          title="Verrières"
          place="Navigation"
        />
        <Project
          image="/visuals/skylight-pradier.png"
          isLandscape
          alt="Verrière à cadre de métal rouge bordeaux et six pans vitrés, posée sur un toit en cuivre entouré d'échafaudages."
          title="Verrière"
          place="Pradier"
        />
        <Project
          image="/visuals/skylight-montchoisy.png"
          alt="Verrière à deux pans au cadre de métal gris anthracite, un châssis ouvert sur ses vérins, posée sur un toit en cuivre."
          title="Verrière"
          place="Montchoisy"
        />
        <Project
          image="/visuals/fire-door-ei30-hepia.png"
          alt="Porte coupe-feu jaune à deux vantaux vitrés, l'un large et l'autre étroit, sous une rangée de vitrages au cadre jaune, dans un mur blanc."
          title="Porte EI30 sur mesure"
          place="HEPIA"
        />
        <Project
          image="/visuals/railing-compliance-geneva-building.png"
          alt="Barrière d'escalier ancienne en fer torsadé et main courante en bois, rehaussée d'une main courante noire et doublée d'un panneau de verre."
          title="Remise en conformité"
          place="Immeuble genevois"
        />
        <Project
          image="/visuals/shopfront-rue-du-grand-bureau.png"
          alt="Vitrine de commerce au cadre de métal gris anthracite, avec sa porte vitrée et son imposte, sous un store rayé bleu et blanc."
          title="Vitrine"
          place="Rue du Grand-Bureau"
        />
        <Project
          image="/visuals/automated-gate-rue-du-leman.png"
          isLandscape
          alt="Portail automatisé en métal beige à barreaux verticaux, avec un portillon intégré, fermant le passage vers une cour d'immeubles."
          title="Portail automatisé"
          place="Rue du Léman"
        />
        <Project
          image="/visuals/carport-chatelaine.png"
          alt="Abri voiture à charpente métallique et toiture claire, posé contre un mur en béton devant une maison, une voiture garée dessous."
          title="Abri voiture"
          place="Châtelaine"
        />
        <Project
          image="/visuals/players-shelter-stade-de-la-fontenette.png"
          isLandscape
          alt="Abri pour joueurs à structure en acier galvanisé et toit vitré, avec deux rangées de sièges bleus, devant les gradins d'un stade."
          title="Abri pour joueurs"
          place="Stade de la Fontenette"
        />
        <Project
          image="/visuals/security-gate-saint-jean.png"
          alt="Grille de sécurisation en métal gris à barreaux verticaux, avec ses portes, fermant une galerie couverte d'une charpente en bois."
          secondPhoto={{
            image: "/visuals/security-stairwell-saint-jean.png",
            alt: "Cage d'escalier en béton fermée du sol au plafond par une grille en métal gris à barreaux verticaux, avec une porte à deux vantaux.",
          }}
          title="Sécurisation"
          place="Saint-Jean"
        />
        <Project
          image="/visuals/bulky-waste-enclosure-chatelaine.png"
          alt="Espace pour encombrants fermé par des panneaux de métal déployé gris et une porte coulissante, sous une dalle en béton, un vélo garé à gauche."
          title="Espace encombrants"
          place="Châtelaine"
        />
        <Project
          image="/visuals/storage-enclosure-geneva-building.png"
          alt="Espace de stockage fermé par des panneaux grillagés en acier galvanisé, avec sa porte à serrure, dans un sous-sol en béton."
          title="Espace de stockage"
          place="Immeuble genevois"
        />
      </ProjectsSection>

      <Section title="Nos autres services">
        <Tiles>
          <EmergencyTile />
        </Tiles>
      </Section>
    </Watermarked>
  </main>
);

export default Page;
