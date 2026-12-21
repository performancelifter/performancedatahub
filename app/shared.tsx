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
            <Link key={id} href={"/#" + id} onClick={() => setOpen(false)}>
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

export function Posts() {
  const t = useTranslator();
  const en = useLanguage().language === "en";
  return (
    <div className="posts">
      {blogPosts.map((post) => (
        <Link
          className="post card"
          key={post.slug}
          href={"/blog/" + post.slug + "/"}
        >
          <div className="label">{t(post.category)}</div>
          <h3>{t(post.title)}</h3>
          <p>{t(post.excerpt)}</p>
          <strong>{en ? "Read article" : "Beitrag lesen"} →</strong>
        </Link>
      ))}
    </div>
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
