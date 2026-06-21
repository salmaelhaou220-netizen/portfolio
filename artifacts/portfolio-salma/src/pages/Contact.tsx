import { useState } from "react";
import { Building2, School, Map, Calendar, CheckCircle } from "lucide-react";

const CONTACT_INFO = [
  { icon: Building2, label: "Établissement de stage", value: "Lycée Hommane El Fetouaki, Rabat" },
  { icon: School,    label: "Formation",               value: "CRMEF Rabat · Informatique · Secondaire Qualifiant" },
  { icon: Map,       label: "Académie",                value: "AREF Rabat-Salé-Kénitra" },
  { icon: Calendar,  label: "Année scolaire",          value: "2025–2026" },
];

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 16px",
  border: "1px solid #f0d6e0",
  borderRadius: "12px",
  fontSize: "0.875rem",
  color: "#1a0a14",
  background: "white",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
};

function RoseInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      style={inputStyle}
      onFocus={e => {
        e.currentTarget.style.borderColor = "#c2185b";
        e.currentTarget.style.boxShadow = "0 0 0 3px rgba(194,24,91,0.12)";
      }}
      onBlur={e => {
        e.currentTarget.style.borderColor = "#f0d6e0";
        e.currentTarget.style.boxShadow = "none";
      }}
    />
  );
}

function RoseTextarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      style={{ ...inputStyle, resize: "vertical" } as React.CSSProperties}
      onFocus={e => {
        e.currentTarget.style.borderColor = "#c2185b";
        e.currentTarget.style.boxShadow = "0 0 0 3px rgba(194,24,91,0.12)";
      }}
      onBlur={e => {
        e.currentTarget.style.borderColor = "#f0d6e0";
        e.currentTarget.style.boxShadow = "none";
      }}
    />
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="font-serif text-3xl font-bold mb-1" style={{ color: "#1a0a14" }}>✦ Contact</h2>
        <p style={{ color: "#9e7a8a" }}>Pour toute question ou collaboration pédagogique</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Info cards */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h3
            className="font-bold text-xs uppercase tracking-widest"
            style={{ color: "#c2185b" }}
          >
            ✦ Informations
          </h3>
          {CONTACT_INFO.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-start gap-4 bg-white rounded-2xl p-4 transition-all duration-200 hover:translate-x-1"
              style={{
                border: "1px solid #f0d6e0",
                boxShadow: "0 4px 20px rgba(194,24,91,0.05)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "#fce4ec" }}
              >
                <Icon size={18} style={{ color: "#c2185b" }} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "#c2185b" }}>{label}</p>
                <p className="text-sm font-medium" style={{ color: "#1a0a14" }}>{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form card */}
        <div
          className="lg:col-span-3 bg-white rounded-2xl p-8"
          style={{ border: "1px solid #f0d6e0", boxShadow: "0 4px 20px rgba(194,24,91,0.07)" }}
        >
          <h3 className="font-serif text-lg font-semibold mb-6" style={{ color: "#1a0a14" }}>Envoyer un message</h3>
          {sent ? (
            <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: "#fce4ec" }}
              >
                <CheckCircle size={36} style={{ color: "#c2185b" }} />
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2" style={{ color: "#1a0a14" }}>Message envoyé !</h4>
                <p className="text-sm" style={{ color: "#9e7a8a" }}>Merci pour votre message. Je vous répondrai dans les plus brefs délais.</p>
              </div>
              <button
                onClick={() => setSent(false)}
                className="text-sm font-semibold hover:underline"
                style={{ color: "#c2185b" }}
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSent(true); }} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest" style={{ color: "#c2185b" }}>Nom complet</label>
                  <RoseInput type="text" placeholder="Votre nom" required />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest" style={{ color: "#c2185b" }}>Email</label>
                  <RoseInput type="email" placeholder="votre@email.com" required />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-widest" style={{ color: "#c2185b" }}>Objet</label>
                <RoseInput type="text" placeholder="Objet de votre message" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-widest" style={{ color: "#c2185b" }}>Message</label>
                <RoseTextarea rows={5} placeholder="Votre message…" required />
              </div>
              <button
                type="submit"
                className="w-full py-3 font-semibold rounded-xl text-sm text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02] hover:shadow-lg"
                style={{
                  background: "linear-gradient(135deg, #c2185b, #e91e8c)",
                  boxShadow: "0 4px 16px rgba(194,24,91,0.3)",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "linear-gradient(135deg, #e91e8c, #c2185b)")}
                onMouseLeave={e => (e.currentTarget.style.background = "linear-gradient(135deg, #c2185b, #e91e8c)")}
              >
                Envoyer le message ✦
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
