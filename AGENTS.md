# PerformanceLifter

Diese Hinweise gelten für das gesamte Repository. Die Website verbindet Softwareentwicklung und Sportwissenschaft. Sie stellt Philipp Weinhandl, seine App-Idee und den Blog auf Deutsch und Englisch vor.

## Projekt und Inhalte

- Nutze den Next.js App Router, TypeScript und die vorhandenen Komponenten. Prüfe vor Änderungen die betroffenen Dateien und den Git-Status. Bewahre laufende Änderungen.
- Halte den statischen Export mit abschließenden Schrägstrichen gemäß `next.config.ts` funktionsfähig. Lege öffentliche Dateien in `public/` ab. Bearbeite die Quellen statt der generierten Verzeichnisse `.next/` und `out/`.
- Pflege sichtbare Texte und zugängliche Beschriftungen in beiden Sprachen. Folge dem Muster in `app/i18n.tsx` und `app/shared.tsx`. Gleiche Blogänderungen in `app/blog-posts.ts` mit `app/translations/en.json` ab. Erhalte bestehende Artikel-URLs.
- Bewahre die persönliche Ansprache mit „du“. Beschreibe die App als Idee, solange kein Veröffentlichungsstand bestätigt ist. Erfinde keine Angebote, Qualifikationen, Kontaktdaten oder Studienergebnisse.
- Halte Zugangsdaten, private Dokumente und lokale Laufwerkspfade aus dem Repository und dem statischen Export heraus.

## Gestaltung

- Nutze die Farbrollen und Mindestgrößen der [README](README.md#designregeln). Pflege Farben zentral in `app/globals.css` für `:root` und `:root[data-theme="dark"]`. Verwende `--pl-info` für Links und `--pl-accent` für grafische Akzente.
- Nutze die lokal eingebundenen Schriften. H1–H3 verwenden Display (Barlow Condensed 800), der Markenname Manrope 800, die Navigation 700 und Fließtext 500.
- Verwende die [Original-SVGs](README.md#logos) proportional und ohne Effekte. Nutze `PLMark` für das Symbol und `.pl-light` / `.pl-dark` zum Umschalten. Behalte das bestehende Zusammenspiel von Layout, ThemeToggle und Favicon bei.
- Nutze für neue UI-Icons Lucide mit 2 px Strichstärke bei 24 px. Beschrifte Symbolschaltflächen, blende rein dekorative Grafiken für Screenreader aus und kombiniere Statusfarben mit verständlichem Text.

## Prüfung

- Installiere bei Bedarf mit `npm ci`. Starte lokal mit `npm run dev`. Prüfe Codeänderungen mit `npm run lint` und `npm run build`.
- Prüfe bei UI-Änderungen die betroffenen Seiten auf schmalen und breiten Bildschirmen, in beiden Sprachen und Farbschemata. Achte auf Tastaturbedienung, sichtbaren Fokus, Textumbrüche und abgeschnittene Logos.
- Berichte, welche Prüfungen tatsächlich ausgeführt wurden und welche offen sind.
