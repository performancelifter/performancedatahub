"use client";
import { useLanguage } from "./i18n";
import Image from "next/image";
import Link from "next/link";
import { Posts } from "./shared";
const socials = [
  {
    name: "LinkedIn",
    href: "https://at.linkedin.com/in/philipp-weinhandl-8608b5254",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/performancelifter?igshid=YmMyMTA2M2Y%3D",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@performancelifter",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCup_5OuM_SQUynhivZ2sTaw",
  },
  {
    name: "X",
    href: "https://x.com/performancelif",
  },
] as const;
const socialIconPaths = {
  LinkedIn:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  TikTok:
    "M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.9 2.9 0 0 1-5.208 1.743 2.9 2.9 0 0 1 2.31-4.64c.3 0 .6.047.884.138v-3.5a6.36 6.36 0 0 0-.89-.065 6.33 6.33 0 0 0-4.463 10.814 6.34 6.34 0 0 0 10.812-4.49V8.685a8.16 8.16 0 0 0 4.773 1.527V6.79a4.831 4.831 0 0 1-1.003-.104z",
  YouTube:
    "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.546 12 3.546 12 3.546s-7.505 0-9.377.504A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.121 2.136c1.872.504 9.377.504 9.377.504s7.505 0 9.376-.504a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  X: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933zm-1.29 19.49h2.039L6.487 3.24H4.3l13.31 17.403z",
} as const;

function SocialBadge({ name }: { name: (typeof socials)[number]["name"] }) {
  return (
    <div aria-hidden="true" className="badge">
      <svg
        viewBox="0 0 24 24"
        width="26"
        height="26"
        fill="currentColor"
        focusable="false"
      >
        {name === "Instagram" ? (
          <>
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx="12"
              cy="12"
              r="4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="17.5" cy="6.5" r="1.25" />
          </>
        ) : (
          <path d={socialIconPaths[name]} />
        )}
      </svg>
    </div>
  );
}
export default function Home() {
  const en = useLanguage().language === "en";
  const areas = en
    ? [
        [
          "Sport-specific strength",
          "We choose exercises for the movements that matter in your sport, from jumping to braking.",
        ],
        [
          "Coordination",
          "We break down changes of direction and practise footwork and balance.",
        ],
        [
          "Isometric training",
          "We practise holding key positions under load to build stability and control.",
        ],
        [
          "Recovery",
          "We plan lighter days around competitions and adjust the load based on your feedback.",
        ],
      ]
    : [
        [
          "Sportartspezifisches Krafttraining",
          "Vom Absprung bis zum Abbremsen wählen wir Kraftübungen passend zu den Bewegungen deiner Sportart.",
        ],
        [
          "Koordination",
          "Wir zerlegen Richtungswechsel in einzelne Schritte und trainieren Fußarbeit und Gleichgewicht.",
        ],
        [
          "Isometrische Übungen",
          "Du hältst wichtige Positionen unter Spannung und entwickelst so mehr Stabilität und Kontrolle.",
        ],
        [
          "Regeneration",
          "Wir planen leichtere Tage rund um Wettkämpfe und passen die Belastung an deine Rückmeldungen an.",
        ],
      ];
  return (
    <main>
      <section className="hero wrap">
        <div className="intro">
          <div className="label pill">Performance Coaching</div>
          <h1>
            {en ? "Athleticism." : "Athletik."}
            <br />
            {en ? "Structure." : "Struktur."}
            <br />
            <span>{en ? "Progress." : "Leistungsfortschritt."}</span>
          </h1>
          <p>
            {en
              ? "PerformanceLifter brings training, motivation and personal development together in a plan built around your sport."
              : "PerformanceLifter verbindet Training, Motivation und persönliche Entwicklung zu einem klaren System."}
          </p>
          <div className="actions">
            <a className="btn" href="#profiles">
              {en ? "View profiles" : "Profile ansehen"} <span>↗</span>
            </a>
            <a className="btn secondary" href="#about">
              {en ? "More about me" : "Mehr über mich"} <span>↓</span>
            </a>
          </div>
          <div className="facts">
            <div>
              <b>1:1</b>
              {en ? "Individual coaching" : "Individuelles Coaching"}
            </div>
            <div>
              <b>360°</b>
              {en ? "Performance approach" : "Performance-Ansatz"}
            </div>
          </div>
        </div>
        <figure className="portrait">
          <Image
            src="/Persoenliches_Bild_zugeschnitten.jpeg"
            alt="Philipp Weinhandl"
            width={800}
            height={800}
            priority
          />
          <figcaption>
            <Image
              src="/performancelifter_logo.png"
              alt=""
              width={68}
              height={68}
            />
            <div>
              Philipp Weinhandl<small>Performance Coach</small>
            </div>
          </figcaption>
        </figure>
      </section>
      <section className="wrap block pair" id="about">
        <div className="card">
          <div className="label">{en ? "About me" : "Über mich"}</div>
          <h2>
            {en ? "I’m Philipp Weinhandl." : "Ich bin Philipp Weinhandl."}
          </h2>
          <p>
            {en
              ? "I combine sports science and health informatics in my coaching. Your training data and your feedback help us see which exercises make a difference in your sport."
              : "In meinem Coaching verbinde ich Sportwissenschaft und Gesundheitsinformatik. Deine Trainingsdaten und dein Feedback zeigen uns, welche Übungen dich in deiner Sportart weiterbringen."}
          </p>
          <p>
            {en
              ? "We start with a situation you want to improve. If you want a faster start, for example, we measure your first ten metres and use that time to track progress."
              : "Am Anfang steht eine Situation, in der du besser werden willst. Geht es etwa um deinen Antritt, messen wir deine Zeit auf den ersten zehn Metern. So können wir deinen Fortschritt im Training überprüfen."}
          </p>
        </div>
        <div className="card">
          <div className="label">{en ? "My background" : "Mein Weg"}</div>
          <h2>{en ? "Education & development" : "Ausbildung & Entwicklung"}</h2>
          <div className="timeline">
            <b>2024 – {en ? "present" : "heute"}</b>
            <h3>
              {en
                ? "Sport and Exercise Science"
                : "Sport- und Bewegungswissenschaften"}
            </h3>
            <p>
              {en ? "University of Graz" : "Karl-Franzens-Universität Graz"}
            </p>
            <b>2021 – 2024</b>
            <h3>{en ? "Health Informatics" : "Gesundheitsinformatik"}</h3>
            <p>FH JOANNEUM</p>
          </div>
        </div>
      </section>
      <section className="wrap block training" id="services">
        <div>
          <div className="label">{en ? "Services" : "Leistungen"}</div>
          <h2>
            {en
              ? "Four parts of your training"
              : "Die vier Bausteine deines Trainings"}
          </h2>
          {areas.map(([title, text], i) => (
            <details key={i} open={i === 0}>
              <summary>{title}</summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
        <a className="pyramid" href="/Zielsetzungspyramide.jpg">
          <Image
            width={540}
            height={960}
            src="/Zielsetzungspyramide.jpg"
            alt={
              en
                ? "Goal pyramid from visualising your goals to focused training and success (German)"
                : "Zielsetzungspyramide mit Visualisierung der Trainingsziele, gezieltem Training und Erfolg"
            }
          />
        </a>
      </section>
      <section className="wrap block card">
        <div className="label">
          {en ? "Working together" : "Zusammenarbeit"}
        </div>
        <h2>{en ? "A plan for your goal" : "Dein Ziel, dein Trainingsplan"}</h2>
        <p>
          {en
            ? "In one-to-one coaching we review your starting point, choose a measurable goal and build a plan around your training week. We check your progress together and adapt the sessions along the way."
            : "Im 1:1-Coaching bestimmen wir deinen aktuellen Leistungsstand und legen gemeinsam ein messbares Ziel fest. Ich plane deine Einheiten rund um deinen Alltag und deine Wettkämpfe. Wir prüfen regelmäßig, wie sich deine Leistung entwickelt, und passen den Plan an."}
        </p>
        <a className="btn" href="#contact">
          {en ? "Enquire about coaching" : "Coaching anfragen"} →
        </a>
      </section>
      <section id="blog" className="wrap block">
        <div className="label">{en ? "Blog & insights" : "Blog & Wissen"}</div>
        <h2>{en ? "Training insights" : "Trainingswissen"}</h2>
        <Posts />
        <Link className="btn secondary" href="/blog/">
          {en ? "All articles" : "Alle Artikel ansehen"} →
        </Link>
      </section>
      <section id="profiles" className="wrap block">
        <div className="label">Social Media</div>
        <h2>{en ? "All my profiles" : "Alle Profile an einem Ort"}</h2>
        <div className="profiles">
          {socials.map(({ name, href }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer">
              <SocialBadge name={name} />
              {name}
              <span>↗</span>
            </a>
          ))}
        </div>
      </section>
      <section id="contact">
        <div className="wrap block">
          <div className="label">{en ? "Contact" : "Kontakt"}</div>
          <h2>{en ? "What’s your goal?" : "Was ist dein sportliches Ziel?"}</h2>
          <p>
            {en
              ? "Tell me about your sport, how often you train and what you want to achieve."
              : "Schreib mir, welche Sportart du ausübst, wie oft du trainierst und was du erreichen möchtest."}
          </p>
          <a
            className="btn"
            href={
              "mailto:performancelifter@gmail.com?subject=" +
              (en ? "Coaching%20request" : "Coachinganfrage")
            }
          >
            performancelifter@gmail.com ↗
          </a>
        </div>
      </section>
    </main>
  );
}
