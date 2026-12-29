"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useLanguage, useTranslator } from "./i18n";
import { blogPosts } from "./blog-posts";

export function PLMark() {
  return (
    <>
      <Image
        className="pl-mark pl-light"
        src="/pl-light.svg"
        alt=""
        width={58}
        height={58}
        unoptimized
        loading="eager"
      />
      <Image
        className="pl-mark pl-dark"
        src="/pl-dark.svg"
        alt=""
        width={58}
        height={58}
        unoptimized
        loading="eager"
      />
    </>
  );
}

function Brand({ onNavigate }: { onNavigate: () => void }) {
  const en = useLanguage().language === "en";
  return (
    <Link className="brand" href="/" onClick={onNavigate}>
      <PLMark />
      <span>
        PerformanceLifter
        <small>
          {en ? "Software development & sport science" : "Softwareentwicklung & Sportwissenschaft"}
        </small>
      </span>
    </Link>
  );
}

function updateTabIcon() {
  const dark = document.documentElement.dataset.theme === "dark";
  let icon = document.querySelector<HTMLLinkElement>("link[data-pl-icon]");
  if (!icon) {
    icon = document.createElement("link");
    icon.rel = "icon";
    icon.type = "image/svg+xml";
    icon.sizes = "any";
    icon.dataset.plIcon = "";
    document.head.appendChild(icon);
  }
  icon.href = dark ? "/pl-dark.svg" : "/pl-light.svg";
}

function ThemeToggle() {
  useEffect(updateTabIcon, []);
  const en = useLanguage().language === "en";
  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    updateTabIcon();
    try {
      localStorage.setItem("performancelifter-theme", theme);
    } catch {
      /* Current page only when storage is disabled. */
    }
  }
  return (
    <button className="theme-toggle" type="button" onClick={toggle}>
      <span
        className="to-dark"
        title={en ? "Switch to dark mode" : "Dunkelmodus aktivieren"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
        </svg>
        <span className="sr-only">
          {en ? "Switch to dark mode" : "Dunkelmodus aktivieren"}
        </span>
      </span>
      <span
        className="to-light"
        title={en ? "Switch to light mode" : "Hellmodus aktivieren"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </svg>
        <span className="sr-only">
          {en ? "Switch to light mode" : "Hellmodus aktivieren"}
        </span>
      </span>
    </button>
  );
}
function useActiveSection(language: string) {
  const pathname = usePathname();
  const [section, setSection] = useState("");

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = document.querySelectorAll<HTMLElement>("main > section[id]");
    function update() {
      const marker = Math.max(108, window.innerHeight * 0.3);
      let active = "";
      for (const item of sections) {
        if (item.getBoundingClientRect().top <= marker) active = item.id;
      }
      // Short sections can share the last screen, even after an anchor jump.
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        const profiles = document.getElementById("profiles");
        active = location.hash === "#profiles" && profiles && profiles.getBoundingClientRect().top >= 90
          ? "profiles" : "contact";
      }
      setSection(active);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [pathname, language]);

  if (pathname === "/") return section;
  const page = pathname.split("/")[1];
  return page === "ueber-mich" ? "about" : page === "blog" ? "blog" : "";
}

export function Header() {
  const { language, setLanguage } = useLanguage();
  const en = language === "en";
  const [open, setOpen] = useState(false);
  const active = useActiveSection(language);
  const menu = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    if (open) nav.current?.querySelector("a")?.focus();
  }, [open]);
  const links = [
    ["about", en ? "About me" : "Über mich", "/ueber-mich/"],
    ["projects", en ? "Projects" : "Projekte", "/#projects"],
    ["blog", "Blog", "/blog/"],
    ["profiles", en ? "Profiles" : "Profile", "/#profiles"],
    ["contact", en ? "Contact" : "Kontakt", "/#contact"],
  ];
  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <div className="wrap bar">
        <Brand onNavigate={() => setOpen(false)} />
        <nav ref={nav} id="navigation" className={open ? "open" : ""}>
          {links.map(([id, text, href]) => {
            const NavLink = href.startsWith("/#") ? "a" : Link;
            return (
              <NavLink
                key={id}
                href={href}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {text}
              </NavLink>
            );
          })}
        </nav>
        <div className="preferences">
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
          <ThemeToggle />
        </div>
        <button
          ref={menu}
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
  const groups = [
    ["myths", en ? "Myths and Facts" : "Mythen zu Fakten"],
    ["training", en ? "Training science" : "Trainingswissenschaft"],
  ] as const;

  return groups.map(([series, label]) => (
    <div key={series}>
      <Heading className="post-group">{label}</Heading>
      <PostList series={series} />
    </div>
  ));
}

function PostList({ series }: { series: (typeof blogPosts)[number]["series"] }) {
  const t = useTranslator();
  return (
    <ul className="posts">
      {blogPosts
        .filter((post) => post.series === series)
        .map((post) => (
          <li key={post.slug}>
            <Link className="post" href={"/blog/" + post.slug + "/"}>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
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
        <Link
          href="/"
          className="footer-logo"
          aria-label={en ? "PerformanceLifter home" : "PerformanceLifter Startseite"}
        >
          {(["light", "dark"] as const).map((theme) => (
            <Image
              key={theme}
              className={`pl-${theme}`}
              src={`/brand/monogram-${theme}.svg`}
              alt=""
              width={220}
              height={50}
              unoptimized
            />
          ))}
        </Link>
        <div className="legal-links">
          <Link href="/impressum/">{en ? "Legal notice" : "Impressum"}</Link>
          <Link href="/datenschutz/">
            {en ? "Privacy policy" : "Datenschutz"}
          </Link>
        </div>
        <a href="#top">{en ? "Back to top" : "Nach oben"} ↑</a>
      </div>
    </footer>
  );
}
