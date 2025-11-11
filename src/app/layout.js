import "./globals.css";
import Footer from "@/components/Footer";
import ContactOverlay from "@/components/ContactOverlay";

export const metadata = {
  title: "NICASTRO SA SERRURERIE (Genève)",
  description:
    "+20'000 interventions – Depuis 1983 – Durable | Précis | Sécurisé | Rapide | Esthétique – De la serrurerie à la construction métallique sur mesure",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#000000" />
      <body>
        {children}
        <Footer />
        <ContactOverlay />
      </body>
    </html>
  );
}
