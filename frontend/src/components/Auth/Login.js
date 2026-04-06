import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

const styles = {
  page: {
    minHeight: "80vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
  },
  box: {
    width: "100%",
    maxWidth: "420px",
  },
  heading: {
    fontFamily: "var(--font-head)",
    fontSize: "28px",
    fontWeight: 800,
    marginBottom: "6px",
  },
  sub: { color: "var(--muted)", marginBottom: "32px", fontSize: "14px" },
  grid: { display: "flex", flexDirection: "column", gap: "18px" },
  footer: { marginTop: "24px", textAlign: "center", fontSize: "14px", color: "var(--muted)" },
};

export default function Login() {
  const [form, setForm]   = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy]   = useState(false);
  const { loginUser }     = useAuth();
  const navigate          = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError("");
    try {
      const res = await login(form);
      loginUser(res.data.access_token, res.data.user);
      navigate(res.data.user.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err.response?.data?.detail || "Login failed. Check credentials.");
    } finally { setBusy(false); }
  };

  return (
    <div style={styles.page}>
      <div style={styles.box} className="fade-up">
        <div className="card">
          <h1 style={styles.heading}>Welcome back</h1>
          <p style={styles.sub}>Sign in to manage your portfolio</p>

          {error && (
            <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid var(--error)",
              borderRadius: "var(--radius)", padding: "12px 16px", marginBottom: "20px",
              color: "var(--error)", fontSize: "14px" }}>
              {error}
            </div>
          )}

          <form onSubmit={submit} style={styles.grid}>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input name="email" type="email" required className="form-input"
                placeholder="you@example.com" value={form.email} onChange={handle} />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input name="password" type="password" required className="form-input"
                placeholder="••••••••" value={form.password} onChange={handle} />
            </div>
            <button type="submit" className="btn btn-primary" disabled={busy}
              style={{ width: "100%", justifyContent: "center", marginTop: "8px" }}>
              {busy ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <p style={styles.footer}>
            No account?{" "}
            <Link to="/register" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}