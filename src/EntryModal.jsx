import { useState, useRef } from "react";
import "./entrymodal.css";

export default function EntryModal({ entry, onSave, onClose }) {
  const [title, setTitle] = useState(entry?.title || "");
  const [location, setLocation] = useState(entry?.location || "");
  const [date, setDate] = useState(entry?.date || new Date().toISOString().split("T")[0]);
  const [body, setBody] = useState(entry?.body || "");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState(entry?.tags || []);
  const [images, setImages] = useState(entry?.images || []);
  const [expense, setExpense] = useState(entry?.expense || "");
  const fileRef = useRef();

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => setImages((prev) => [...prev, ev.target.result]);
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (i) => setImages(images.filter((_, idx) => idx !== i));

  const addTag = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      const tag = tagInput.trim().toLowerCase();
      if (!tags.includes(tag)) setTags([...tags, tag]);
      setTagInput("");
    }
  };

  const removeTag = (t) => setTags(tags.filter((x) => x !== t));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      ...(entry || {}),
      title: title.trim(),
      location: location.trim(),
      date,
      body: body.trim(),
      tags,
      images,
      expense: Number(expense) || 0,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{entry ? "Edit entry ✏️" : "New entry ✈️"}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="modal-row">
            <div className="modal-field flex-2">
              <label>Title *</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="A rainy afternoon in Lisbon" required />
            </div>
            <div className="modal-field">
              <label>Date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>

          <div className="modal-row">
            <div className="modal-field flex-2">
              <label>Location 📍</label>
              <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, Country" />
            </div>
            <div className="modal-field">
              <label>Total Spent 💸</label>
              <div className="input-with-prefix">
                <span className="input-prefix">₹</span>
                <input type="number" value={expense} onChange={(e) => setExpense(e.target.value)} placeholder="0" min="0" />
              </div>
            </div>
          </div>

          <div className="modal-field">
            <label>Your story 📝</label>
            <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Write about this moment — what you saw, felt, tasted..." rows={5} />
          </div>

          <div className="modal-field">
            <label>Tags 🏷️ <span className="label-hint">(press Enter to add)</span></label>
            <input type="text" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={addTag} placeholder="e.g. adventure, food, solo" />
            {tags.length > 0 && (
              <div className="modal-tags">
                {tags.map((t) => (
                  <span key={t} className="modal-tag">
                    {t}<button type="button" onClick={() => removeTag(t)}>✕</button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="modal-field">
            <label>Photos 📸</label>
            <div className="image-drop" onClick={() => fileRef.current.click()}>
              <span className="image-drop-icon">🖼</span>
              <span>Upload photos</span>
              <span className="image-drop-hint">click to browse</span>
              <input ref={fileRef} type="file" accept="image/*" multiple style={{ display: "none" }} onChange={handleImageUpload} />
            </div>
            {images.length > 0 && (
              <div className="image-previews">
                {images.map((img, i) => (
                  <div key={i} className="image-preview-wrap">
                    <img src={img} alt="" className="image-preview" />
                    <button type="button" className="image-remove" onClick={() => removeImage(i)}>✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="modal-actions">
            <button type="button" className="modal-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="modal-save">{entry ? "Save changes" : "Add to diary ✨"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
