import "./entrycard.css";

export default function EntryCard({ entry, onClick }) {
  const hasImage = entry.images && entry.images.length > 0;

  return (
    <article className="entry-card" onClick={onClick}>
      {hasImage && (
        <div className="entry-card-img-wrap">
          <img src={entry.images[0]} alt="" className="entry-card-img" />
        </div>
      )}
      <div className="entry-card-body">
        <div className="entry-card-meta">
          {entry.location && <span className="entry-card-location">{entry.location}</span>}
          <span className="entry-card-date">
            {new Date(entry.date || entry.createdAt).toLocaleDateString("en-US", {
              month: "short", day: "numeric", year: "numeric"
            })}
          </span>
        </div>
        <h3 className="entry-card-title">{entry.title}</h3>
        {entry.body && (
          <p className="entry-card-preview">
            {entry.body.slice(0, 120)}{entry.body.length > 120 ? "…" : ""}
          </p>
        )}
        {entry.tags && entry.tags.length > 0 && (
          <div className="entry-card-tags">
            {entry.tags.map((t) => <span key={t} className="entry-card-tag">{t}</span>)}
          </div>
        )}
      </div>
    </article>
  );
}
