import { useState } from "react";
import { useSearch } from "wouter";
import { Search, ChevronDown, Eye, Download, Pencil, Trash2, Plus, Loader2, Folder, HardDrive, X, Cloud, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDocuments, type Doc } from "@/hooks/useDocuments";
import { useLocalDocs, type LocalDoc, formatFileSize } from "@/hooks/useLocalDocs";
import { useAuth } from "@/hooks/useAuth";
import DocViewerModal from "@/components/DocViewerModal";
import DocFormModal from "@/components/DocFormModal";

const CAT_META: Record<string, { label: string; icon: string }> = {
  fiches:      { label: "Fiches de Préparation",       icon: "📋" },
  grilles:     { label: "Grilles d'Observation",        icon: "📊" },
  supports:    { label: "Supports de Cours",            icon: "📑" },
  rapport:     { label: "Rapport de Stage",             icon: "📝" },
  pff:         { label: "Projet de Fin de Formation",   icon: "📄" },
  productions: { label: "Autres Productions",           icon: "✨" },
};

const TYPE_BADGE: Record<string, { label: string; cls: string }> = {
  pdf: { label: "PDF", cls: "bg-rose-50 text-rose-700 border border-rose-200" },
  doc: { label: "DOC", cls: "bg-blue-50 text-blue-700 border border-blue-200" },
  ppt: { label: "PPT", cls: "bg-orange-50 text-orange-700 border border-orange-200" },
  img: { label: "IMG", cls: "bg-green-50 text-green-700 border border-green-200" },
};

const FILTERS = [
  { key: "all",         label: "Tous" },
  { key: "fiches",      label: "Fiches" },
  { key: "grilles",     label: "Grilles" },
  { key: "supports",    label: "Supports" },
  { key: "rapport",     label: "Rapport de Stage" },
  { key: "pff",         label: "PFF" },
  { key: "productions", label: "Productions" },
];

type UnifiedDoc = (Doc & { isLocal?: false }) | LocalDoc;

function openDoc(doc: UnifiedDoc) {
  window.open(doc.path, "_blank", "noopener");
}

function downloadDoc(doc: UnifiedDoc) {
  const a = document.createElement("a");
  a.href = doc.path;
  a.download = (doc as LocalDoc).fileName ?? doc.name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function DocRow({ doc, isAdmin, onView, onEdit, onDeleteLocal, onDeleteApi, onPublish, publishingId }: {
  doc: UnifiedDoc;
  isAdmin: boolean;
  onView: (d: UnifiedDoc) => void;
  onEdit: (d: Doc) => void;
  onDeleteLocal: (id: string) => void;
  onDeleteApi: (d: Doc) => void;
  onPublish: (d: LocalDoc) => void;
  publishingId: string | null;
}) {
  const badge = TYPE_BADGE[doc.type] ?? { label: doc.type.toUpperCase(), cls: "bg-slate-100 text-slate-600 border border-slate-200" };
  const isLocal = (doc as LocalDoc).isLocal === true;
  const isPublishing = publishingId === (doc as LocalDoc).id;

  return (
    <li
      className="flex items-center gap-3 px-5 py-3.5 border-b last:border-0 transition-colors group"
      style={{ borderColor: "#f0d6e0" }}
      onMouseEnter={e => (e.currentTarget.style.background = "#fff8fa")}
      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
    >
      <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md flex-shrink-0", badge.cls)}>
        {badge.label}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-sm font-medium truncate" style={{ color: "#1a0a14" }}>{doc.name}</span>
          {isLocal && (
            <span className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0" style={{ color: "#c2185b", background: "#fce4ec", border: "1px solid #f8bbd9" }}>
              <HardDrive size={8} /> LOCAL
            </span>
          )}
          {!isLocal && doc.path?.startsWith("/api/uploads/") && (
            <span className="inline-flex items-center gap-1 text-[9px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 px-1.5 py-0.5 rounded-full flex-shrink-0">
              <Cloud size={8} /> SERVEUR
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          {doc.description && <span className="text-xs truncate" style={{ color: "#9e7a8a" }}>{doc.description}</span>}
          {isLocal && (doc as LocalDoc).fileSize > 0 && (
            <span className="text-[10px] flex-shrink-0" style={{ color: "#9e7a8a" }}>{formatFileSize((doc as LocalDoc).fileSize)}</span>
          )}
        </div>
      </div>
      <span className="text-xs flex-shrink-0 hidden sm:block" style={{ color: "#9e7a8a" }}>{doc.date}</span>
      <div className="flex gap-1.5 flex-shrink-0 opacity-70 group-hover:opacity-100 transition-opacity">
        {isLocal ? (
          <>
            <button onClick={() => onView(doc)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors"
              style={{ background: "#fce4ec", color: "#c2185b", border: "1px solid #f8bbd9" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#c2185b"; e.currentTarget.style.color = "white"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#fce4ec"; e.currentTarget.style.color = "#c2185b"; }}
            >
              <Eye size={11} /> Voir
            </button>
            <button onClick={() => downloadDoc(doc)}
              className="inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-green-50 text-green-700 hover:bg-green-600 hover:text-white border border-green-200 transition-colors">
              <Download size={11} />
            </button>
            {isAdmin && (
              <button
                onClick={() => onPublish(doc as LocalDoc)}
                disabled={isPublishing}
                title="Publier sur le serveur"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white border border-indigo-200 transition-colors disabled:opacity-60"
              >
                {isPublishing
                  ? <span className="w-3 h-3 border-2 border-indigo-300 border-t-indigo-700 rounded-full animate-spin" />
                  : <Cloud size={11} />}
              </button>
            )}
            <button
              onClick={() => { if (confirm(`Supprimer "${doc.name}" du stockage local ?`)) onDeleteLocal((doc as LocalDoc).id); }}
              className="inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 transition-colors">
              <X size={11} />
            </button>
          </>
        ) : (
          <>
            <button onClick={() => onView(doc)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors"
              style={{ background: "#fce4ec", color: "#c2185b", border: "1px solid #f8bbd9" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#c2185b"; e.currentTarget.style.color = "white"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#fce4ec"; e.currentTarget.style.color = "#c2185b"; }}
            >
              <Eye size={11} /> Voir
            </button>
            <button onClick={() => downloadDoc(doc)}
              className="inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-green-50 text-green-700 hover:bg-green-600 hover:text-white border border-green-200 transition-colors">
              <Download size={11} />
            </button>
            {isAdmin && (
              <>
                <button onClick={() => onEdit(doc as Doc)}
                  className="inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-50 text-slate-600 hover:bg-slate-600 hover:text-white border border-slate-200 transition-colors">
                  <Pencil size={11} />
                </button>
                <button onClick={() => onDeleteApi(doc as Doc)}
                  className="inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 transition-colors">
                  <Trash2 size={11} />
                </button>
              </>
            )}
          </>
        )}
      </div>
    </li>
  );
}

export default function Documents() {
  const { docs, isLoading, deleteDoc, uploadDoc } = useDocuments();
  const { localDocs, deleteLocalDoc } = useLocalDocs();
  const { isAdmin } = useAuth();

  const search_ = useSearch();
  const [filter, setFilter] = useState(() => {
    const params = new URLSearchParams(search_);
    const cat = params.get("cat") ?? "all";
    return Object.keys(CAT_META).includes(cat) ? cat : "all";
  });
  const [search, setSearch] = useState("");
  const [openCats, setOpenCats] = useState<Record<string, boolean>>(() => {
    const params = new URLSearchParams(search_);
    const cat = params.get("cat");
    return cat && Object.keys(CAT_META).includes(cat) ? { [cat]: true } : {};
  });
  const [viewDoc, setViewDoc] = useState<UnifiedDoc | null>(null);
  const [editDoc, setEditDoc] = useState<Doc | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [formCat, setFormCat] = useState<string | undefined>();
  const [publishingId, setPublishingId] = useState<string | null>(null);
  const [publishedId, setPublishedId] = useState<string | null>(null);

  const toggleCat = (cat: string) => setOpenCats(prev => ({ ...prev, [cat]: !prev[cat] }));
  const catKeys = filter === "all" ? Object.keys(CAT_META) : [filter].filter(k => CAT_META[k]);

  const allDocs: UnifiedDoc[] = [...(localDocs as UnifiedDoc[]), ...(docs as UnifiedDoc[])];
  const totalCount = allDocs.length;

  const filteredDocs = (cat: string) =>
    allDocs.filter(d =>
      d.category === cat &&
      (search === "" ||
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        (d.description ?? "").toLowerCase().includes(search.toLowerCase()))
    );

  const handleDeleteApi = async (doc: Doc) => {
    if (!confirm(`Supprimer "${doc.name}" du serveur ? Cette action est irréversible.`)) return;
    await deleteDoc(doc.id);
  };

  const handlePublish = async (localDoc: LocalDoc) => {
    setPublishingId(localDoc.id);
    try {
      const res = await fetch(localDoc.fileData);
      const blob = await res.blob();
      const file = new File([blob], localDoc.fileName, { type: blob.type });
      const fd = new FormData();
      fd.append("file", file);
      fd.append("category", localDoc.category);
      fd.append("name", localDoc.name);
      fd.append("description", localDoc.description ?? "");
      fd.append("date", localDoc.date);
      fd.append("type", localDoc.type);
      await uploadDoc(fd);
      deleteLocalDoc(localDoc.id);
      setPublishedId(localDoc.id);
      setTimeout(() => setPublishedId(null), 3000);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Erreur lors de la publication.");
    } finally {
      setPublishingId(null);
    }
  };

  const handleAdd = (cat: string) => { setFormCat(cat); setEditDoc(null); setFormOpen(true); };
  const handleEdit = (doc: Doc) => { setEditDoc(doc); setFormCat(undefined); setFormOpen(true); };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="font-serif text-3xl font-bold mb-1" style={{ color: "#1a0a14" }}>✦ Mes Documents</h2>
          <p className="flex items-center gap-3" style={{ color: "#9e7a8a" }}>
            Ressources pédagogiques produites durant le stage
            {localDocs.length > 0 && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ color: "#c2185b", background: "#fce4ec", border: "1px solid #f8bbd9" }}>
                <HardDrive size={9} /> {localDocs.length} local{localDocs.length > 1 ? "aux" : ""}
              </span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold px-3 py-1 rounded-full text-white" style={{ background: "#c2185b" }}>{totalCount}</span>
          <span className="text-sm" style={{ color: "#9e7a8a" }}>document{totalCount > 1 ? "s" : ""}</span>
        </div>
      </div>

      {/* Success toast */}
      {publishedId && (
        <div className="flex items-center gap-3 rounded-xl px-5 py-3.5 mb-5 animate-slide-up" style={{ background: "#fce4ec", border: "1px solid #f8bbd9", borderLeft: "3px solid #c2185b" }}>
          <CheckCircle size={18} style={{ color: "#c2185b", flexShrink: 0 }} />
          <span className="text-sm font-medium" style={{ color: "#1a0a14" }}>Document publié sur le serveur avec succès — accessible via l'URL publique !</span>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
        {/* Search pill */}
        <div
          className="flex items-center gap-2 rounded-full px-4 py-2.5 flex-1 w-full sm:w-auto bg-white"
          style={{ border: "1px solid #f0d6e0", boxShadow: "0 2px 8px rgba(194,24,91,0.05)" }}
        >
          <Search size={15} style={{ color: "#c2185b", flexShrink: 0 }} />
          <input
            type="search" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher un document…"
            className="flex-1 text-sm outline-none bg-transparent"
            style={{ color: "#1a0a14" }}
            onFocus={e => e.currentTarget.parentElement!.style.borderColor = "#c2185b"}
            onBlur={e => e.currentTarget.parentElement!.style.borderColor = "#f0d6e0"}
          />
          {search && <button onClick={() => setSearch("")} style={{ color: "#9e7a8a" }} className="hover:text-rose-600 flex-shrink-0"><X size={13} /></button>}
        </div>
        {/* Filter pills */}
        <div className="flex flex-wrap gap-2">
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all hover:scale-105"
              style={filter === key ? {
                background: "linear-gradient(135deg, #c2185b, #e91e8c)",
                color: "white",
                boxShadow: "0 2px 8px rgba(194,24,91,0.3)",
              } : {
                background: "white",
                color: "#9e7a8a",
                border: "1px solid #f0d6e0",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Add button */}
      {isAdmin && (
        <div className="flex justify-end mb-5">
          <button
            onClick={() => { setFormCat(undefined); setEditDoc(null); setFormOpen(true); }}
            className="inline-flex items-center gap-2 px-4 py-2 text-white text-sm font-semibold rounded-xl transition-all hover:scale-105 shadow-sm"
            style={{ background: "linear-gradient(135deg, #c2185b, #e91e8c)" }}
          >
            <Plus size={14} /> Ajouter un document
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center py-16"><Loader2 size={32} className="animate-spin" style={{ color: "#c2185b" }} /></div>
      ) : (
        <div className="flex flex-col gap-4">
          {catKeys.map(cat => {
            const meta = CAT_META[cat];
            const catDocs = filteredDocs(cat);
            const localCount = catDocs.filter(d => (d as LocalDoc).isLocal).length;
            const serverCount = catDocs.filter(d => !(d as LocalDoc).isLocal && (d as Doc).path?.startsWith("/api/uploads/")).length;
            const isOpen = openCats[cat] ?? (filter !== "all" || search !== "");

            return (
              <div
                key={cat}
                className="bg-white rounded-2xl overflow-hidden transition-shadow hover:shadow-md"
                style={{
                  border: "1px solid #f0d6e0",
                  boxShadow: "0 4px 20px rgba(194,24,91,0.05)",
                }}
              >
                <div
                  className="flex items-center gap-3.5 px-5 py-4 cursor-pointer transition-colors select-none"
                  onClick={() => toggleCat(cat)}
                  style={{}}
                  onMouseEnter={e => (e.currentTarget.style.background = "#fff8fa")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 relative"
                    style={{ background: "#fce4ec" }}
                  >
                    {meta.icon}
                    {catDocs.length > 0 && (
                      <span
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-[9px] font-bold flex items-center justify-center text-white"
                        style={{ background: "#c2185b" }}
                      >
                        {catDocs.length}
                      </span>
                    )}
                  </div>
                  <span className="flex-1 font-semibold text-sm" style={{ color: "#1a0a14" }}>{meta.label}</span>
                  <div className="flex items-center gap-2">
                    {localCount > 0 && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ color: "#c2185b", background: "#fce4ec", border: "1px solid #f8bbd9" }}>
                        <HardDrive size={9} /> {localCount}
                      </span>
                    )}
                    {serverCount > 0 && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200">
                        <Cloud size={9} /> {serverCount}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-medium" style={{ color: "#9e7a8a" }}>{catDocs.length} fichier{catDocs.length !== 1 ? "s" : ""}</span>
                  {isAdmin && (
                    <button
                      onClick={e => { e.stopPropagation(); handleAdd(cat); }}
                      className="inline-flex items-center gap-1 px-3 py-1 text-white text-xs font-bold rounded-lg transition-all hover:scale-105"
                      style={{ background: "linear-gradient(135deg, #c2185b, #e91e8c)" }}
                    >
                      <Plus size={11} /> Ajouter
                    </button>
                  )}
                  <ChevronDown size={16} className={cn("transition-transform flex-shrink-0", isOpen && "rotate-180")} style={{ color: "#9e7a8a" }} />
                </div>

                {isOpen && (
                  <div style={{ borderTop: "1px solid #f0d6e0" }}>
                    {catDocs.length === 0 ? (
                      <div className="flex items-center gap-3 px-5 py-6 text-sm italic" style={{ color: "#9e7a8a" }}>
                        <Folder size={16} style={{ color: "#f8bbd9" }} />
                        Aucun document dans cette catégorie.
                        <button
                          onClick={() => { setFormCat(cat); setEditDoc(null); setFormOpen(true); }}
                          className="text-xs font-semibold not-italic hover:underline ml-auto"
                          style={{ color: "#c2185b" }}
                        >
                          + Ajouter
                        </button>
                      </div>
                    ) : (
                      <ul>
                        {catDocs.map(doc => (
                          <DocRow
                            key={(doc as LocalDoc).isLocal ? (doc as LocalDoc).id : String((doc as Doc).id)}
                            doc={doc}
                            isAdmin={isAdmin}
                            onView={d => setViewDoc(d)}
                            onEdit={handleEdit}
                            onDeleteLocal={deleteLocalDoc}
                            onDeleteApi={handleDeleteApi}
                            onPublish={handlePublish}
                            publishingId={publishingId}
                          />
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <DocViewerModal doc={viewDoc} onClose={() => setViewDoc(null)} />
      <DocFormModal
        open={formOpen}
        doc={editDoc}
        defaultCategory={formCat}
        onClose={() => { setFormOpen(false); setEditDoc(null); setFormCat(undefined); }}
      />
    </div>
  );
}
