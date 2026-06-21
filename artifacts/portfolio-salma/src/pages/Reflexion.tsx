import { ThumbsUp, TrendingUp, Notebook, Star } from "lucide-react";

const STRENGTHS = [
  "Maîtrise du contenu disciplinaire en informatique",
  "Intégration efficace des outils TICE dans les séances",
  "Capacité d'adaptation au profil des élèves",
  "Créativité dans la conception des supports pédagogiques",
  "Bonne gestion du temps de la séance",
];

const AXES = [
  "Renforcer les techniques de questionnement socratique",
  "Diversifier davantage les modalités d'évaluation",
  "Améliorer la différenciation pédagogique",
  "Développer les activités de travail collaboratif",
  "Approfondir la gestion des situations conflictuelles",
];

const JOURNAL = [
  { date: "Octobre 2024",  title: "Première immersion en classe",     text: "La prise de contact avec les élèves a révélé des niveaux très hétérogènes. J'ai ajusté mon approche en proposant des activités différenciées dès la deuxième séance, ce qui a amélioré la participation globale." },
  { date: "Décembre 2024", title: "Intégration de Kahoot en classe",   text: "L'utilisation de Kahoot pour la révision des notions de base en algorithmique a été un véritable catalyseur de motivation. Les élèves les plus discrets ont activement participé, signe d'une dynamique inclusive." },
  { date: "Février 2025",  title: "Projet de programmation en Python", text: "La mise en place d'un mini-projet collaboratif sur Replit a permis aux élèves de développer leur autonomie et leur esprit de résolution de problèmes. Une expérience riche, à reproduire et approfondir." },
  { date: "Avril 2025",    title: "Bilan de mi-stage",                 text: "Après six mois, je mesure le chemin parcouru : de stagiaire observatrice à praticienne réflexive. Chaque défi rencontré a été une opportunité de croissance professionnelle et personnelle." },
];

const AUTOEVAL = [
  { competence: "Maîtrise disciplinaire",         stars: 4, level: "Bien",       levelColor: "#2e7d32", levelBg: "#e8f5e9" },
  { competence: "Planification pédagogique",       stars: 4, level: "Bien",       levelColor: "#2e7d32", levelBg: "#e8f5e9" },
  { competence: "Gestion de classe",               stars: 3, level: "Assez bien", levelColor: "#e65100", levelBg: "#fff3e0" },
  { competence: "Évaluation des apprentissages",   stars: 4, level: "Bien",       levelColor: "#2e7d32", levelBg: "#e8f5e9" },
  { competence: "Intégration des TICE",            stars: 5, level: "Excellent",  levelColor: "#c2185b", levelBg: "#fce4ec" },
  { competence: "Communication professionnelle",   stars: 4, level: "Bien",       levelColor: "#2e7d32", levelBg: "#e8f5e9" },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 justify-center">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i} size={14}
          style={i < n
            ? { color: "#c2185b", fill: "#c2185b" }
            : { color: "#f0d6e0", fill: "#f0d6e0" }
          }
        />
      ))}
    </div>
  );
}

export default function Reflexion() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="font-serif text-3xl font-bold mb-1" style={{ color: "#1a0a14" }}>✦ Analyse Réflexive</h2>
        <p style={{ color: "#9e7a8a" }}>Retour critique sur la pratique pédagogique</p>
      </div>

      {/* Strengths & Axes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        {/* Points forts */}
        <div
          className="bg-white rounded-2xl p-6"
          style={{ border: "1px solid #f0d6e0", borderTop: "3px solid #c2185b", boxShadow: "0 4px 20px rgba(194,24,91,0.06)" }}
        >
          <div className="flex items-center gap-2 mb-5 pb-4" style={{ borderBottom: "1px solid #fce4ec" }}>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "#fce4ec" }}>
              <ThumbsUp size={17} style={{ color: "#c2185b" }} />
            </div>
            <h3 className="font-semibold" style={{ color: "#1a0a14" }}>Points Forts</h3>
            <span className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "#e8f5e9", color: "#2e7d32" }}>✓ Acquis</span>
          </div>
          <ul className="flex flex-col gap-2.5">
            {STRENGTHS.map(s => (
              <li key={s} className="flex items-start gap-2.5 text-sm" style={{ color: "#5d3a4a" }}>
                <span
                  className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: "#fce4ec", color: "#c2185b" }}
                >✓</span>
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Axes d'amélioration */}
        <div
          className="bg-white rounded-2xl p-6"
          style={{ border: "1px solid #e1bee7", borderTop: "3px solid #7b1fa2", boxShadow: "0 4px 20px rgba(123,31,162,0.06)" }}
        >
          <div className="flex items-center gap-2 mb-5 pb-4" style={{ borderBottom: "1px solid #f3e5f5" }}>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "#f3e5f5" }}>
              <TrendingUp size={17} style={{ color: "#7b1fa2" }} />
            </div>
            <h3 className="font-semibold" style={{ color: "#1a0a14" }}>Axes d'Amélioration</h3>
            <span className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "#fff3e0", color: "#e65100" }}>→ En cours</span>
          </div>
          <ul className="flex flex-col gap-2.5">
            {AXES.map(a => (
              <li key={a} className="flex items-start gap-2.5 text-sm" style={{ color: "#5d3a4a" }}>
                <span
                  className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: "#f3e5f5", color: "#7b1fa2" }}
                >→</span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Journal réflexif */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#fce4ec" }}>
            <Notebook size={16} style={{ color: "#c2185b" }} />
          </div>
          <h3 className="font-serif text-xl font-semibold" style={{ color: "#1a0a14" }}>Journal Réflexif</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {JOURNAL.map(({ date, title, text }) => (
            <div
              key={date}
              className="bg-white rounded-2xl p-5"
              style={{
                borderLeft: "4px solid #c2185b",
                border: "1px solid #f0d6e0",
                borderLeftColor: "#c2185b",
                borderLeftWidth: "4px",
                boxShadow: "0 4px 20px rgba(194,24,91,0.05)",
              }}
            >
              <div
                className="inline-block text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md mb-3"
                style={{ background: "#fce4ec", color: "#c2185b" }}
              >
                {date}
              </div>
              <h4 className="font-serif italic font-semibold text-sm mb-2" style={{ color: "#1a0a14" }}>{title}</h4>
              <p className="text-xs leading-relaxed" style={{ color: "#9e7a8a" }}>{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Autoévaluation */}
      <div>
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#fce4ec" }}>
            <Star size={16} style={{ color: "#c2185b" }} />
          </div>
          <h3 className="font-serif text-xl font-semibold" style={{ color: "#1a0a14" }}>Autoévaluation CRMEF</h3>
        </div>
        <div
          className="bg-white rounded-2xl overflow-hidden"
          style={{ border: "1px solid #f0d6e0", boxShadow: "0 4px 20px rgba(194,24,91,0.05)" }}
        >
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ background: "#1a0a14" }}>
                <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-white">Compétence</th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-center" style={{ color: "#f8bbd9" }}>Notation ★</th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-center" style={{ color: "#f8bbd9" }}>Niveau</th>
              </tr>
            </thead>
            <tbody>
              {AUTOEVAL.map(({ competence, stars, level, levelColor, levelBg }, i) => (
                <tr
                  key={competence}
                  className="border-b last:border-0 transition-colors cursor-default"
                  style={{ borderColor: "#f0d6e0", background: "white" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#fff8fa")}
                  onMouseLeave={e => (e.currentTarget.style.background = "white")}
                >
                  <td className="px-5 py-3.5 text-sm font-medium" style={{ color: "#1a0a14" }}>{competence}</td>
                  <td className="px-5 py-3.5 text-center"><Stars n={stars} /></td>
                  <td className="px-5 py-3.5 text-center">
                    <span
                      className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                      style={{ background: levelBg, color: levelColor }}
                    >
                      {level}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
