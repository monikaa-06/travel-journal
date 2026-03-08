import { useState } from "react";
import "./gallery.css";

export default function Gallery({ entries }) {
  const [lightbox, setLightbox] = useState(null); // { img, title, location }

  const allPhotos = entries.flatMap((entry) =>
    (entry.images || []).map((img) => ({
      img,
      title: entry.title,
      location: entry.location,
      date: entry.date || entry.createdAt,
    }))
  );

  return (
    <div className="gallery-page">
      <div className="gallery-hero">
        <h2 className="gallery-title">📸 Your Gallery</h2>
        <p className="gallery-sub">{allPhotos.length} photo{allPhotos.length !== 1 ? "s" : ""} from {entries.filter(e => (e.images||[]).length > 0).length} trips</p>
      </div>

      {allPhotos.length === 0 ? (
        <div className="gallery-empty">
          <div className="empty-icon">🌅</div>
          <p>No photos yet. Add images to your diary entries!</p>
        </div>
      ) : (
        <div className="gallery-grid">
          {allPhotos.map((p, i) => (
            <div key={i} className="gallery-item" onClick={() => setLightbox(p)}>
              <img src={p.img} alt={p.title} className="gallery-img" />
              <div className="gallery-overlay">
                <p className="gallery-item-title">{p.title}</p>
                {p.location && <p className="gallery-item-loc">📍 {p.location}</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {lightbox && (
        <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
          <div className="lightbox" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
            <img src={lightbox.img} alt="" className="lightbox-img" />
            <div className="lightbox-info">
              <p className="lightbox-title">{lightbox.title}</p>
              {lightbox.location && <p className="lightbox-loc">📍 {lightbox.location}</p>}
              <p className="lightbox-date">
                {new Date(lightbox.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
