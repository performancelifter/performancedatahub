"use client";

import Link from "next/link";
import { useLanguage } from "../i18n";

export default function AboutMe() {
  const en = useLanguage().language === "en";

  return (
    <main className="wrap block">
      <article>
        <Link className="label" href="/#about">
          <span aria-hidden="true">←</span> {en ? "Home" : "Zur Startseite"}
        </Link>
        <h1>{en ? "About me" : "Über mich"}</h1>
        <p>
          <strong>
            {en
              ? "I’m Philipp Weinhandl. If you’d asked me growing up what sports I played, my answer would have been football, football and more football. These days I develop mobile apps, study sport and exercise science in Graz and still make time for sport every day."
              : "Ich bin Philipp Weinhandl. Hättest du mich früher gefragt, welche Sportarten ich mache, wäre die Antwort einfach gewesen. Fußball, Fußball und noch mal Fußball. Heute entwickle ich mobile Apps, studiere Sport- und Bewegungswissenschaften in Graz und nehme mir jeden Tag Zeit für Sport."}
          </strong>
        </p>
        <h2>{en ? "What football taught me" : "Was mir der Fußball mitgegeben hat"}</h2>
        <p>
          {en
            ? "I started playing when I was four. I played for GAK, trained at the WAC academy and later played in the lower leagues in Styria. At 22, I decided to stop. I’d lost the joy of playing and the risk of injury felt too high. I still wanted to train like an athlete, with room in my week for other sports."
            : "Mit vier Jahren habe ich angefangen, Fußball zu spielen. Mein Weg führte mich vom GAK über die WAC-Akademie ins steirische Fußballunterhaus. Mit 22 habe ich aufgehört. Mir war die Freude am Spiel vergangen und das Verletzungsrisiko war mir zu hoch. Den Alltag als Sportler wollte ich beibehalten und endlich auch anderen Sportarten Platz geben."}
        </p>
        <p>
          {en
            ? "On match days I wanted to be at my best. That meant figuring out when to push hard during the week and when to give myself time to recover. I learnt to judge my progress over several weeks. Sometimes the hardest part was holding on to the form I’d worked so hard to reach."
            : "Am Spieltag wollte ich in Bestform sein. Dafür musste ich unter der Woche herausfinden, wann ich intensiv trainieren konnte und wann ich Erholung brauchte. Ich habe gelernt, meine Fortschritte über mehrere Wochen zu beurteilen. Manchmal war es am schwierigsten, die Form zu halten, die ich mir erarbeitet hatte."}
        </p>
        <h2>{en ? "How I got into app development" : "Wie ich zur App-Entwicklung kam"}</h2>
        <p>
          {en
            ? "When I finished school at BG/BRG Mössinger in Klagenfurt in 2021, I originally wanted to study physiotherapy. I ended up choosing health informatics at FH JOANNEUM. That’s where I learnt to write software, and my bachelor’s thesis brought me back to sport."
            : "Als ich 2021 am BG/BRG Mössinger in Klagenfurt maturierte, wollte ich eigentlich Physiotherapie studieren. Entschieden habe ich mich dann für Gesundheitsinformatik an der FH JOANNEUM. Dort habe ich programmieren gelernt. Mit meiner Bachelorarbeit kam der Sport wieder ins Spiel."}
        </p>
        <p>
          {en
            ? "I worked with a company on my thesis about the acute-to-chronic workload ratio (ACWR), which compares recent training load with the load over a longer period. The company hired me after I finished my thesis. Since 2024, I’ve been using Flutter to build an app for football players and clubs."
            : "Gemeinsam mit einem Unternehmen habe ich mich in meiner Bachelorarbeit mit der Acute-to-Chronic Workload Ratio (ACWR) beschäftigt. Sie setzt die kurzfristige Trainingsbelastung ins Verhältnis zur Belastung über einen längeren Zeitraum. Nach der Bachelorarbeit hat mich das Unternehmen eingestellt. Seit 2024 entwickle ich dort mit Flutter eine App für Fußballspieler und Vereine."}
        </p>
        <h2>{en ? "Why I went back to university" : "Warum ich noch einmal studiere"}</h2>
        <p>
          {en
            ? "Working on the app made me curious about what happens on the training pitch after someone looks at their data. Which numbers actually help them plan their next session? I wanted to understand how healthy people can develop and maintain their physical abilities. That’s why I started a second bachelor’s degree in sport and exercise science at the University of Graz alongside my job."
            : "Bei der Arbeit an der App interessiert mich besonders, was nach dem Blick aufs Display passiert. Welche Werte helfen dir wirklich, deine nächste Einheit zu planen? Ich wollte besser verstehen, wie gesunde Menschen ihre motorischen Fähigkeiten entwickeln und erhalten können. Deshalb habe ich neben meinem Beruf ein zweites Bachelorstudium begonnen. An der Universität Graz studiere ich Sport- und Bewegungswissenschaften."}
        </p>
        <h2>{en ? "How PerformanceLifter started" : "Wie PerformanceLifter entstanden ist"}</h2>
        <p>
          {en
            ? "It started with friends who played different sports. I found that a tip from my own training or a particular exercise could help them, too. I started PerformanceLifter to share those ideas with more people. Writing about training also gives me a reason to question my own routines and look at the research behind them."
            : "Angefangen hat es in meinem Freundeskreis. Obwohl wir unterschiedliche Sportarten machten, konnte ich anderen oft mit einem Tipp aus meinem Training oder einer bestimmten Übung weiterhelfen. Mit PerformanceLifter möchte ich diese Erfahrungen mit mehr Menschen teilen. Wenn ich über Training schreibe, hinterfrage ich dabei auch meine eigenen Routinen und schaue mir an, was die Forschung dazu sagt."}
        </p>
        <p>
          {en
            ? "In the blog, I explain what those findings could mean for your training. I’d also like to build a simple activity diary that lets you track your progress towards a personal goal over time."
            : "Im Blog erkläre ich, was diese Erkenntnisse für dein Training bedeuten können. Außerdem möchte ich ein digitales Bewegungstagebuch entwickeln, mit dem du über längere Zeit verfolgen kannst, wie du deinem persönlichen Ziel näherkommst."}
        </p>
        <Link className="btn" href="/#projects">
          {en ? "My projects" : "Meine Projekte"}
          <span aria-hidden="true">→</span>
        </Link>
      </article>
    </main>
  );
}
