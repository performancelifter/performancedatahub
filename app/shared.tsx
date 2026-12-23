"use client";
import { useState } from "react";
import Link from "next/link";
import logo from "./icon.png";
import Image from "next/image";
import { useLanguage, useTranslator } from "./i18n";
import { blogPosts } from "./blog-posts";

function Brand() {
  const en = useLanguage().language === "en";
  return (
    <Link className="brand" href="/">
      <Image src={logo} alt="" width={58} height={58} priority />
      <span>
        PerformanceLifter
        <small>
          {en
            ? "Athleticism, structure and progress"
            : "Athletik, Struktur und Leistungsfortschritt"}
        </small>
      </span>
    </Link>
  );
}

export function Header() {
  const { language, setLanguage } = useLanguage();
  const en = language === "en";
  const [open, setOpen] = useState(false);
  const links = [
    ["about", en ? "About me" : "Über mich"],
    ["services", en ? "Services" : "Leistungen"],
    ["blog", "Blog"],
    ["profiles", en ? "Profiles" : "Profile"],
    ["contact", en ? "Contact" : "Kontakt"],
  ];
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Brand />
        <nav id="navigation" className={open ? "open" : ""}>
          {links.map(([id, text]) => (
            <Link
              key={id}
              href={id === "blog" ? "/blog/" : "/#" + id}
              onClick={() => setOpen(false)}
            >
              {text}
            </Link>
          ))}
        </nav>
        <div
          className="languages"
          role="group"
          aria-label={en ? "Language" : "Sprache"}
        >
          {(["de", "en"] as const).map((lang) => (
            <button
              key={lang}
              lang={lang}
              aria-pressed={lang === language}
              onClick={() => setLanguage(lang)}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          className="menu"
          aria-label={en ? "Menu" : "Menü"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}

const symbols: Record<string, string> = {
  "Cool-down": "M2 12h5l3-8 4 16 3-8h5",
  Leistungsdiagnostik: "M3 3v18h18M6 17l5-6 4 2 6-9",
  Performance: "M6 6v12M3 9v6m15-9v12m3-9v6M6 12h12",
  Regeneration: "M20.8 14.2A9 9 0 0 1 9.8 3.2a9 9 0 1 0 11 11Z",
  Coaching:
    "M15 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm4-3a4 4 0 0 1 0 7m1 4a4 4 0 0 1 3 4v2",
};

export function Posts({ heading: Heading = "h2" }: { heading?: "h2" | "h3" }) {
  const en = useLanguage().language === "en";
  return (
    <>
      <Heading className="post-group">
        {en ? "Myths and Facts" : "Mythen zu Fakten"}
      </Heading>
      <PostList myths={true} />
      <Heading className="post-group">
        {en ? "More articles" : "Weitere Beiträge"}
      </Heading>
      <PostList myths={false} />
    </>
  );
}

function PostList({ myths }: { myths: boolean }) {
  const t = useTranslator();
  return (
    <ul className="posts">
      {blogPosts
        .filter((post) => (post.series === "myths") === myths)
        .map((post) => (
          <li key={post.slug}>
            <Link className="post" href={"/blog/" + post.slug + "/"}>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={symbols[post.category]} />
              </svg>
              {t(post.title)}
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
    </ul>
  );
}
export function Footer() {
  const en = useLanguage().language === "en";
  return (
    <footer>
      <div className="wrap bar">
        <Brand />
        <a href="#top">{en ? "Back to top" : "Nach oben"} ↑</a>
      </div>
    </footer>
  );
}
