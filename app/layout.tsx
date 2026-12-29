import "./globals.css";
import { LanguageProvider } from "./i18n";
import { Header, Footer } from "./shared";

export const metadata = {
  title: "Philipp Weinhandl | PerformanceLifter",
  description:
    "Philipp Weinhandl, Softwareentwickler und Student der Sport- und Bewegungswissenschaften in Graz. Persönliche Projekte und Blog über Bewegung im Alltag und Training.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        {/* Apply the saved palette before the first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('performancelifter-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}`,
          }}
        />
      </head>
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
