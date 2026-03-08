import { useState, useEffect } from "react";
import EntryModal from "./EntryModal";
import EntryCard from "./EntryCard";
import Gallery from "./Gallery";
import Expenses from "./Expenses";
import "./dashboard.css";

export default function Dashboard({ user, onLogout }) {
  const [entries, setEntries] = useState([]);
  const [page, setPage] = useState("home"); // home | gallery | expenses
  const [showModal, setShowModal] = useState(false);
  const [editEntry, setEditEntry] = useState(null);
  const [viewEntry, setViewEntry] = useState(null);
  const [filter, setFilter] = useState("all");

  const storageKey = `td_entries_${user.email}`;

  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored) setEntries(JSON.parse(stored));
  }, []);

  const saveEntries = (updated) => {
    setEntries(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  const handleSave = (entry) => {
    if (editEntry) {
      saveEntries(entries.map((e) => (e.id === entry.id ? entry : e)));
    } else {
      saveEntries([{ ...entry, id: Date.now().toString(), createdAt: new Date().toISOString() }, ...entries]);
    }
    setShowModal(false);
    setEditEntry(null);
  };

  const handleDelete = (id) => {
    if (confirm("Delete this entry?")) {
      saveEntries(entries.filter((e) => e.id !== id));
      setViewEntry(null);
    }
  };

  const handleEdit = (entry) => {
    setEditEntry(entry);
    setViewEntry(null);
    setShowModal(true);
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  };

  const tags = ["all", ...new Set(entries.flatMap((e) => e.tags || []))];
  const filtered = filter === "all" ? entries : entries.filter((e) => (e.tags || []).includes(filter));

  return (
    <div className="dash">
      {/* Header */}
      <header className="dash-header">
        <div className="dash-brand">✈ Travel Journal</div>
        <nav className="dash-nav">
          <button className={`nav-btn ${page === "home" ? "active" : ""}`} onClick={() => setPage("home")}>
            🏠 Home
          </button>
          <button className={`nav-btn add-nav-btn`} onClick={() => { setEditEntry(null); setShowModal(true); }}>
            + Add
          </button>
          <button className={`nav-btn ${page === "gallery" ? "active" : ""}`} onClick={() => setPage("gallery")}>
            🖼 Gallery
          </button>
          <button className={`nav-btn ${page === "expenses" ? "active" : ""}`} onClick={() => setPage("expenses")}>
            💸 Expenses
          </button>
        </nav>
        <div className="dash-user">
          <span className="dash-username">{user.name}</span>
          <button className="dash-logout" onClick={onLogout}>Sign out</button>
        </div>
      </header>

      {/* Pages */}
      {page === "home" && (
        <>
          {/* Hero */}
          <section className="dash-hero">
            <div className="dash-hero-text">
              <p className="dash-greeting">{greeting()}, {user.name.split(" ")[0]} 👋</p>
              <h1 className="dash-hero-title">
                {entries.length === 0
                  ? "Where have you been? 🌍"
                  : `${entries.length} ${entries.length === 1 ? "journey" : "journeys"} captured ✨`}
              </h1>
            </div>
            <div className="dash-hero-stats">
              <div className="stat-pill">📍 {new Set(entries.map(e => e.location).filter(Boolean)).size} places</div>
              <div className="stat-pill">🖼 {entries.flatMap(e => e.images || []).length} photos</div>
            </div>
          </section>

          {/* Filters */}
          {tags.length > 1 && (
            <div className="dash-filters">
              {tags.map((tag) => (
                <button key={tag} className={`filter-tag ${filter === tag ? "active" : ""}`} onClick={() => setFilter(tag)}>
                  {tag}
                </button>
              ))}
            </div>
          )}

          {/* Entries */}
          <main className="dash-entries">
            {filtered.length === 0 ? (
              <div className="dash-empty">
                <div className="empty-icon">🗺️</div>
                <p className="empty-serif">Your diary is waiting.</p>
                <p className="empty-body">Add your first travel memory — a place, a moment, a feeling.</p>
                <button className="dash-add-btn-sm" onClick={() => setShowModal(true)}>Begin writing ✍️</button>
              </div>
            ) : (
              <div className="entries-grid">
                {filtered.map((entry) => (
                  <EntryCard key={entry.id} entry={entry} onClick={() => setViewEntry(entry)} />
                ))}
              </div>
            )}
          </main>
        </>
      )}

      {page === "gallery" && <Gallery entries={entries} />}
      {page === "expenses" && <Expenses entries={entries} onSave={saveEntries} user={user} />}

      {/* Add/Edit Modal */}
      {showModal && (
        <EntryModal
          entry={editEntry}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditEntry(null); }}
        />
      )}

      {/* View Entry Modal */}
      {viewEntry && (
        <div className="view-overlay" onClick={() => setViewEntry(null)}>
          <div className="view-modal" onClick={(e) => e.stopPropagation()}>
            <button className="view-close" onClick={() => setViewEntry(null)}>✕</button>
            {viewEntry.images && viewEntry.images.length > 0 && (
              <div className="view-images">
                {viewEntry.images.map((img, i) => (
                  <img key={i} src={img} alt="" className="view-image" />
                ))}
              </div>
            )}
            <div className="view-content">
              <div className="view-meta">
                <span className="view-location">📍 {viewEntry.location}</span>
                <span className="view-date">
                  {new Date(viewEntry.date || viewEntry.createdAt).toLocaleDateString("en-US", {
                    weekday: "long", year: "numeric", month: "long", day: "numeric"
                  })}
                </span>
              </div>
              <h2 className="view-title">{viewEntry.title}</h2>
              {viewEntry.tags && viewEntry.tags.length > 0 && (
                <div className="view-tags">
                  {viewEntry.tags.map((t) => <span key={t} className="view-tag">{t}</span>)}
                </div>
              )}
              <p className="view-body">{viewEntry.body}</p>
              {viewEntry.expense > 0 && (
                <p className="view-expense">💸 ₹{Number(viewEntry.expense).toLocaleString()} spent on this trip</p>
              )}
              <div className="view-actions">
                <button className="view-edit-btn" onClick={() => handleEdit(viewEntry)}>Edit</button>
                <button className="view-delete-btn" onClick={() => handleDelete(viewEntry.id)}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
