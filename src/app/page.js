import CompanyHero from "@/components/CompanyHero";
import Watermarked from "@/components/Watermarked";
import Section from "@/components/Section";
import Tiles, { Tile } from "@/components/Tiles";

const Page = () => (
  <main
    data-theme="light"
    className="peer relative z-10 bg-paper text-ink font-sans"
  >
    <CompanyHero />

    <Watermarked>
      <Section title="Quel est votre besoin ?">
        <Tiles>
          <Tile href="/depannage">Dépannage d'urgence</Tile>
          <Tile href="/construction-metallique">
            Construction métallique sur mesure
          </Tile>
        </Tiles>
      </Section>
    </Watermarked>
  </main>
);

export default Page;
