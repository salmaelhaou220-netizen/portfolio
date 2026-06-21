import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { GraduationCap, Award, Cloud, Monitor, FolderOpen, Quote, BookOpen, Target, Lightbulb, Rocket } from "lucide-react";
import { useDocuments } from "@/hooks/useDocuments";

function KpiCard({ icon: Icon, value, label, isText }: {
  icon: React.ElementType; value: number | string; label: string; isText?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (isText || typeof value !== "number") return;
    const el = ref.current;
    if (!el) return;
    let current = 0;
    const step = Math.ceil(value / 40);
    const iv = setInterval(() => {
      current = Math.min(current + step, value);
      el.textContent = String(current);
      if (current >= value) clearInterval(iv);
    }, 30);
    return () => clearInterval(iv);
  }, [value, isText]);

  return (
    <div
      className="bg-white rounded-2xl p-6 text-center card-rose"
      style={{
        borderTop: "3px solid #c2185b",
        border: "1px solid #f0d6e0",
        borderTopColor: "#c2185b",
        boxShadow: "0 4px 20px rgba(194,24,91,0.06)",
      }}
    >
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
        style={{ background: "#fce4ec" }}
      >
        <Icon size={22} style={{ color: "#c2185b" }} />
      </div>
      <div className="font-serif text-4xl font-bold mb-2" style={{ color: "#c2185b" }}>
        {isText ? <span>{value}</span> : <span ref={ref}>0</span>}
      </div>
      <p className="text-sm font-medium" style={{ color: "#9e7a8a" }}>{label}</p>
    </div>
  );
}

export default function Accueil() {
  const { docs } = useDocuments();

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Hero Banner */}
      <div
        className="relative rounded-2xl px-12 py-14 mb-8 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1a0a14 0%, #2d0a1e 60%, #3d0f2a 100%)",
          boxShadow: "0 10px 40px rgba(194,24,91,0.2)",
        }}
      >
        {/* Decorative blurred circles */}
        <div
          className="absolute -top-16 -right-16 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(194,24,91,0.35) 0%, transparent 70%)", filter: "blur(32px)" }}
        />
        <div
          className="absolute -bottom-12 right-32 w-44 h-44 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(123,31,162,0.3) 0%, transparent 70%)", filter: "blur(24px)" }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 -left-8 w-32 h-32 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(194,24,91,0.2) 0%, transparent 70%)", filter: "blur(20px)" }}
        />

        <div className="relative z-10 max-w-xl">
          {/* Animated badge */}
          <div className="mb-6">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold animate-badge-pulse"
              style={{
                background: "rgba(194,24,91,0.15)",
                border: "1px solid rgba(194,24,91,0.5)",
                color: "#f8bbd9",
              }}
            >
              ✦ Portfolio · CRMEF 2025–2026
            </span>
          </div>

          {/* Chips */}
          <div className="flex flex-wrap gap-2.5 mb-6">
            {[
              { icon: GraduationCap, label: "CRMEF Rabat" },
              { icon: Award, label: "Stagiaire 2025–2026" },
              { icon: Cloud, label: "Master Cloud Computing" },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm"
                style={{
                  color: "rgba(248,187,217,0.9)",
                  background: "rgba(194,24,91,0.15)",
                  border: "1px solid rgba(194,24,91,0.3)",
                }}
              >
                <Icon size={12} /> {label}
              </span>
            ))}
          </div>

          <h1 className="font-serif text-5xl font-bold italic leading-tight mb-2" style={{ color: "#f8bbd9" }}>
            Salma
          </h1>
          <p className="text-xl font-medium mb-3" style={{ color: "rgba(255,255,255,0.85)" }}>Enseignante en devenir</p>
          <p className="text-sm leading-relaxed mb-8" style={{ color: "rgba(248,187,217,0.6)" }}>
            Lycée Hommane El Fetouaki · Secondaire Qualifiant · Académie Rabat-Salé-Kénitra
          </p>
          <Link
            href="/documents"
            className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-xl text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{
              background: "linear-gradient(135deg, #c2185b, #e91e8c)",
              color: "white",
              boxShadow: "0 4px 16px rgba(194,24,91,0.4)",
            }}
          >
            <FolderOpen size={16} /> Voir mes documents
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KpiCard icon={Monitor}       value={docs.length || 9} label="Documents produits" />
        <KpiCard icon={GraduationCap} value={4}                label="Fiches de préparation" />
        <KpiCard icon={Award}         value="M2"               label="Niveau académique" isText />
        <KpiCard icon={Monitor}       value={6}                label="Outils TICE maîtrisés" />
      </div>

      {/* Citation */}
      <div
        className="bg-white rounded-2xl px-8 py-7 mb-8 flex items-start gap-5"
        style={{
          borderLeft: "4px solid #c2185b",
          border: "1px solid #f0d6e0",
          borderLeftColor: "#c2185b",
          boxShadow: "0 4px 20px rgba(194,24,91,0.06)",
        }}
      >
        <Quote size={28} className="flex-shrink-0 mt-1" style={{ color: "#f8bbd9" }} />
        <div>
          <p className="font-serif text-xl italic leading-relaxed mb-2" style={{ color: "#5d3a4a" }}>
            "Enseigner, c'est apprendre deux fois."
          </p>
          <cite className="text-sm not-italic font-semibold" style={{ color: "#c2185b" }}>— Joseph Joubert</cite>
        </div>
      </div>

      {/* About Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {[
          { icon: BookOpen, title: "Profil", text: "Étudiante en Master 2 Génie Logiciel & Cloud Computing, passionnée par l'enseignement des sciences informatiques et la pédagogie active." },
          { icon: Target,   title: "Mission", text: "Développer les compétences numériques des élèves du secondaire qualifiant en rendant l'informatique accessible, créative et engageante." },
          { icon: Lightbulb,title: "Approche", text: "Pédagogie différenciée, intégration des TICE, apprentissage par projet et évaluation formative continue au cœur de chaque séance." },
          { icon: Rocket,   title: "Ambition", text: "Devenir une enseignante-chercheuse, contribuer à la transformation numérique de l'éducation au Maroc et encadrer les générations futures." },
        ].map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="bg-white rounded-2xl p-6 card-rose cursor-default"
            style={{ border: "1px solid #f0d6e0", boxShadow: "0 4px 20px rgba(194,24,91,0.05)" }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
              style={{ background: "#fce4ec" }}
            >
              <Icon size={20} style={{ color: "#c2185b" }} />
            </div>
            <h3 className="font-semibold text-base mb-2" style={{ color: "#1a0a14" }}>✦ {title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: "#9e7a8a" }}>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
