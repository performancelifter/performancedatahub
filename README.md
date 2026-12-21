# PerformanceLifter

Zweisprachige Website für Philipp Weinhandls Athletikcoaching. Startseite, Trainingsschwerpunkte, Coach-Profil und Blog mit drei Artikeln.

## Entwicklung

Mit Node.js 22 oder 24 und npm im Projektordner ausführen.

- npm ci
- npm run dev
- http://localhost:3000 öffnen

## Statische Ausgabe

Mit npm run lint prüfen und mit npm run build erzeugen. Das Verzeichnis out im Stammverzeichnis der Domain bereitstellen. Zur lokalen Vorschau nach dem Build eignet sich python -m http.server 4182 --directory out.

Die Kontaktlinks öffnen das E-Mail-Programm. Die Website speichert die Sprachauswahl im Browser. Vor Veröffentlichung Kontaktdaten und Angaben zu Impressum und Datenschutz ergänzen bzw. prüfen.

Die Texte liegen in app/page.tsx, app/shared.tsx und app/blog-posts.ts. Englische Blogübersetzungen liegen in app/translations/en.json. Die Porträtaufnahme stammt aus dem bisherigen Entwurf. Die beiden Titelmotive wurden mit KI erzeugt. Barlow Condensed und Manrope werden lokal ausgeliefert, Lizenztexte liegen in public.
