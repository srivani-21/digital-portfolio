import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyPortfolio } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

const Chip = ({ children }) => (
  <span style={{ background: "var(--bg3)", border: "1px solid var(--border)",
    borderRadius: "100px", padding: "4px 14px", fontSize: "13px",
    color: "var(--accent)", fontWeight: 500 }}>
    {children}
  </span>
);

const LEVEL_WIDTH = { Beginner: 25, Intermediate: 50, Advanced: 75, Expert: 100 };

export default function PortfolioPreview() {
  const { user }                      = useAuth();
  const [portfolio, setPortfolio]     = useState(null);
  const [loading, setLoading]         = useState(true);

  useEffect(() => {
    getMyPortfolio()
      .then((res) => setPortfolio(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  if (!portfolio) return (
    <div className="container" style={{ textAlign: "center", padding: "80px 0" }}>
      <p style={{ color: "var(--muted)" }}>No portfolio found.</p>
      <Link to="/portfolio/edit" className="btn btn-primary" style={{ marginTop: "16px" }}>
        Create Portfolio
      </Link>
    </div>
  );

  const pi = portfolio.personalInfo || {};

  return (
    <div className="container fade-up" style={{ maxWidth: 860 }}>
      {/* Preview banner */}
      <div style={{ background: "rgba(108,99,255,0.12)", border: "1px solid rgba(108,99,255,0.3)",
        borderRadius: "var(--radius)", padding: "12px 20px", marginBottom: "28px",
        display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: "14px", color: "var(--accent)" }}>
          👁 Preview Mode — This is how your portfolio looks publicly
        </span>
        <Link to="/portfolio/edit" className="btn btn-outline" style={{ fontSize: "13px" }}>
          Edit Portfolio
        </Link>
      </div>

      {/* Hero */}
      <div className="card" style={{ marginBottom: "24px",
        background: "linear-gradient(135deg, var(--bg2) 0%, rgba(108,99,255,0.08) 100%)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
          <div>
            <h1 style={{ fontFamily: "var(--font-head)", fontSize: "36px", fontWeight: 800,
              marginBottom: "6px" }}>
              {user?.name}
            </h1>
            {pi.location && (
              <p style={{ color: "var(--muted)", marginBottom: "12px" }}>📍 {pi.location}</p>
            )}
            {pi.bio && <p style={{ maxWidth: "520px", lineHeight: 1.7 }}>{pi.bio}</p>}
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", flexWrap: "wrap" }}>
            {pi.github   && <a href={pi.github}   target="_blank" rel="noreferrer" className="btn btn-outline">GitHub</a>}
            {pi.linkedin && <a href={pi.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">LinkedIn</a>}
            {pi.website  && <a href={pi.website}  target="_blank" rel="noreferrer" className="btn btn-primary">Website ↗</a>}
          </div>
        </div>
      </div>

      {/* Skills */}
      {portfolio.skills?.length > 0 && (
        <div className="card" style={{ marginBottom: "24px" }}>
          <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "20px",
            marginBottom: "20px" }}>⚡ Skills</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {portfolio.skills.map((s, i) => (
              <div key={i}>
                <div className="flex-between" style={{ marginBottom: "6px" }}>
                  <span style={{ fontWeight: 500 }}>{s.name}</span>
                  <span style={{ fontSize: "12px", color: "var(--muted)" }}>{s.level}</span>
                </div>
                <div style={{ height: "6px", background: "var(--bg3)", borderRadius: "3px" }}>
                  <div style={{ height: "100%", borderRadius: "3px", background: "var(--accent)",
                    width: `${LEVEL_WIDTH[s.level] || 50}%`, transition: "width 0.5s ease" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {portfolio.projects?.length > 0 && (
        <div className="card" style={{ marginBottom: "24px" }}>
          <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "20px",
            marginBottom: "20px" }}>🗂 Projects</h2>
          <div style={{ display: "grid", gap: "16px" }}>
            {portfolio.projects.map((p, i) => (
              <div key={i} style={{ background: "var(--bg3)", borderRadius: "var(--radius)",
                padding: "20px", border: "1px solid var(--border)" }}>
                <div className="flex-between" style={{ marginBottom: "10px", flexWrap: "wrap", gap: "8px" }}>
                  <h3 style={{ fontFamily: "var(--font-head)", fontWeight: 700 }}>{p.name}</h3>
                  <div style={{ display: "flex", gap: "8px" }}>
                    {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer"
                      className="btn btn-ghost" style={{ fontSize: "12px", padding: "6px 12px" }}>GitHub</a>}
                    {p.liveUrl   && <a href={p.liveUrl}   target="_blank" rel="noreferrer"
                      className="btn btn-outline" style={{ fontSize: "12px", padding: "6px 12px" }}>Live ↗</a>}
                  </div>
                </div>
                {p.description && <p style={{ color: "var(--muted)", fontSize: "14px", marginBottom: "12px" }}>{p.description}</p>}
                {p.tech && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {p.tech.split(",").map((t) => <Chip key={t}>{t.trim()}</Chip>)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Achievements */}
      {portfolio.achievements?.length > 0 && (
        <div className="card" style={{ marginBottom: "24px" }}>
          <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "20px",
            marginBottom: "20px" }}>🏆 Achievements</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {portfolio.achievements.map((a, i) => (
              <div key={i} className="flex-between" style={{ padding: "12px 16px",
                background: "var(--bg3)", borderRadius: "var(--radius)",
                border: "1px solid var(--border)" }}>
                <span style={{ fontWeight: 500 }}>🏅 {a.title}</span>
                {a.year && <span style={{ color: "var(--muted)", fontSize: "13px" }}>{a.year}</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {portfolio.experience?.length > 0 && (
        <div className="card" style={{ marginBottom: "24px" }}>
          <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "20px",
            marginBottom: "20px" }}>💼 Experience</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {portfolio.experience.map((ex, i) => (
              <div key={i} style={{ paddingLeft: "16px", borderLeft: "2px solid var(--accent)" }}>
                <div className="flex-between" style={{ flexWrap: "wrap", gap: "6px", marginBottom: "4px" }}>
                  <h3 style={{ fontFamily: "var(--font-head)", fontWeight: 700 }}>{ex.role}</h3>
                  {ex.duration && <span style={{ fontSize: "13px", color: "var(--muted)" }}>{ex.duration}</span>}
                </div>
                {ex.company && <p style={{ color: "var(--accent)", fontSize: "14px", marginBottom: "6px" }}>{ex.company}</p>}
                {ex.description && <p style={{ color: "var(--muted)", fontSize: "14px" }}>{ex.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}