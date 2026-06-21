import { useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface Props { open: boolean; onClose: () => void; }

export default function AdminLoginModal({ open, onClose }: Props) {
  const { login, loginPending } = useAuth();
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(password);
      setPassword("");
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Mot de passe incorrect.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: "rgba(26,10,20,0.75)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full max-w-sm overflow-hidden animate-fade-in"
        style={{
          background: "white",
          borderRadius: "20px",
          boxShadow: "0 24px 80px rgba(194,24,91,0.2), 0 0 0 1px rgba(194,24,91,0.1)",
          transform: "scale(1)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center gap-3 px-6 py-5"
          style={{ borderBottom: "1px solid #f0d6e0" }}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
            style={{ background: "#fce4ec" }}
          >
            🔐
          </div>
          <h3 className="flex-1 font-serif italic font-semibold text-base" style={{ color: "#1a0a14" }}>
            Accès Administration
          </h3>
          <button
            onClick={onClose}
            className="transition-colors hover:scale-110"
            style={{ color: "#9e7a8a" }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <p className="text-sm" style={{ color: "#9e7a8a" }}>
            Entrez votre mot de passe pour gérer les documents du portfolio.
          </p>
          <div className="flex flex-col gap-1.5">
            <label
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#c2185b" }}
            >
              Mot de passe
            </label>
            <div className="relative">
              <input
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                autoFocus
                required
                className="w-full px-4 py-2.5 pr-10 text-sm rounded-xl outline-none transition-all"
                style={{
                  border: "1px solid #f0d6e0",
                  color: "#1a0a14",
                }}
                onFocus={e => {
                  e.currentTarget.style.borderColor = "#c2185b";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(194,24,91,0.12)";
                }}
                onBlur={e => {
                  e.currentTarget.style.borderColor = "#f0d6e0";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
              <button
                type="button"
                onClick={() => setShowPwd(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                style={{ color: "#9e7a8a" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#c2185b")}
                onMouseLeave={e => (e.currentTarget.style.color = "#9e7a8a")}
              >
                {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {error && (
            <p
              className="text-sm rounded-xl px-3 py-2"
              style={{ color: "#c2185b", background: "#fce4ec", border: "1px solid #f8bbd9" }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loginPending}
            className="w-full py-2.5 font-semibold rounded-xl text-sm text-white transition-all hover:scale-[1.02] hover:shadow-lg disabled:opacity-60"
            style={{
              background: "linear-gradient(135deg, #c2185b, #e91e8c)",
              boxShadow: "0 4px 16px rgba(194,24,91,0.3)",
            }}
          >
            {loginPending ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}
