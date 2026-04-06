import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyPortfolio, submitPortfolio } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

const STATUS_INFO = {
  draft:    { label: "Draft",     cls: "badge-draft",    tip: "Your portfolio is not submitted yet." },
  pending:  { label: "Pending",   cls: "badge-pending",  tip: "Under admin review." },
  approved: { label: "Approved",  cls: "badge-approved", tip: "Published in the gallery!" },
  rejected: { label: "Rejected",  cls: "badge-rejected", tip: "See admin feedback below." },
};

export default function Dashboard() {
  const { user }              = useAuth();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading]     = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg]             = useState("");

  const fetchPortfolio = async () => {
    try {
      const res = await getMyPortfolio();
      setPortfolio(res.data);
    } catch {
      setPortfolio(null);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchPortfolio(); }, []);

  const handleSubmit = async () => {
    setSubmitting(true); setMsg("");
    try {
      await submitPortfolio();
      setMsg("✓ Submitted for review!");
      fetchPortfolio();
    } catch (err) {
      setMsg(err.response?.data?.detail || "Submit failed.");
    } finally { setSubmitting(false); }
  };

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  const status = portfolio?.status || "draft";
  const info   = STATUS_INFO[status] || STATUS_INFO.draft;

  return (
    <div className="container fade-up" style={{ maxWidth: 800 }}>
      {/* Header */}
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ fontFamily: "var(--font-head)", fontSize: "32px", fontWeight: 800 }}>
          Hey, {user?.name} 👋
        </h1>
        <p style={{ color: "var(--muted)", marginTop: "6px" }}>
          Manage and publish your digital portfolio
        </p>
      </div>

      {/* Status card */}
      <div className="card" style={{ marginBottom: "24px" }}>
        <div className="flex-between" style={{ flexWrap: "wrap", gap: "16px" }}>
          <div>
            <p style={{ fontSize: "12px", color: "var(--muted)", textTransform: "uppercase",
              letterSpacing: "0.05em", marginBottom: "8px" }}>Portfolio Status</p>
            <span className={`badge ${info.cls}`} style={{ fontSize: "14px", padding: "5px 14px" }}>
              {info.label}
            </span>
            <p style={{ color: "var(--muted)", fontSize: "13px", marginTop: "8px" }}>{info.tip}</p>
            {portfolio?.reject_reason && (
              <div style={{ marginTop: "12px", padding: "12px 16px",
                background: "rgba(239,68,68,0.08)", borderRadius: "var(--radius)",
                border: "1px solid rgba(239,68,68,0.2)" }}>
                <p style={{ fontSize: "13px", color: "var(--error)" }}>
                  <strong>Reason:</strong> {portfolio.reject_reason}
                </p>
              </div>
            )}
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <Link to="/portfolio/edit" className="btn btn-outline">
              {portfolio ? "✏️ Edit Portfolio" : "➕ Create Portfolio"}
            </Link>
            {portfolio && <Link to="/portfolio/preview" className="btn btn-ghost">👁 Preview</Link>}
            {portfolio && (status === "draft" || status === "rejected") && (
              <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
                {submitting ? "Submitting…" : "🚀 Submit for Review"}
              </button>
            )}
          </div>
        </div>
        {msg && <p style={{ marginTop: "16px", color: "var(--success)", fontSize: "14px" }}>{msg}</p>}
      </div>

      {/* Portfolio summary */}
      {portfolio ? (
        <div className="card">
          <h2 style={{ fontFamily: "var(--font-head)", fontSize: "20px", fontWeight: 700,
            marginBottom: "20px" }}>
            Portfolio Summary
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "16px" }}>
            {[
              { label: "Skills",       count: portfolio.skills?.length || 0,       icon: "⚡" },
              { label: "Projects",     count: portfolio.projects?.length || 0,     icon: "🗂" },
              { label: "Achievements", count: portfolio.achievements?.length || 0, icon: "🏆" },
              { label: "Experience",   count: portfolio.experience?.length || 0,   icon: "💼" },
            ].map((s) => (
              <div key={s.label} style={{ background: "var(--bg3)", borderRadius: "var(--radius)",
                padding: "16px", textAlign: "center" }}>
                <div style={{ fontSize: "28px", marginBottom: "6px" }}>{s.icon}</div>
                <div style={{ fontFamily: "var(--font-head)", fontSize: "24px", fontWeight: 700 }}>
                  {s.count}
                </div>
                <div style={{ color: "var(--muted)", fontSize: "13px" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="card" style={{ textAlign: "center", padding: "48px" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>📄</div>
          <h2 style={{ fontFamily: "var(--font-head)", fontSize: "22px", fontWeight: 700,
            marginBottom: "8px" }}>No portfolio yet</h2>
          <p style={{ color: "var(--muted)", marginBottom: "24px" }}>
            Create your first portfolio to get started.
          </p>
          <Link to="/portfolio/edit" className="btn btn-primary">Create Portfolio</Link>
        </div>
      )}
    </div>
  );
}