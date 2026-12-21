"use client";
import { useState } from "react";
import Image from "next/image";
import { Arrow, Posts } from "./shared";
import { useLanguage } from "./i18n";

const icons = [
  "M3 9v14m4-18v22m18-22v22m4-18v14M7 16h18M1 16h2m26 0h2",
  "M18 2 5 19h10l-1 11 13-18H17Z",
  "M16 3a13 13 0 1 0 .1 0M16 9a7 7 0 1 0 .1 0M16 14v4m-2-2h4M16 1v5m0 20v5M1 16h5m20 0h5",
  "M4 13a12 12 0 0 1 22-4l2 3m0-7v7h-7M28 19A12 12 0 0 1 6 23l-2-3m0 7v-7h7",
];

export default function Home() {
  const en = useLanguage().language === "en";
  const [slide, change] = useState(0);
  const titles = en
    ? [
        ["More power.", "More speed."],
        ["Build strength.", "Stay strong."],
      ]
    : [
        ["Mehr Kraft.", "Mehr Tempo."],
        ["Stark werden.", "Stark bleiben."],
      ];
  const copy = en
    ? [
        "Individual athletic training and 1:1 coaching with Philipp Weinhandl, built around your sport and your goals.",
        "Build strength with a plan that fits around practice, competitions and recovery.",
      ]
    : [
        "Individuelles Athletiktraining und 1:1 Coaching mit Philipp Weinhandl – abgestimmt auf deine Sportart und deine Ziele.",
        "Baue gezielt Kraft auf. Gemeinsam stimmen wir deine Einheiten auf Training, Wettkämpfe und Erholung ab.",
      ];
  const areas = en
    ? [
        [
          "Strength",
          "Build power for your sport",
          "We select exercises based on the movements you need in competition, from jumping to braking.",
        ],
        [
          "Speed",
          "Improve acceleration",
          "Short sprints and explosive movements help you work on the first few metres.",
        ],
        [
          "Coordination",
          "Move with precision",
          "We break down changes of direction and practise footwork and balance.",
        ],
        [
          "Recovery",
          "Manage training load",
          "We schedule lighter days around demanding sessions and competitions.",
        ],
      ]
    : [
        [
          "Krafttraining",
          "Sportartspezifisch stärker",
          "Ob Absprung oder Abbremsen, wir wählen Kraftübungen passend zu den Bewegungen deiner Sportart. Auch isometrische Halteübungen können dazugehören.",
        ],
        [
          "Schnelligkeit",
          "Explosiver Antritt",
          "Mit kurzen Sprints und explosiven Sprüngen arbeiten wir an den ersten Metern deines Antritts.",
        ],
        [
          "Koordination",
          "Präzise Bewegungen",
          "Wir zerlegen Richtungswechsel in einzelne Schritte und trainieren Fußarbeit und Gleichgewicht.",
        ],
        [
          "Regeneration",
          "Gezielte Erholung",
          "Wir planen leichtere Tage rund um intensive Einheiten und Wettkämpfe und passen die Belastung an deine Rückmeldungen an.",
        ],
      ];
  const [focus, select] = useState<number | null>(null);
  return (
    <main>
      <section className="hero">
        <Image
          key={slide}
          src={slide ? "/kraft.webp" : "/sprint.webp"}
          alt=""
          fill
          priority
          className={"photo s" + slide}
        />
        <div className="wrap stage">
          <div aria-live="polite">
            <div className="label">
              {en
                ? "Athletic performance coaching"
                : "Athletik & Performance Coaching"}
            </div>
            <h1>
              {titles[slide][0]}
              <em>{titles[slide][1]}</em>
            </h1>
            <p>{copy[slide]}</p>
          </div>
          <div className="actions">
            <a className="btn" href="#contact">
              {en ? "Start coaching" : "Coaching starten"}
              <Arrow />
            </a>
            <a className="btn outline" href="#about">
              {en ? "About me" : "Über mich"}
              <Arrow angle={90} />
            </a>
          </div>
          <div className="controls">
            <div className="counter">
              0{slide + 1}
              <span>
                <i style={{ left: slide * 50 + "%" }} />
              </span>
              02
            </div>
            <button
              aria-label={en ? "Previous slide" : "Vorheriges Motiv"}
              onClick={() => change(1 - slide)}
            >
              <Arrow angle={180} />
            </button>
            <button
              aria-label={en ? "Next slide" : "Nächstes Motiv"}
              onClick={() => change(1 - slide)}
            >
              <Arrow />
            </button>
          </div>
        </div>
      </section>
      <section id="services" className="strip">
        <div className="wrap areas">
          {areas.map(([name, sub], i) => (
            <button
              key={i}
              aria-expanded={focus === i}
              onClick={() => select(focus === i ? null : i)}
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 32 32"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={icons[i]} />
              </svg>
              <span>
                <strong>{name}</strong>
                {sub}
              </span>
            </button>
          ))}
        </div>
        {focus !== null && <p className="wrap detail">{areas[focus][2]}</p>}
      </section>
      <section className="wrap block split">
        <div>
          <div className="label">1:1 Coaching</div>
          <h2>{en ? "Your training plan" : "Dein Trainingsplan"}</h2>
        </div>
        <div>
          {(en
            ? [
                [
                  "Starting point",
                  "Tell me about your sport, training schedule and the one thing you want to improve.",
                ],
                [
                  "Goal setting",
                  "We choose a measurable goal, such as a faster 10-metre sprint, and plan your sessions around it.",
                ],
                [
                  "Feedback",
                  "We compare your results with your starting point and adjust the plan together.",
                ],
              ]
            : [
                [
                  "Standort bestimmen",
                  "Wir besprechen deine Sportart, deine Trainingswoche und die Situation, in der du dich verbessern willst.",
                ],
                [
                  "Ziel festlegen",
                  "Wir vereinbaren ein messbares Ziel, etwa eine schnellere Zeit auf zehn Metern. Danach plane ich deine Einheiten.",
                ],
                [
                  "Fortschritt prüfen",
                  "Wir vergleichen deine Ergebnisse mit dem Ausgangswert und passen deinen Plan gemeinsam an.",
                ],
              ]
          ).map(([name, text], i) => (
            <details key={i} open={i === 0}>
              <summary>
                <b>0{i + 1}</b>
                {name}
              </summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </section>
      <section id="about" className="wrap block split">
        <Image
          src="/Persoenliches_Bild.jpeg"
          width={560}
          height={560}
          alt="Philipp Weinhandl"
        />
        <div>
          <div className="label">{en ? "Your coach" : "Dein Coach"}</div>
          <h2>Philipp Weinhandl</h2>
          <p>
            {en
              ? "I studied health informatics at FH JOANNEUM from 2021 to 2024. In 2024 I started studying sport and exercise science at the University of Graz."
              : "Von 2021 bis 2024 habe ich an der FH JOANNEUM Gesundheitsinformatik studiert. Seit 2024 studiere ich Sport- und Bewegungswissenschaften an der Universität Graz."}
          </p>
          <p>
            {en
              ? "In coaching I combine both fields. We use training data and your feedback to see what works for you."
              : "Im Coaching verbinde ich beide Bereiche. Anhand deiner Trainingsdaten und deiner Rückmeldungen schauen wir, welche Übungen dich in deiner Sportart weiterbringen."}
          </p>
        </div>
      </section>
      <section id="blog" className="wrap block">
        <div className="label">Blog</div>
        <h2>{en ? "Training insights" : "Trainingswissen"}</h2>
        <Posts />
      </section>
      <section id="contact" className="block">
        <div className="wrap">
          <div className="label">{en ? "Contact" : "Kontakt"}</div>
          <h2>{en ? "What’s your goal?" : "Was ist dein Ziel?"}</h2>
          <p>
            {en
              ? "Email me your sport, your current training schedule and what you want to achieve."
              : "Schreib mir, welche Sportart du ausübst, wie oft du trainierst und was du erreichen möchtest."}
          </p>
          <a
            className="btn"
            href={
              "mailto:performancelifter@gmail.com?subject=" +
              (en ? "Coaching%20request" : "Coachinganfrage")
            }
          >
            performancelifter@gmail.com
            <Arrow angle={-45} />
          </a>
        </div>
      </section>
    </main>
  );
}
