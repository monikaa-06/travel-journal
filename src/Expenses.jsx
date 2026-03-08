import { useState } from "react";
import "./expenses.css";

export default function Expenses({ entries, onSave }) {
  const [editId, setEditId] = useState(null);
  const [editVal, setEditVal] = useState("");

  const tripsWithExpense = entries.map((e) => ({
    ...e,
    expense: Number(e.expense) || 0,
  }));

  const total = tripsWithExpense.reduce((s, e) => s + e.expense, 0);
  const sorted = [...tripsWithExpense].sort((a, b) => b.expense - a.expense);

  const startEdit = (entry) => {
    setEditId(entry.id);
    setEditVal(entry.expense > 0 ? String(entry.expense) : "");
  };

  const saveEdit = (entry) => {
    const updated = entries.map((e) =>
      e.id === entry.id ? { ...e, expense: Number(editVal) || 0 } : e
    );
    onSave(updated);
    setEditId(null);
    setEditVal("");
  };

  const maxExpense = Math.max(...tripsWithExpense.map((e) => e.expense), 1);

  // Color palette for bars
  const barColors = [
    "#b39ddb", "#90caf9", "#a5d6a7", "#ffcc80", "#f48fb1",
    "#80deea", "#ce93d8", "#ef9a9a", "#80cbc4", "#ffe082"
  ];

  return (
    <div className="expenses-page">
      <div className="expenses-hero">
        <div>
          <h2 className="expenses-title">💸 Expense Tracker</h2>
          <p className="expenses-sub">Track how much you've spent on each trip</p>
        </div>
        <div className="total-pill">
          Total: ₹{total.toLocaleString()}
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="expenses-empty">
          <div className="empty-icon">🏷️</div>
          <p>Add some diary entries first, then log your expenses here!</p>
        </div>
      ) : (
        <div className="expenses-body">
          {/* Summary chart */}
          {tripsWithExpense.some(e => e.expense > 0) && (
            <div className="expense-chart-section">
              <h3 className="section-label">Spending Overview</h3>
              <div className="bar-chart">
                {sorted.filter(e => e.expense > 0).map((e, i) => (
                  <div key={e.id} className="bar-row">
                    <div className="bar-label">
                      <span className="bar-trip">{e.title}</span>
                      {e.location && <span className="bar-loc">📍 {e.location}</span>}
                    </div>
                    <div className="bar-track">
                      <div
                        className="bar-fill"
                        style={{
                          width: `${(e.expense / maxExpense) * 100}%`,
                          background: barColors[i % barColors.length],
                        }}
                      />
                    </div>
                    <span className="bar-amount">₹{e.expense.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Per-trip table */}
          <div className="expense-table-section">
            <h3 className="section-label">All Trips</h3>
            <div className="expense-table">
              {sorted.map((entry, i) => (
                <div key={entry.id} className="expense-row">
                  <div className="expense-trip-info">
                    <div className="expense-color-dot" style={{ background: barColors[i % barColors.length] }} />
                    <div>
                      <p className="expense-trip-title">{entry.title}</p>
                      <p className="expense-trip-meta">
                        {entry.location && `📍 ${entry.location}`}
                        {entry.date && ` · ${new Date(entry.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}`}
                      </p>
                    </div>
                  </div>
                  <div className="expense-amount-col">
                    {editId === entry.id ? (
                      <div className="expense-edit">
                        <span className="currency">₹</span>
                        <input
                          type="number"
                          value={editVal}
                          onChange={(e) => setEditVal(e.target.value)}
                          placeholder="0"
                          autoFocus
                          onKeyDown={(e) => e.key === "Enter" && saveEdit(entry)}
                        />
                        <button className="save-btn" onClick={() => saveEdit(entry)}>✓</button>
                        <button className="cancel-btn" onClick={() => setEditId(null)}>✕</button>
                      </div>
                    ) : (
                      <div className="expense-display">
                        <span className="expense-value">
                          {entry.expense > 0 ? `₹${entry.expense.toLocaleString()}` : <span className="no-expense">—</span>}
                        </span>
                        <button className="edit-expense-btn" onClick={() => startEdit(entry)}>
                          {entry.expense > 0 ? "Edit" : "+ Add"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
