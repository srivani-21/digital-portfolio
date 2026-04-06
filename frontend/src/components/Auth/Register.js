import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register, login } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
  const [form, setForm]   = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [busy, setBusy]   = useState(false);
  const { loginUser }     = useAuth();
  const navigate          = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match."); return;
    }
    setBusy(true); setError("");
    try {
      await register({ name: form.name, email: form.email, password: form.password });
      // Auto-login after register
      const res = await login({ email: form.email, password: form.password });
      loginUser(res.data.access_token, res.data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed.");
    } finally { setBusy(false); }
  };

  return (
    <div style={{ minHeight: "80vh", display: "flex", alignItems: "center",
      justifyContent: "center", padding: "24px" }}>
      <div style={{ width: "100%", maxWidth: "440px" }} className="fade-up">
        <div className="card">
          <h1 style={{ fontFamily: "var(--font-head)", fontSize: "28px",
            fontWeight: 800, marginBottom: "6px" }}>Create account</h1>
          <p style={{ color: "var(--muted)", marginBottom: "32px", fontSize: "14px" }}>
            Start building your digital portfolio today
          </p>

          {error && (
            <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid var(--error)",
              borderRadius: "var(--radius)", padding: "12px 16px", marginBottom: "20px",
              color: "var(--error)", fontSize: "14px" }}>
              {error}
            </div>
          )}

          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input name="name" type="text" required className="form-input"
                placeholder="Jane Doe" value={form.name} onChange={handle} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input name="email" type="email" required className="form-input"
                placeholder="jane@example.com" value={form.email} onChange={handle} />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input name="password" type="password" required className="form-input"
                placeholder="Min 6 characters" minLength={6} value={form.password} onChange={handle} />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input name="confirmPassword" type="password" required className="form-input"
                placeholder="Repeat password" value={form.confirmPassword} onChange={handle} />
            </div>
            <button type="submit" className="btn btn-primary" disabled={busy}
              style={{ width: "100%", justifyContent: "center", marginTop: "8px" }}>
              {busy ? "Creating account…" : "Create Account"}
            </button>
          </form>

          <p style={{ marginTop: "24px", textAlign: "center", fontSize: "14px", color: "var(--muted)" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "var(--accent)", fontWeight: 600 }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}