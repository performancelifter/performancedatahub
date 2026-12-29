<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/wordmark-dark.svg">
  <img src="public/brand/wordmark-light.svg" alt="PerformanceLifter" width="460">
</picture>

# PerformanceLifter

Philipp Weinhandls zweisprachige Website rund um Softwareentwicklung und Sportwissenschaft. Die Startseite stellt Philipp und seine App-Idee vor. Der Blog behandelt unter anderem Trainingsmythen.

## Lokal starten

Mit Node.js 22 oder 24 und npm im Projektordner ausführen.

```sh
npm ci
npm run dev
```

[Lokale Website öffnen](http://localhost:3000). Next.js verwendet den App Router. Die Seiten teilen sich Header, Footer und Sprachwahl über [das Layout](app/layout.tsx) und [gemeinsame Komponenten](app/shared.tsx).

## Logos

Das PL-Zeichen steht im Header und im Browser-Tab. Das Monogramm im Footer kombiniert die Initialen mit „ERFORMANCE“ und „IFTER“. Der einzeilige Schriftzug eignet sich für breite, flache Bereiche. Die Vorschau folgt der Darstellung von GitHub. Auf der Website steuert die gewählte Farbeinstellung die Logos.

| SVG | Empfohlene Mindestbreite | Hell | Dunkel | Schwarz | Weiß |
| --- | ---: | --- | --- | --- | --- |
| PL-Zeichen | 24 px | [Light](public/pl-light.svg) | [Dark](public/pl-dark.svg) | [Black](public/brand/pl-black.svg) | [White](public/brand/pl-white.svg) |
| Monogramm | 180 px | [Light](public/brand/monogram-light.svg) | [Dark](public/brand/monogram-dark.svg) | [Black](public/brand/monogram-black.svg) | [White](public/brand/monogram-white.svg) |
| Schriftzug | 220 px | [Light](public/brand/wordmark-light.svg) | [Dark](public/brand/wordmark-dark.svg) | [Black](public/brand/wordmark-black.svg) | [White](public/brand/wordmark-white.svg) |

Lass auf jeder Seite mindestens eine Strichbreite des P frei. Skaliere die SVGs proportional. Die Farbvarianten auf hellem und dunklem Grund zeigen das gleiche L in Royalblau. Für einfarbige Anwendungen stehen Schwarz und Weiß zur Verfügung.

## Designregeln

Die Website nutzt die Farbrollen aus dem PerformanceLifter Brand Kit in [app/globals.css](app/globals.css). Die Variablen beginnen mit `--pl-`. Bei neuen Komponenten zählt die Funktion der Farbe. Das helle Akzentblau eignet sich für Flächen, für Textlinks ist die Info-Farbe vorgesehen.

| Verwendung | Light | Dark |
| --- | --- | --- |
| Hauptaktion mit weißem Text und Logo L | `#3D63DD` | `#3D63DD` |
| Überschriften und Logo P | `#1D2E5C` | `#D5E2FF` |
| Akzentflächen | `#87A5EF` | `#93B4FF` |
| Seitenhintergrund | `#F7F9FF` | `#0C111C` |
| Navigation und Karten | `#FFFFFF` | `#111725` |
| Hervorgehobene Karten | `#FFFFFF` | `#1A2740` |
| Eingabeflächen | `#EFF0F3` | `#222325` |
| Trennlinien | `#CDCED7` | `#46484F` |
| Fließtext | `#1E1F24` | `#EEEEF0` |
| Untertitel und Metadaten | `#62636C` | `#B2B3BD` |
| Erfolg | `#218358` | `#3DD68C` |
| Fehler | `#CE2C31` | `#FF9592` |
| Warnung | `#AB4A00` | `#FFB224` |
| Information und Links | `#395BC7` | `#93B4FF` |
| Hintergrund für Statusmeldungen | `#FFFFFF` | `#0C111C` |

- **Schrift** – H1 bis H3 verwenden Barlow Condensed ExtraBold 800 (CSS-Name `Display`). Der gesetzte Markenname nutzt Manrope 800, die Navigation 700, Fließtext und Untertitel 500. Die Webfonts und ihre [Barlow](public/Barlow-OFL.txt)- und [Manrope](public/Manrope-OFL.txt)-Lizenzen liegen in `public/`.
- **Icons** – Für neue Bedienelemente Lucide mit 24 × 24 px und 2 px Strichstärke verwenden. Die Klickfläche sollte mindestens 44 × 44 px groß sein. Gib reinen Icon-Buttons einen zugänglichen Namen.
- **Feedback** – Status mit Text und Symbol erklären. Fehlermeldungen nennen die nötige Korrektur. Fokus sichtbar halten und Links im Fließtext unterstreichen.

## Inhalte und Veröffentlichung

Texte liegen in [Startseite](app/page.tsx), [Navigation und Footer](app/shared.tsx) und [Blogbeiträgen](app/blog-posts.ts). Englische Blogtexte stehen in [en.json](app/translations/en.json). Die Website merkt sich Sprache und Farbschema im Browser. Kontaktlinks öffnen das E-Mail-Programm.

```sh
npm run lint
npm run build
python -m http.server 4182 --directory out
```

Die letzte Zeile startet optional die [lokale Vorschau](http://localhost:4182). Vor der Veröffentlichung Kontaktdaten, Impressum und Datenschutz prüfen. Den Inhalt von `out/` im Stammverzeichnis der Domain bereitstellen.

[Hinweise für Coding-Agents](AGENTS.md)
