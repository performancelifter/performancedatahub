"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage, useTranslator } from "./i18n";
import { blogPosts } from "./blog-posts";

export function Arrow({ angle = 0 }) {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ transform: "rotate(" + angle + "deg)" }}
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}

function Logo() {
  return (
    <Link className="brand" href="/" aria-label="PerformanceLifter">
      <svg viewBox="0 0 60 40" width="53" aria-hidden="true">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M12 2H36Q43 2 40 10L37 19Q35 25 29 25H16L12 38H1L8 16H28L30 11H9ZM45 2H56L47 29H60L57 38H33Z"
        />
      </svg>
      <span>
        Performance<b>Lifter</b>
      </span>
    </Link>
  );
}

export function Header() {
  const { language, setLanguage } = useLanguage();
  const en = language === "en";
  const [open, setOpen] = useState(false);
  const blog = usePathname().startsWith("/blog");
  const links = [
    ["/#start", en ? "Home" : "Start"],
    ["/#services", "Coaching"],
    ["/#about", en ? "About me" : "Über mich"],
    ["/blog/", "Blog"],
    ["/#contact", en ? "Contact" : "Kontakt"],
  ];
  return (
    <header
      id="start"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Logo />
        <nav className={open ? "open" : ""} id="navigation">
          {links.map(([href, label], i) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={i === (blog ? 3 : 0) ? "active" : ""}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="tools">
          <button
            className="language"
            onClick={() => setLanguage(en ? "de" : "en")}
            aria-label={en ? "Auf Deutsch wechseln" : "Switch to English"}
          >
            <svg
              width="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <ellipse cx="12" cy="12" rx="4" ry="10" />
              <path d="M2 12h20" />
            </svg>
            {language}
          </button>
          <Link className="btn small" href="/#contact">
            {en ? "Get in touch" : "Coaching anfragen"}
            <Arrow angle={-45} />
          </Link>
          <button
            className="menu"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Posts() {
  const t = useTranslator();
  return (
    <div>
      {blogPosts.map((post) => (
        <Link
          className="post"
          key={post.slug}
          href={"/blog/" + post.slug + "/"}
        >
          <span>{t(post.category)}</span>
          <strong>{t(post.title)}</strong>
          <Arrow angle={-45} />
        </Link>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Logo />
        <div className="social">
          <a href="https://www.instagram.com/performancelifter/">Instagram</a>
          <a href="https://www.youtube.com/channel/UCup_5OuM_SQUynhivZ2sTaw">
            YouTube
          </a>
          <a href="https://www.tiktok.com/@performancelifter">TikTok</a>
          <a href="https://at.linkedin.com/in/philipp-weinhandl-8608b5254">
            LinkedIn
          </a>
          <a href="https://x.com/performancelif">X</a>
        </div>
      </div>
    </footer>
  );
}
