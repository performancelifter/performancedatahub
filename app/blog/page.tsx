"use client";
import { Posts } from "../shared";
import { useLanguage } from "../i18n";
export default function Blog() {
  return (
    <main className="wrap block">
      <div className="label">Blog</div>
      <h1>
        {useLanguage().language === "en"
          ? "Training insights"
          : "Trainingswissen"}
      </h1>
      <Posts />
    </main>
  );
}
