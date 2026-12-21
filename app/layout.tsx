import "./globals.css";
import { LanguageProvider } from "./i18n";
import { Header, Footer } from "./shared";

export const metadata = {
  title: "PerformanceLifter | Athletiktraining mit Philipp Weinhandl",
  description:
    "Individuelles Athletiktraining und 1:1 Coaching für deine Sportart. Lerne Philipp Weinhandl und seinen Trainingsansatz kennen.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body id="top">
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
