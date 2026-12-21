export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "krafttraining-sportart-integrieren",
    category: "Performance",
    title: "Wie du Krafttraining sinnvoll in deine Sportart integrierst",
    excerpt:
      "Warum stark werden allein nicht reicht und wie Athletiktraining wirklich auf deine Leistung einzahlen sollte.",
    content: [
      "Krafttraining bringt dir nur dann einen echten Vorteil, wenn es sich an den Anforderungen deiner Sportart orientiert. Nicht jede Übung, die im Gym funktioniert, verbessert automatisch deine Leistung auf dem Feld, in der Halle oder auf der Bahn.",
      "Entscheidend ist die Verbindung aus Belastungssteuerung, Bewegungsqualität und Übertragbarkeit. Je klarer ein Trainingsplan auf deine sportlichen Anforderungen abgestimmt ist, desto größer wird der Effekt auf Beschleunigung, Stabilität und Robustheit.",
      "Ein gutes Athletiktraining ersetzt deine Sportart nicht. Es ergänzt sie gezielt. Genau deshalb beginnt sinnvolles Coaching immer mit einer Analyse des Ist-Zustands und einer klaren Entscheidung, welche Inhalte dich wirklich weiterbringen.",
    ],
  },
  {
    slug: "besser-regenerieren-konstanter-performen",
    category: "Regeneration",
    title: "Besser regenerieren, konstanter performen",
    excerpt:
      "Welche Rolle Schlaf, Belastungssteuerung und Pausen für nachhaltigen Fortschritt spielen.",
    content: [
      "Fortschritt entsteht nicht nur im Training, sondern vor allem in der Anpassung danach. Wenn Regeneration fehlt, sinkt nicht nur die Leistung im nächsten Training, sondern langfristig auch die Qualität der Entwicklung.",
      "Schlaf, Ernährung, Stressmanagement und eine passende Trainingssteuerung gehören deshalb genauso in ein professionelles Coaching wie Übungen und Wiederholungen. Wer nur Belastung plant, aber keine Erholung, trainiert oft an seinem Ziel vorbei.",
      "Regeneration ist kein Zeichen von weniger Einsatz. Sie ist ein strategischer Teil von Leistung. Wer konstant performen will, braucht ein System, das intensive Phasen und gezielte Erholung sinnvoll miteinander verbindet.",
    ],
  },
  {
    slug: "individuelles-coaching-statt-standardplan",
    category: "Coaching",
    title: "Individuelles Coaching statt Training von der Stange",
    excerpt:
      "Weshalb persönliche Analyse und klare Struktur den Unterschied zwischen Zufall und Entwicklung machen.",
    content: [
      "Standardpläne können Inspiration geben, sie ersetzen aber keine echte Analyse. Jeder Mensch bringt unterschiedliche Voraussetzungen, Belastungen und Ziele mit. Genau dort beginnt individuelles Coaching.",
      "Professionelle Entwicklung entsteht, wenn Training nicht nur hart, sondern passend ist. Das betrifft die Auswahl der Inhalte, die Reihenfolge der Schwerpunkte und die kontinuierliche Anpassung an Fortschritt, Alltag und Belastbarkeit.",
      "Ein gutes Coaching schafft Klarheit. Es zeigt dir nicht nur, was du tun sollst, sondern auch warum. So entsteht Vertrauen in den Prozess und aus einzelnen Trainingswochen wird eine langfristige Entwicklung mit echter Richtung.",
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
