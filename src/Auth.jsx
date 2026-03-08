import { useState } from "react";
import "./auth.css";

export default function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const getUsers = () => JSON.parse(localStorage.getItem("td_users") || "{}");
  const saveUsers = (users) => localStorage.setItem("td_users", JSON.stringify(users));

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    const users = getUsers();

    if (mode === "register") {
      if (users[email]) { setError("An account with this email already exists."); return; }
      if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
      users[email] = { name: name || email.split("@")[0], password, email };
      saveUsers(users);
      onLogin({ email, name: users[email].name });
    } else {
      if (!users[email] || users[email].password !== password) {
        setError("Invalid email or password."); return;
      }
      onLogin({ email, name: users[email].name });
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <span className="auth-brand-serif">✈ Travel Journal</span>
      </div>

      <div className="auth-container">
        <div className="auth-header">
          <h1 className="auth-title">
            {mode === "login" ? "Welcome back 🌍" : "Start your journey ✨"}
          </h1>
          <p className="auth-subtitle">
            {mode === "login"
              ? "Sign in to continue your journey."
              : "Create your account to start capturing memories."}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="auth-field">
              <label>Your name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Sakshi" required />
            </div>
          )}
          <div className="auth-field">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
          </div>
          <div className="auth-field">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
          </div>
          {error && <p className="auth-error">{error}</p>}
          <button className="auth-btn" type="submit">
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <div className="auth-switch">
          {mode === "login" ? (
            <>New here? <button onClick={() => { setMode("register"); setError(""); }}>Create an account</button></>
          ) : (
            <>Already have an account? <button onClick={() => { setMode("login"); setError(""); }}>Sign in</button></>
          )}
        </div>
      </div>

      <div className="auth-footer">Every journey deserves to be remembered 🌸</div>
    </div>
  );
}
