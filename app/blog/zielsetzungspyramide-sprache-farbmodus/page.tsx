"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "../../i18n";

// Keep existing bookmarks working with the static export.
export default function PosterRedirect() {
  const { language } = useLanguage();
  useEffect(() => {
    window.location.replace("/#projects");
  }, []);

  return (
    <main className="wrap block">
      <Link className="btn" href="/#projects">
        {language === "en" ? "View goal pyramid" : "Zur Zielsetzungspyramide"}
      </Link>
    </main>
  );
}
