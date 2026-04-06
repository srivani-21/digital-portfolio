import React, { useEffect, useState } from "react";
import { getApprovedPortfolios } from "../../utils/api";

const LEVEL_WIDTH = { Beginner: 25, Intermediate: 50, Advanced: 75, Expert: 100 };

function PortfolioCard({ p }) {
  const [open, setOpen] = useState(false);
  const pi = p.personalInfo || {};

  return (
    <div className="card" style={{ transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "pointer" }} onClick={() => setOpen(!open)}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>

      {/* Header */}
      <div style={{ display: "flex", gap: "14px", alignItems: "center", marginBottom: "14px" }}>
        <div style={{ width: 50, height: 50, borderRadius: "50%",
          background: `hsl(${p.userName?.charCodeAt(0) * 7 % 360}, 60%, 45%)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "var(--font-head)", fontWeight: 800, fontSize: "20px", color: "#fff", flexShrink: 0 }}>
          {p.userName?.[0]?.toUpperCase()}
        </div>
        <div>
          <h3 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "18px" }}>
            {p.userName}
          </h3>
          {pi.location && <p style={{ color: "var(--muted)", fontSize: "13px" }}>📍 {pi.location}</p>}
        </div>
      </div>

      {pi.bio && (
        <p style={{ color: "var(--muted)", fontSize: "14px", marginBottom: "14px", lineHeight: 1.6,
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {pi.bio}
        </p>
      )}

      {/* Skills preview */}
      {p.skills?.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "14px" }}>
          {p.skills.slice(0, 5).map((s, i) => (
            <span key={i} style={{ background: "rgba(108,99,255,0.1)", border: "1px solid rgba(108,99,255,0.2)",
              borderRadius: "100px", padding: "3px 10px", fontSize: "12px", color: "var(--accent)" }}>
              {s.name}
            </span>
          ))}
          {p.skills.length > 5 && (
            <span style={{ color: "var(--muted)", fontSize: "12px", padding: "3px 6px" }}>
              +{p.skills.length - 5} more
            </span>
          )}
        </div>
      )}

      {/* Counts */}
      <div style={{ display: "flex", gap: "16px", color: "var(--muted)", fontSize: "13px" }}>
        {p.projects?.length     > 0 && <span>🗂 {p.projects.length} projects</span>}
        {p.achievements?.length > 0 && <span>🏆 {p.achievements.length} achievements</span>}
        {p.experience?.length   > 0 && <span>💼 {p.experience.length} roles</span>}
      </div>

      {/* Links */}
      {(pi.github || pi.linkedin || pi.website) && (
        <div style={{ display: "flex", gap: "10px", marginTop: "14px", paddingTop: "14px",
          borderTop: "1px solid var(--border)" }} onClick={e => e.stopPropagation()}>
          {pi.github   && <a href={pi.github}   target="_blank" rel="noreferrer"
            className="btn btn-ghost" style={{ fontSize: "12px", padding: "6px 12px" }}>GitHub</a>}
          {pi.linkedin && <a href={pi.linkedin} target="_blank" rel="noreferrer"
            className="btn btn-ghost" style={{ fontSize: "12px", padding: "6px 12px" }}>LinkedIn</a>}
          {pi.website  && <a href={pi.website}  target="_blank" rel="noreferrer"
            className="btn btn-outline" style={{ fontSize: "12px", padding: "6px 12px" }}>Website ↗</a>}
        </div>
      )}

      {/* Expanded details */}
      {open && p.projects?.length > 0 && (
        <div style={{ marginTop: "20px", paddingTop: "20px", borderTop: "1px solid var(--border)" }}
          onClick={e => e.stopPropagation()}>
          <h4 style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: "12px" }}>Projects</h4>
          {p.projects.map((proj, i) => (
            <div key={i} style={{ background: "var(--bg3)", borderRadius: "var(--radius)",
              padding: "14px", marginBottom: "10px" }}>
              <div className="flex-between" style={{ marginBottom: "6px" }}>
                <strong style={{ fontSize: "14px" }}>{proj.name}</strong>
                <div style={{ display: "flex", gap: "8px" }}>
                  {proj.githubUrl && <a href={proj.githubUrl} target="_blank" rel="noreferrer"
                    className="btn btn-ghost" style={{ fontSize: "11px", padding: "4px 10px" }}>GitHub</a>}
                  {proj.liveUrl   && <a href={proj.liveUrl}   target="_blank" rel="noreferrer"
                    className="btn btn-outline" style={{ fontSize: "11px", padding: "4px 10px" }}>Live ↗</a>}
                </div>
              </div>
              {proj.description && <p style={{ color: "var(--muted)", fontSize: "13px" }}>{proj.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PortfolioGallery() {
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState("");

  useEffect(() => {
    getApprovedPortfolios()
      .then(res => setPortfolios(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = portfolios.filter(p => {
    const q = search.toLowerCase();
    return (
      p.userName?.toLowerCase().includes(q) ||
      p.personalInfo?.bio?.toLowerCase().includes(q) ||
      p.skills?.some(s => s.name.toLowerCase().includes(q)) ||
      p.personalInfo?.location?.toLowerCase().includes(q)
    );
  });

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  return (
    <div className="container fade-up">
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontFamily: "var(--font-head)", fontSize: "36px", fontWeight: 800,
          marginBottom: "12px" }}>
          Portfolio Gallery
        </h1>
        <p style={{ color: "var(--muted)", marginBottom: "28px" }}>
          Discover {portfolios.length} approved portfolios from talented professionals
        </p>
        <input className="form-input" style={{ maxWidth: "400px", margin: "0 auto" }}
          placeholder="🔍 Search by name, skill, or location…"
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px", color: "var(--muted)" }}>
          {portfolios.length === 0
            ? "No approved portfolios yet. Be the first!"
            : "No results match your search."}
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "20px" }}>
          {filtered.map(p => <PortfolioCard key={p._id} p={p} />)}
        </div>
      )}
    </div>
  );
}