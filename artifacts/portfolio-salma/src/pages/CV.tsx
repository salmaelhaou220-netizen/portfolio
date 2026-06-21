import { useEffect, useRef } from "react";
import { Code, BookOpen, Languages, CalendarDays, Building } from "lucide-react";

function SkillBar({ label, pct }: { label: string; pct: number }) {
  const fillRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = fillRef.current;
    if (!el) return;
    const t = setTimeout(() => { el.style.width = `${pct}%`; }, 100);
    return () => clearTimeout(t);
  }, [pct]);
  return (
    <div>
      <div className="flex justify-between text-sm font-medium mb-1.5" style={{ color: "#5d3a4a" }}>
        <span>{label}</span>
        <span className="font-semibold" style={{ color: "#c2185b" }}>{pct}%</span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: "#fce4ec" }}>
        <div
          ref={fillRef}
          className="h-full rounded-full skill-bar-fill"
          style={{ width: 0, background: "linear-gradient(90deg, #c2185b, #e91e8c)" }}
        />
      </div>
    </div>
  );
}

const TECH_SKILLS = [
  { label: "Python & Algorithmique", pct: 85 },
  { label: "HTML / CSS / JavaScript", pct: 80 },
  { label: "Cloud Computing (AWS / Azure)", pct: 70 },
  { label: "Bases de données (SQL)", pct: 75 },
  { label: "Réseaux & Systèmes", pct: 65 },
  { label: "Replit IDE & Outils Dev", pct: 78 },
];

const PED_SKILLS = [
  { label: "Conception de séquences", pct: 88 },
  { label: "Gestion de classe", pct: 80 },
  { label: "Évaluation formative", pct: 82 },
  { label: "Intégration TICE", pct: 90 },
];

const LANGS = [
  { name: "Arabe", flag: "🇲🇦", oral: "Natif", written: "Natif", level: "C2" },
  { name: "Français", flag: "🇫🇷", oral: "B2", written: "B2", level: "B2" },
  { name: "Anglais", flag: "🇬🇧", oral: "B1", written: "B1", level: "B1" },
];

const TIMELINE = [
  { year: "2025–2026", title: "CRMEF Rabat", desc: "Formation initiale en Sciences de l'Éducation — Informatique Secondaire Qualifiant", highlight: true },
  { year: "2023–En cours", title: "Master 2 — Génie Logiciel & Cloud Computing", desc: "Spécialisation en architectures cloud, conteneurisation et développement logiciel avancé" },
  { year: "2022–2023", title: "Licence en Informatique", desc: "Bases théoriques et pratiques en algorithmique, programmation et réseaux" },
  { year: "2020–2022", title: "BTS — Développement des Systèmes d'Information", desc: "Développement web, bases de données et gestion des systèmes d'information" },
  { year: "2020", title: "Baccalauréat Sciences Mathématiques", desc: "Mention Bien" },
];

const STAGE_INFO = [
  ["Établissement", "Lycée Hommane El Fetouaki"],
  ["Ville", "Rabat"],
  ["Niveau", "Secondaire Qualifiant"],
  ["Matière", "Informatique"],
  ["Formation", "CRMEF Rabat"],
  ["Académie", "AREF Rabat-Salé-Kénitra"],
];

function SectionTitle({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-2 font-semibold text-base mb-5" style={{ color: "#1a0a14" }}>
      <Icon size={17} style={{ color: "#c2185b" }} />
      <span>{children}</span>
      <div className="flex-1 h-px ml-2" style={{ background: "linear-gradient(90deg, #f8bbd9, transparent)" }} />
    </h3>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl p-6"
      style={{
        background: "white",
        border: "1px solid #f0d6e0",
        boxShadow: "0 4px 20px rgba(194,24,91,0.05)",
      }}
    >
      {children}
    </div>
  );
}

export default function CV() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="font-serif text-3xl font-bold mb-1" style={{ color: "#1a0a14" }}>✦ CV & Parcours</h2>
        <p style={{ color: "#9e7a8a" }}>Formation académique, compétences et expériences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left */}
        <div className="flex flex-col gap-8">
          <Card>
            <SectionTitle icon={Code}>Compétences Techniques</SectionTitle>
            <div className="flex flex-col gap-4">
              {TECH_SKILLS.map(s => <SkillBar key={s.label} {...s} />)}
            </div>
          </Card>

          <Card>
            <SectionTitle icon={BookOpen}>Compétences Pédagogiques</SectionTitle>
            <div className="flex flex-col gap-4">
              {PED_SKILLS.map(s => <SkillBar key={s.label} {...s} />)}
            </div>
          </Card>

          <Card>
            <SectionTitle icon={Languages}>Langues</SectionTitle>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr style={{ background: "#fce4ec" }}>
                  <th className="text-left px-3 py-2 rounded-tl-lg text-xs font-bold uppercase tracking-wide" style={{ color: "#c2185b" }}>Langue</th>
                  <th className="px-3 py-2 text-xs font-bold uppercase tracking-wide text-center" style={{ color: "#c2185b" }}>Oral</th>
                  <th className="px-3 py-2 text-xs font-bold uppercase tracking-wide text-center" style={{ color: "#c2185b" }}>Écrit</th>
                  <th className="px-3 py-2 rounded-tr-lg text-xs font-bold uppercase tracking-wide text-center" style={{ color: "#c2185b" }}>CECR</th>
                </tr>
              </thead>
              <tbody>
                {LANGS.map(({ name, flag, oral, written, level }, i) => (
                  <tr
                    key={name}
                    className="border-b last:border-0"
                    style={{
                      borderColor: "#f0d6e0",
                      background: i % 2 === 1 ? "#fff8fa" : "white",
                    }}
                  >
                    <td className="px-3 py-2.5 font-medium" style={{ color: "#1a0a14" }}>
                      <span className="mr-2">{flag}</span>{name}
                    </td>
                    <td className="px-3 py-2.5 text-center text-xs" style={{ color: "#9e7a8a" }}>{oral}</td>
                    <td className="px-3 py-2.5 text-center text-xs" style={{ color: "#9e7a8a" }}>{written}</td>
                    <td className="px-3 py-2.5 text-center">
                      <span
                        className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold"
                        style={{ background: "#fce4ec", color: "#c2185b" }}
                      >
                        {level}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        {/* Right */}
        <div className="flex flex-col gap-8">
          <Card>
            <SectionTitle icon={CalendarDays}>Parcours Académique</SectionTitle>
            <div className="relative pl-6">
              {/* Gradient vertical line */}
              <div
                className="absolute left-[5px] top-0 bottom-0 w-0.5"
                style={{ background: "linear-gradient(to bottom, #c2185b, rgba(194,24,91,0.1))" }}
              />
              {TIMELINE.map(({ year, title, desc, highlight }, i) => (
                <div
                  key={year}
                  className={`relative ${i < TIMELINE.length - 1 ? "pb-7" : ""}`}
                >
                  {/* Dot */}
                  <div className="absolute -left-[22px] mt-0.5">
                    <div className="relative">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{
                          background: "#c2185b",
                          boxShadow: "0 0 0 4px rgba(194,24,91,0.15)",
                        }}
                      />
                    </div>
                  </div>
                  {/* Content */}
                  <div
                    className={`rounded-xl p-3 -ml-1 ${highlight ? "border" : ""}`}
                    style={highlight ? {
                      background: "#fce4ec",
                      borderColor: "#f8bbd9",
                    } : {}}
                  >
                    <span
                      className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1"
                      style={{ background: "rgba(194,24,91,0.12)", color: "#c2185b" }}
                    >
                      {year}
                    </span>
                    <h4 className="text-sm font-semibold mb-0.5" style={{ color: "#1a0a14" }}>{title}</h4>
                    <p className="text-xs leading-relaxed" style={{ color: "#9e7a8a" }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionTitle icon={Building}>Informations de Stage</SectionTitle>
            <div className="grid grid-cols-2 gap-3">
              {STAGE_INFO.map(([label, val]) => (
                <div
                  key={label}
                  className="rounded-xl px-4 py-3"
                  style={{ background: "#fce4ec", border: "1px solid #f8bbd9" }}
                >
                  <div
                    className="text-[10px] font-bold uppercase tracking-widest mb-1"
                    style={{ color: "#c2185b" }}
                  >
                    {label}
                  </div>
                  <div className="text-sm font-medium" style={{ color: "#1a0a14" }}>{val}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
