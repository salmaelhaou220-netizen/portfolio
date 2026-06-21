import { useState } from "react";
import { Switch, Route, Router as WouterRouter, Link, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Home, IdCard, FileText, Folder, Brain, Monitor, Sparkles, Mail,
  Menu, Lock, LockOpen, GraduationCap, MapPin
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { useDocuments } from "@/hooks/useDocuments";
import AdminLoginModal from "@/components/AdminLoginModal";
import Accueil from "@/pages/Accueil";
import CV from "@/pages/CV";
import Rapport from "@/pages/Rapport";
import Documents from "@/pages/Documents";
import Reflexion from "@/pages/Reflexion";
import TICE from "@/pages/TICE";
import Productions from "@/pages/Productions";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});

const NAV = [
  { path: "/",            label: "Accueil",          icon: Home },
  { path: "/cv",          label: "CV & Parcours",     icon: IdCard },
  { path: "/rapport",     label: "Rapport de Stage",  icon: FileText },
  { path: "/documents",   label: "Mes Documents",     icon: Folder,   badge: true },
  { path: "/reflexion",   label: "Analyse Réflexive", icon: Brain },
  { path: "/tice",        label: "Intégration TICE",  icon: Monitor },
  { path: "/productions", label: "Productions",        icon: Sparkles },
  { path: "/contact",     label: "Contact",            icon: Mail },
];

function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const [location] = useLocation();
  const { isAdmin, logout } = useAuth();
  const { docs } = useDocuments();
  const [showLogin, setShowLogin] = useState(false);

  const handleAdminClick = async () => {
    if (isAdmin) {
      if (confirm("Voulez-vous vous déconnecter du panneau administrateur ?")) {
        await logout();
      }
    } else {
      setShowLogin(true);
    }
  };

  return (
    <>
      <aside
        className={cn(
          "fixed top-0 left-0 bottom-0 flex flex-col z-50 transition-all duration-300 overflow-hidden",
          collapsed ? "w-[68px]" : "w-[260px]"
        )}
        style={{ background: "#1a0a14" }}
      >
        {/* Decorative blurred rose circle */}
        {!collapsed && (
          <div
            className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(194,24,91,0.25) 0%, transparent 70%)",
              filter: "blur(24px)",
              transform: "translate(30%, -30%)",
            }}
          />
        )}

        {/* Logo */}
        <div className={cn(
          "flex items-center gap-3 h-[65px] flex-shrink-0 px-4 relative z-10",
          collapsed ? "justify-center" : ""
        )} style={{ borderBottom: "1px solid rgba(194,24,91,0.2)" }}>
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #c2185b, #e91e8c)" }}
          >
            <GraduationCap size={20} className="text-white" />
          </div>
          {!collapsed && (
            <div>
              <span className="text-white font-semibold text-sm leading-tight block">Portfolio</span>
              <span className="text-xs font-medium" style={{ color: "#f8bbd9" }}>Salma</span>
            </div>
          )}
        </div>

        {/* Profile */}
        {!collapsed && (
          <div
            className="px-4 py-5 flex flex-col items-center gap-3 flex-shrink-0 relative z-10"
            style={{ borderBottom: "1px solid rgba(194,24,91,0.2)" }}
          >
            {/* Avatar with pulse rings */}
            <div className="relative">
              {/* Outer pulse ring */}
              <div
                className="absolute inset-0 rounded-full animate-pulse-ring"
                style={{ background: "rgba(194,24,91,0.3)", margin: "-8px" }}
              />
              {/* Inner ring */}
              <div
                className="absolute inset-0 rounded-full"
                style={{ outline: "2px solid rgba(194,24,91,0.5)", outlineOffset: "4px" }}
              />
              <div
                className="relative w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-2xl font-serif select-none"
                style={{ background: "linear-gradient(135deg, #c2185b, #e91e8c)" }}
              >
                S
              </div>
            </div>
            <div className="text-center">
              <h2 className="text-white font-serif italic text-sm font-semibold">Salma</h2>
              <p className="text-xs leading-relaxed mt-0.5" style={{ color: "#9e7a8a" }}>Prof. Stagiaire · Informatique</p>
              <p className="text-xs flex items-center justify-center gap-1 mt-1 font-medium" style={{ color: "#f8bbd9" }}>
                <MapPin size={10} /> Rabat, Maroc
              </p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-2 py-3 overflow-y-auto flex flex-col gap-0.5 relative z-10">
          {NAV.map(({ path, label, icon: Icon, badge }) => {
            const isActive = path === "/" ? location === "/" : location.startsWith(path);
            return (
              <Link key={path} href={path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative group",
                  collapsed ? "justify-center" : "",
                  isActive
                    ? "font-semibold"
                    : "hover:translate-x-1"
                )}
                style={isActive ? {
                  background: "rgba(194,24,91,0.18)",
                  color: "#f8bbd9",
                  borderLeft: collapsed ? "none" : "3px solid #c2185b",
                  paddingLeft: collapsed ? "12px" : "9px",
                } : {
                  color: "#9e7a8a",
                }}
              >
                <Icon
                  size={17}
                  className="flex-shrink-0 transition-colors"
                  style={{ color: isActive ? "#f8bbd9" : "#9e7a8a" }}
                />
                {!collapsed && (
                  <>
                    <span className="flex-1">{label}</span>
                    {badge && docs.length > 0 && (
                      <span
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center text-white"
                        style={{ background: "#c2185b" }}
                      >
                        {docs.length}
                      </span>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Admin */}
        <div className="px-2 py-2 relative z-10" style={{ borderTop: "1px solid rgba(194,24,91,0.2)" }}>
          <button
            onClick={handleAdminClick}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
              collapsed ? "justify-center" : "",
            )}
            style={isAdmin ? {
              background: "rgba(194,24,91,0.18)",
              color: "#f8bbd9",
            } : {
              color: "#9e7a8a",
            }}
          >
            {isAdmin
              ? <LockOpen size={17} className="flex-shrink-0" style={{ color: "#f8bbd9" }} />
              : <Lock size={17} className="flex-shrink-0" style={{ color: "#9e7a8a" }} />
            }
            {!collapsed && <span>{isAdmin ? "Admin connecté" : "Administration"}</span>}
          </button>
        </div>

        {/* Footer */}
        {!collapsed && (
          <div
            className="px-4 py-3 text-center flex-shrink-0 relative z-10"
            style={{ borderTop: "1px solid rgba(194,24,91,0.2)" }}
          >
            <span
              className="inline-block text-[10px] font-semibold px-3 py-1 rounded-full"
              style={{ background: "rgba(194,24,91,0.2)", color: "#f8bbd9" }}
            >
              CRMEF Rabat · 2025–2026
            </span>
          </div>
        )}

        {/* Collapse toggle */}
        <button
          onClick={onToggle}
          className="absolute -right-3.5 top-20 w-7 h-7 rounded-full flex items-center justify-center text-xs shadow-lg transition-all duration-200 hover:scale-110 z-20"
          style={{
            background: "#c2185b",
            color: "white",
            border: "2px solid #1a0a14",
          }}
        >
          {collapsed ? "›" : "‹"}
        </button>
      </aside>

      <AdminLoginModal open={showLogin} onClose={() => setShowLogin(false)} />
    </>
  );
}

function Layout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen" style={{ background: "#fff8fa" }}>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 md:hidden transition-transform duration-300",
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <Sidebar collapsed={false} onToggle={() => setMobileOpen(false)} />
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:block flex-shrink-0" style={{ width: sidebarCollapsed ? 68 : 260 }}>
        <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(c => !c)} />
      </div>

      {/* Main content */}
      <main className="flex-1 min-w-0" style={{ background: "#fff8fa" }}>
        {/* Mobile burger */}
        <button
          onClick={() => setMobileOpen(true)}
          className="md:hidden fixed top-4 left-4 z-30 w-10 h-10 rounded-xl flex items-center justify-center shadow-md text-white"
          style={{ background: "#c2185b" }}
        >
          <Menu size={18} />
        </button>

        <div className="animate-fade-in">
          <Switch>
            <Route path="/" component={Accueil} />
            <Route path="/cv" component={CV} />
            <Route path="/rapport" component={Rapport} />
            <Route path="/documents" component={Documents} />
            <Route path="/reflexion" component={Reflexion} />
            <Route path="/tice" component={TICE} />
            <Route path="/productions" component={Productions} />
            <Route path="/contact" component={Contact} />
            <Route component={NotFound} />
          </Switch>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Layout />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
