"use client";

import Link from "next/link";
import { useTranslator } from "../i18n";
import type { BlogPost } from "../blog-posts";
export default function BlogPostContent({ post }: { post: BlogPost }) {
  const t = useTranslator();
  return (
    <main className="wrap block">
      <article>
        <Link className="label" href="/#about">
          <span aria-hidden="true">←</span> {t("Zur Startseite")}
        </Link>
        <Link className="label" href="/blog/">
          ← Blog / {t(post.category)}
        </Link>
        <h1>{t(post.title)}</h1>
        <p>
          <strong>{t(post.excerpt)}</strong>
        </p>
        {post.content.map((line) =>
          typeof line === "string" ? (
            <p key={line}>{t(line)}</p>
          ) : (
            <h2 key={line.heading}>{t(line.heading)}</h2>
          ),
        )}
        {post.sources && (
          <aside>
            <strong>{t("Quellen")}</strong>
            {post.sources.map((source) => (
              <a key={source.url} href={source.url}>
                {source.label} ↗
              </a>
            ))}
          </aside>
        )}
        <Link className="btn" href="/#contact">
          {t("Kontakt")} ↗
        </Link>
      </article>
    </main>
  );
}
