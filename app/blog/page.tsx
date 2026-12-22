"use client";
import { Posts } from "../shared";
import { useLanguage } from "../i18n";
export default function Blog() {
  return (
    <main className="blog-index">
      <div className="wrap">
        <h1>
          {useLanguage().language === "en"
            ? "Training insights"
            : "Trainingswissen"}
        </h1>
        <Posts />
      </div>
    </main>
  );
}
