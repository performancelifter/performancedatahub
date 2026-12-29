import { LegalNotice } from "../legal";

export const metadata = {
  title: "Impressum | PerformanceLifter",
  robots: { index: false },
};

export default function Page() {
  return <LegalNotice />;
}
