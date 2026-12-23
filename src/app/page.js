import CompanyHero from "@/components/CompanyHero";
import Watermarked from "@/components/Watermarked";
import Section from "@/components/Section";
import Tiles from "@/components/Tiles";
import EmergencyTile from "@/components/EmergencyTile";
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
          <EmergencyTile />
          <ConstructionTile />
        </Tiles>
      </Section>
    </Watermarked>
  </main>
);

export default Page;
