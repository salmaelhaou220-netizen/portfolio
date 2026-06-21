import { Gamepad2, Trophy, Presentation, Code, Video, Globe, Lightbulb } from "lucide-react";

const TOOLS = [
  { icon: Gamepad2,     name: "Kahoot!",             bg: "#fff3e0", iconColor: "#e65100", tagBg: "#fce4ec",   tagColor: "#c2185b",  desc: "Quiz interactifs pour la révision et l'évaluation formative. Favorise l'engagement et la compétition saine en classe.",               tags: ["Quiz", "Gamification"] },
  { icon: Trophy,       name: "Quizizz",              bg: "#f3e5f5", iconColor: "#7b1fa2", tagBg: "#e1bee7",   tagColor: "#7b1fa2",  desc: "Évaluations différenciées avec feedback immédiat. Permet un travail à rythme personnalisé adapté à chaque élève.",                   tags: ["Évaluation", "Différenciation"] },
  { icon: Presentation, name: "PowerPoint",           bg: "#fce4ec", iconColor: "#c2185b", tagBg: "#fce4ec",   tagColor: "#c2185b",  desc: "Conception de supports visuels dynamiques avec animations et infographies pour illustrer les concepts informatiques.",               tags: ["Présentation", "Visuel"] },
  { icon: Code,         name: "Replit IDE",           bg: "#e8f5e9", iconColor: "#2e7d32", tagBg: "#e8f5e9",   tagColor: "#2e7d32",  desc: "Environnement de développement en ligne pour les séances de programmation Python. Accessible sans installation.",                     tags: ["Programmation", "Python"] },
  { icon: Video,        name: "Vidéos Pédagogiques", bg: "#e3f2fd", iconColor: "#1565c0", tagBg: "#e3f2fd",   tagColor: "#1565c0",  desc: "Capsules vidéo et tutoriels pour l'apprentissage inversé. Supports disponibles en arabe et en français.",                            tags: ["Classe inversée", "Autonomie"] },
  { icon: Globe,        name: "Google Classroom",     bg: "#fce4ec", iconColor: "#c2185b", tagBg: "#f3e5f5",   tagColor: "#7b1fa2",  desc: "Plateforme de gestion des cours, dépôt de devoirs et communication avec les élèves hors temps de classe.",                          tags: ["LMS", "Communication"] },
];

export default function TICE() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="font-serif text-3xl font-bold mb-1" style={{ color: "#1a0a14" }}>✦ Intégration TICE</h2>
        <p style={{ color: "#9e7a8a" }}>Technologies de l'Information et de la Communication pour l'Enseignement</p>
      </div>

      {/* Tools grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {TOOLS.map(({ icon: Icon, name, bg, iconColor, tagBg, tagColor, desc, tags }) => (
          <div
            key={name}
            className="bg-white rounded-2xl p-6 card-rose cursor-default"
            style={{ border: "1px solid #f0d6e0", boxShadow: "0 4px 20px rgba(194,24,91,0.05)" }}
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: bg }}
            >
              <Icon size={24} style={{ color: iconColor }} />
            </div>
            <h3 className="font-semibold text-base mb-2" style={{ color: "#1a0a14" }}>{name}</h3>
            <p className="text-xs leading-relaxed mb-4" style={{ color: "#9e7a8a" }}>{desc}</p>
            <div className="flex flex-wrap gap-1.5">
              {tags.map(t => (
                <span
                  key={t}
                  className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full"
                  style={{ background: tagBg, color: tagColor }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Analyse critique */}
      <div
        className="rounded-2xl p-8"
        style={{
          background: "#fce4ec",
          border: "1px solid #f8bbd9",
          borderLeft: "4px solid #c2185b",
        }}
      >
        <div className="flex items-start gap-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
            style={{ background: "rgba(194,24,91,0.15)" }}
          >
            💡
          </div>
          <div>
            <h3 className="font-serif text-xl font-semibold mb-3" style={{ color: "#1a0a14" }}>Analyse Critique</h3>
            <p className="text-sm leading-relaxed" style={{ color: "#5d3a4a" }}>
              L'intégration des TICE dans mon enseignement ne s'est pas limitée à la technicité. Elle a répondu à de véritables besoins pédagogiques : différenciation, motivation, feedback immédiat et développement de l'autonomie. Cependant, j'ai aussi appris à maîtriser les risques : dépendance aux outils, fracture numérique, ou encore séances trop centrées sur la technologie au détriment des apprentissages fondamentaux.{" "}
              <strong style={{ color: "#c2185b" }}>L'outil ne remplace jamais la pédagogie ; il la potentialise.</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
