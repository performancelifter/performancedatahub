export type BlogPost = {
  slug: string;
  category: string;
  series: "myths" | "training";
  title: string;
  excerpt: string;
  content: (string | { heading: string })[];
  sources?: { label: string; url: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "ausradeln-oder-auslaufen",
    series: "myths",
    category: "Cool-down",
    title: "Bringt Ausradeln oder Auslaufen etwas?",
    excerpt:
      "Lockere Bewegung kann den Laktatwert im Blut schneller senken. Ob du am nächsten Tag wieder fit bist, verrät dieser Wert allein aber nicht.",
    content: [
      "Nach dem letzten Intervall joggt dein Trainingspartner noch zwei Runden. Du gehst direkt in die Umkleide. Hat er morgen weniger Muskelkater?",
      { heading: "Der Mythos" },
      "Wer nach einer harten Einheit ausläuft oder ausradelt, verhindert Muskelkater und ist am nächsten Tag leistungsfähiger.",
      { heading: "Was die Forschung zeigt" },
      "Beim lockeren Weiterbewegen können deine Muskeln Laktat als Energiequelle nutzen. Nach intensiver Belastung sinkt die Laktatkonzentration im Blut dabei oft schneller als in Ruhe.",
      "Für den nächsten Tag fällt die Bilanz anders aus. In den meisten untersuchten Fällen hatten Sportler nach einem aktiven Cool-down ähnlich viel Muskelkater wie nach einer Pause. Auch bei der Leistung am Folgetag zeigte sich kein verlässlicher Vorteil.",
      { heading: "Für dein Training" },
      "Wenn dir ein paar lockere Minuten auf dem Rad oder beim Traben guttun, nutze sie zum Abschalten. Du kannst dich dabei noch entspannt unterhalten. Wenn du nur aus Angst vor Muskelkater eine Extrarunde einlegst, kannst du sie dir sparen.",
    ],
    sources: [
      {
        label: "Van Hooren & Peake (2018)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5999142/",
      },
    ],
  },
  {
    slug: "mader-schwelle-laktat",
    series: "myths",
    category: "Leistungsdiagnostik",
    title: "Mader-Schwelle – was bedeuten 2 und 4 mmol/l?",
    excerpt:
      "Die klassische Mader-Schwelle liegt bei 4 mmol/l Blutlaktat. Die 2 mmol/l stammen aus einem erweiterten Modell. Beide Werte sind Orientierungspunkte.",
    content: [
      "Beim Stufentest auf dem Rad steigt der Widerstand alle paar Minuten. Am Ende jeder Stufe wird gemessen, wie viel Laktat in deinem Blut ist. Die Einheit mmol/l steht für Millimol pro Liter.",
      { heading: "Der Mythos" },
      "Bei 2 mmol/l beginnt für alle derselbe Trainingsbereich. Ab 4 mmol/l schaltet der Körper komplett auf anaerobe Energiegewinnung um.",
      { heading: "Was die Forschung zeigt" },
      "2 mmol/l dienen im klassischen Zwei-Schwellen-Modell als Richtwert für die untere, oft „aerob“ genannte Schwelle. Sie markiert in diesem Modell den Beginn des Übergangsbereichs.",
      "4 mmol/l markieren die obere Grenze dieses Bereichs. Alois Mader und sein Team schlugen 1976 die Belastung bei diesem Laktatwert als Richtwert vor. Deine Muskeln nutzen auch oberhalb davon weiter Sauerstoff. Die Anteile der verschiedenen Wege der Energiegewinnung verschieben sich allmählich.",
      { heading: "Für dein Training" },
      "Angenommen, dein Test zeigt bei 250 Watt genau 4 mmol/l. Damit kennst du deine Leistung an der Mader-Schwelle für diesen Test. Ob dein Laktat bei konstanten 250 Watt stabil bleibt oder weiter steigt, lässt sich mit einer längeren Belastung bei gleicher Leistung prüfen.",
      "Schau deshalb auf den Verlauf deiner gesamten Laktatkurve. Wenn du zwei Tests vergleichst, achte auch auf die Dauer der Stufen und die Größe der Leistungssprünge.",
    ],
    sources: [
      {
        label: "Heck & Wackerhage (2024)",
        url: "https://link.springer.com/article/10.1186/s13102-024-00827-3",
      },
      {
        label: "Kindermann et al. (1979)",
        url: "https://pubmed.ncbi.nlm.nih.gov/499194/",
      },
      {
        label: "2 & 4 mmol/l (2023)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10232742/",
      },
    ],
  },
  {
    slug: "krafttraining-sportart-integrieren",
    series: "training",
    category: "Performance",
    title: "Krafttraining für deine Sportart",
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
    series: "training",
    category: "Regeneration",
    title: "Erholung nach dem Training",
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
    series: "training",
    category: "Coaching",
    title: "Was bringt dir ein persönlicher Trainingsplan?",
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
