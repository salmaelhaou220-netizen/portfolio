import { Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

const PRODUCTIONS = [
  { tag: "Cours",      tagColor: "#1565c0", tagBg: "#e3f2fd", icon: "🐍", title: "Séquence Python — Initiation",       date: "Nov. 2024", desc: "Séquence pédagogique complète de 6 séances sur l'initiation à Python : variables, boucles, fonctions et mini-projets." },
  { tag: "Évaluation", tagColor: "#7b1fa2", tagBg: "#f3e5f5", icon: "🎮", title: "Quiz Kahoot — Algorithmique",          date: "Déc. 2024", desc: "Série de 5 quiz interactifs couvrant les notions fondamentales d'algorithmique du programme de 2ème année Bac." },
  { tag: "Projet",     tagColor: "#2e7d32", tagBg: "#e8f5e9", icon: "💻", title: "Projet Collaboratif Replit",           date: "Fév. 2025", desc: "Mini-projet de développement d'une calculatrice en Python réalisé en binômes sur Replit, avec présentation finale." },
  { tag: "Support",    tagColor: "#e65100", tagBg: "#fff3e0", icon: "📊", title: "Présentation — Réseaux Informatiques", date: "Jan. 2025", desc: "Support de cours animé sur les architectures réseau : modèle OSI, protocoles TCP/IP, illustration par schémas interactifs." },
  { tag: "Rapport",    tagColor: "#c2185b", tagBg: "#fce4ec", icon: "📄", title: "Projet de Fin de Formation (PFF)",     date: "Mai 2025", desc: "Mémoire de recherche sur l'apport des TICE dans l'enseignement de l'informatique au secondaire qualifiant au Maroc." },
];

export default function Productions() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="font-serif text-3xl font-bold mb-1" style={{ color: "#1a0a14" }}>✦ Productions Réalisées</h2>
        <p style={{ color: "#9e7a8a" }}>Créations pédagogiques et réalisations numériques durant le stage</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PRODUCTIONS.map(({ tag, tagColor, tagBg, icon, title, date, desc }) => (
          <div
            key={title}
            className="bg-white rounded-2xl p-6 card-rose cursor-default flex flex-col"
            style={{ border: "1px solid #f0d6e0", boxShadow: "0 4px 20px rgba(194,24,91,0.05)" }}
          >
            <span
              className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg inline-block mb-4 self-start"
              style={{ background: tagBg, color: tagColor }}
            >
              {tag}
            </span>
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4"
              style={{ background: tagBg }}
            >
              {icon}
            </div>
            <h3 className="font-semibold text-sm leading-snug mb-2" style={{ color: "#1a0a14" }}>{title}</h3>
            <p className="text-xs leading-relaxed mb-4 flex-1" style={{ color: "#9e7a8a" }}>{desc}</p>
            <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "#9e7a8a" }}>
              <Calendar size={11} style={{ color: "#f8bbd9" }} /> {date}
            </div>
          </div>
        ))}

        {/* Add card (decorative) */}
        <div
          className="rounded-2xl p-6 flex flex-col items-center justify-center gap-3 text-center cursor-default transition-all hover:opacity-80"
          style={{
            border: "2px dashed #f8bbd9",
            background: "#fff8fa",
            minHeight: "200px",
          }}
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
            style={{ background: "#fce4ec" }}
          >
            ✦
          </div>
          <p className="text-sm font-medium" style={{ color: "#9e7a8a" }}>Prochaine production</p>
          <p className="text-xs" style={{ color: "#f8bbd9" }}>À venir…</p>
        </div>
      </div>
    </div>
  );
}
