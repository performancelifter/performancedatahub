"use client";
import { Posts } from "../shared";
import { useLanguage } from "../i18n";
export default function Blog() {
  return (
    <main className="blog-index">
      <div className="wrap">
        <h1>
          {useLanguage().language === "en"
            ? "Blog – Myths to Facts"
            : "Blog – Mythen zu Fakten"}
        </h1>
        <Posts />
      </div>
    </main>
  );
}
