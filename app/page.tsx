"use client";
import { useLanguage } from "./i18n";
import ImagePreview from "./image-preview";
import Image from "next/image";
import Link from "next/link";
import GoalPyramid from "./goal-pyramid";

import { PLMark, Posts } from "./shared";
const socials = [
  {
    name: "LinkedIn",
    href: "https://at.linkedin.com/in/philipp-weinhandl-8608b5254",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/performancelifter",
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

  return (
    <main>
      <section className="hero wrap">
        <div className="intro">
          <div className="label pill">
            {en ? "Software developer" : "Softwareentwickler"}
          </div>
          <h1>
            Philipp
            <br />
            <span>Weinhandl</span>
          </h1>
          <p>
            {en
              ? "I’m a software developer studying sport and exercise science in Graz. With PerformanceLifter, I combine sports science and software development to help people achieve their sporting goals and maintain their performance over the long term."
              : "Ich bin Softwareentwickler und studiere Sport- und Bewegungswissenschaften in Graz. Mit PerformanceLifter verbinde ich Sportwissenschaft und Softwareentwicklung, um Menschen dabei zu unterstützen, ihre sportlichen Ziele zu erreichen und ihre Leistungsfähigkeit langfristig zu erhalten."}
          </p>
        </div>
        <ImagePreview
          className="portrait"
          src="/pl/philipp-portrait.webp"
          label={en ? "View full portrait" : "Ganzes Porträt ansehen"}
          alt="Philipp Weinhandl"
          width={1024}
          height={1024}
        >
          <Image
            src="/pl/philipp-closeup.webp"
            alt="Philipp Weinhandl"
            width={1254}
            height={1254}
            priority
          />
        </ImagePreview>
      </section>
      <section className="wrap block pair" id="about">
        <div className="card">
          <div className="label">{en ? "About me" : "Über mich"}</div>
          <h2>
            {en
              ? "From football to app development"
              : "Vom Fußball zur App-Entwicklung"}
          </h2>
          <p>
            {en
              ? "I learnt to code while studying health informatics at FH JOANNEUM. Today I develop an app for football players and clubs. My own years on the pitch inspired me to help others achieve their sporting goals. That’s why I’m studying sport and exercise science at the University of Graz alongside my work."
              : "Im Studium der Gesundheitsinformatik an der FH JOANNEUM habe ich programmieren gelernt. Heute entwickle ich eine App für Fußballspieler und Vereine. Meine Zeit als Fußballer hat in mir den Wunsch geweckt, andere bei ihren sportlichen Zielen zu unterstützen. Deshalb studiere ich neben meinem Beruf Sport- und Bewegungswissenschaften an der Universität Graz."}
          </p>
          <Link className="btn" href="/ueber-mich/">
            {en ? "More about me" : "Mehr über mich"}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="card">
          <div className="label">{en ? "My background" : "Mein Weg"}</div>
          <h2>{en ? "Education and work" : "Ausbildung und Beruf"}</h2>
          <div className="timeline">
            <b>{en ? "Current role" : "Beruflich"}</b>
            <h3>{en ? "Mobile App Developer" : "Mobile-App-Entwickler"}</h3>
            <p>{en ? "Part-time alongside my studies" : "Teilzeit neben dem Studium"}</p>
            <b>2024 – {en ? "present" : "heute"}</b>
            <h3>
              {en
                ? "Bachelor in Sport and Exercise Science"
                : "Bachelor in Sport- und Bewegungswissenschaften"}
            </h3>
            <p>
              {en ? "University of Graz" : "Karl-Franzens-Universität Graz"}
            </p>
            <b>2021 – 2024</b>
            <h3>{en ? "Bachelor in Health Informatics" : "Bachelor in Gesundheitsinformatik"}</h3>
            <p>FH JOANNEUM Graz</p>
          </div>
        </div>
      </section>

      <section className="wrap block" id="projects">
        <h2>{en ? "Projects" : "Projekte"}</h2>
        <div className="training" id="app">
          <div>
            <h3>{en ? "My app idea" : "Meine App-Idee"}</h3>
            <p>
              {en
                ? "Imagine you want to walk up the hill near home without stopping. My idea is a personal activity diary where you could set a goal, record your starting point and compare your walks over time."
                : "Stell dir vor, du möchtest den Hügel vor deiner Haustür ohne Pause hinaufgehen. Meine Idee ist ein Bewegungstagebuch, in dem du dein Ziel festhalten, deinen Ausgangspunkt beschreiben und später deine Spaziergänge vergleichen könntest."}
            </p>
            <p>
              {en
                ? "The app is still a concept. It’s for anyone who wants to move more, whether or not they play a sport."
                : "Die App ist noch ein Konzept. Sie richtet sich an alle, die sich mehr bewegen möchten, egal ob sie Sport treiben oder nicht."}
            </p>
            <h3>{en ? "How to read the pyramid" : "So liest du die Pyramide"}</h3>
            <p>
              {en
                ? "Start at the bottom with your goal. For a simple baseline, count your breaks on the first walk. After a few weeks of practice, try the same route at a similar pace. How many breaks do you need now?"
                : "Unten steht dein Ziel. Für einen einfachen Ausgangswert zählst du beim ersten Aufstieg deine Pausen. Nach ein paar Wochen Übung gehst du dieselbe Strecke in ähnlichem Tempo. Wie viele Pausen brauchst du jetzt?"}
            </p>
          </div>
          <GoalPyramid />
        </div>
      </section>
      <section id="blog" className="wrap block">
        <h2>Blog</h2>
        <Posts heading="h3" />
      </section>
      <section id="profiles" className="wrap block">
        <div className="profiles-heading">
          <PLMark />
          <div>
            <div className="label">Social Media</div>
            <h2>{en ? "My profiles" : "Meine Profile"}</h2>
          </div>
        </div>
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
          <h2>{en ? "Get in touch" : "Schreib mir"}</h2>
          <p>
            {en
              ? "Have a question about my projects or a topic for the blog? I’d love to hear from you."
              : "Hast du eine Frage zu meinen Projekten oder einen Themenvorschlag für den Blog? Ich freue mich auf deine Nachricht."}
          </p>
          <a className="btn" href="mailto:performancelifter@gmail.com">
            performancelifter@gmail.com ↗
          </a>
        </div>
      </section>
    </main>
  );
}
