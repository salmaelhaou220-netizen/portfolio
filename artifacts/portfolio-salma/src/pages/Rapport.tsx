import { Link } from "wouter";
import {
  ClipboardList, Eye, Presentation, FileText,
  Building, MapPin, Users, Calendar, School, ArrowRight,
} from "lucide-react";
import { useEffect, useRef } from "react";

const BORDER_COLORS = ["#c2185b", "#7b1fa2", "#2e7d32", "#f06292"];

function StatCard({ icon: Icon, value, label, borderColor }: {
  icon: React.ElementType; value: number; label: string; borderColor: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cur = 0;
    const iv = setInterval(() => {
      cur = Math.min(cur + 1, value);
      el.textContent = String(cur);
      if (cur >= value) clearInterval(iv);
    }, 80);
    return () => clearInterval(iv);
  }, [value]);
  return (
    <div
      className="bg-white rounded-2xl p-6 text-center card-rose"
      style={{
        border: "1px solid #f0d6e0",
        borderTopColor: borderColor,
        borderTopWidth: "3px",
        boxShadow: "0 4px 20px rgba(194,24,91,0.05)",
      }}
    >
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
        style={{ background: "#fce4ec" }}
      >
        <Icon size={22} style={{ color: borderColor }} />
      </div>
      <div className="font-serif text-4xl font-bold mb-1" style={{ color: borderColor }}>
        <span ref={ref}>0</span>
      </div>
      <p className="text-sm font-medium" style={{ color: "#9e7a8a" }}>{label}</p>
    </div>
  );
}

const CARDS = [
  { icon: ClipboardList, title: "Fiches de Préparation",      desc: "Séances structurées selon les compétences du programme officiel, avec objectifs, déroulement et évaluation formative intégrée." },
  { icon: Eye,           title: "Grilles d'Observation",       desc: "Outils d'évaluation par compétences permettant une observation structurée des pratiques pédagogiques lors des séances." },
  { icon: Presentation,  title: "Supports de Cours",           desc: "Présentations interactives, tutoriels et ressources numériques développés pour faciliter l'apprentissage des élèves." },
  { icon: FileText,      title: "Projet de Fin de Formation",  desc: "Mémoire de recherche synthétisant l'ensemble du parcours de stage et proposant des axes d'amélioration pédagogique." },
];

export default function Rapport() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="font-serif text-3xl font-bold mb-1" style={{ color: "#1a0a14" }}>✦ Rapport de Stage — CRMEF Rabat</h2>
        <p style={{ color: "#9e7a8a" }}>Bilan de stage au Lycée Hommane El Fetouaki · 2025–2026</p>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard icon={ClipboardList} value={4} label="Fiches de préparation"   borderColor={BORDER_COLORS[0]} />
        <StatCard icon={Eye}           value={3} label="Grilles d'observation"    borderColor={BORDER_COLORS[1]} />
        <StatCard icon={Presentation}  value={3} label="Supports de cours"        borderColor={BORDER_COLORS[2]} />
        <StatCard icon={FileText}      value={1} label="Projet fin de formation"  borderColor={BORDER_COLORS[3]} />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        {CARDS.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="bg-white rounded-2xl p-6 card-rose group"
            style={{ border: "1px solid #f0d6e0", boxShadow: "0 4px 20px rgba(194,24,91,0.05)" }}
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
              style={{ background: "#fce4ec" }}
            >
              <Icon size={22} style={{ color: "#c2185b" }} />
            </div>
            <h3 className="font-semibold text-base mb-2" style={{ color: "#1a0a14" }}>{title}</h3>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "#9e7a8a" }}>{desc}</p>
            <Link
              href="/documents"
              className="inline-flex items-center gap-1.5 text-sm font-semibold transition-all hover:gap-3"
              style={{ color: "#c2185b" }}
            >
              <ArrowRight size={14} /> Consulter
            </Link>
          </div>
        ))}
      </div>

      {/* Établissement */}
      <div
        className="rounded-2xl p-8 text-white"
        style={{
          background: "linear-gradient(135deg, #1a0a14 0%, #2d0a1e 100%)",
          border: "1px solid rgba(194,24,91,0.3)",
          boxShadow: "0 10px 40px rgba(194,24,91,0.15)",
        }}
      >
        <div className="flex items-center gap-5 mb-6 pb-6" style={{ borderBottom: "1px solid rgba(194,24,91,0.2)" }}>
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl"
            style={{ background: "rgba(194,24,91,0.2)" }}
          >
            🏫
          </div>
          <div>
            <h3 className="font-serif text-xl font-semibold text-white">Lycée Hommane El Fetouaki</h3>
            <p className="text-sm" style={{ color: "#f8bbd9" }}>Établissement d'accueil du stage de formation initiale</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: MapPin,   text: "Rabat — Académie AREF Rabat-Salé-Kénitra" },
            { icon: Users,    text: "Secondaire Qualifiant — Section Informatique" },
            { icon: Calendar, text: "Année scolaire 2024–2025" },
            { icon: School,   text: "Encadrement CRMEF Rabat" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3 text-sm" style={{ color: "rgba(248,187,217,0.8)" }}>
              <Icon size={15} style={{ color: "#f8bbd9", flexShrink: 0 }} /> {text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
