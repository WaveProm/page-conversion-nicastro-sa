import CompanyHero from "@/components/CompanyHero";
import Watermarked from "@/components/Watermarked";
import Section from "@/components/Section";
import Tiles, { Tile } from "@/components/Tiles";
import ConstructionTile from "@/components/ConstructionTile";

const Page = () => (
  <main
    data-theme="light"
    className="peer relative z-10 bg-paper text-ink font-sans"
  >
    <CompanyHero />

    <Watermarked>
      <Section title="Quel est votre besoin ?">
        <Tiles>
          <Tile
            href="/depannage"
            image="/visuals/lock-opening-close-up-3x2.png"
            isEmergency
          >
            Serrurerie & dépannage d'urgence
          </Tile>
          <ConstructionTile />
        </Tiles>
      </Section>
    </Watermarked>
  </main>
);

export default Page;
