import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyPortfolio, savePortfolio } from "../../utils/api";

/* ── helpers ──────────────────────────────────────────────────────────────── */
const empty = () => ({
  personalInfo: { bio: "", location: "", github: "", linkedin: "", website: "" },
  skills: [],
  projects: [],
  achievements: [],
  experience: [],
});

const Input = ({ label, name, value, onChange, type = "text", placeholder, hint }) => (
  <div className="form-group">
    <label className="form-label">{label}</label>
    <input className="form-input" type={type} name={name}
      value={value} onChange={onChange} placeholder={placeholder} />
    {hint && <span className="form-hint">{hint}</span>}
  </div>
);

/* ── Dynamic list row ──────────────────────────────────────────────────────── */
function SkillRow({ item, onChange, onRemove }) {
  return (
    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
      <input className="form-input" placeholder="Skill name" value={item.name}
        onChange={(e) => onChange("name", e.target.value)} style={{ flex: 2 }} />
      <select className="form-select" value={item.level}
        onChange={(e) => onChange("level", e.target.value)} style={{ flex: 1 }}>
        {["Beginner","Intermediate","Advanced","Expert"].map(l =>
          <option key={l}>{l}</option>)}
      </select>
      <button type="button" className="btn btn-danger" onClick={onRemove}
        style={{ padding: "10px 14px" }}>✕</button>
    </div>
  );
}

function ProjectRow({ item, onChange, onRemove }) {
  return (
    <div className="card" style={{ background: "var(--bg3)", padding: "18px", position: "relative" }}>
      <button type="button" className="btn btn-ghost" onClick={onRemove}
        style={{ position: "absolute", top: 12, right: 12, padding: "4px 8px", fontSize: "16px" }}>✕</button>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        <div className="form-group">
          <label className="form-label">Project Name</label>
          <input className="form-input" value={item.name}
            onChange={(e) => onChange("name", e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Tech Stack</label>
          <input className="form-input" placeholder="React, Node, MongoDB"
            value={item.tech} onChange={(e) => onChange("tech", e.target.value)} />
        </div>
        <div className="form-group" style={{ gridColumn: "1/-1" }}>
          <label className="form-label">Description</label>
          <textarea className="form-textarea" value={item.description}
            onChange={(e) => onChange("description", e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Live URL</label>
          <input className="form-input" type="url" value={item.liveUrl}
            onChange={(e) => onChange("liveUrl", e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">GitHub URL</label>
          <input className="form-input" type="url" value={item.githubUrl}
            onChange={(e) => onChange("githubUrl", e.target.value)} />
        </div>
      </div>
    </div>
  );
}

function AchievementRow({ item, onChange, onRemove }) {
  return (
    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
      <input className="form-input" placeholder="Achievement title"
        value={item.title} onChange={(e) => onChange("title", e.target.value)} style={{ flex: 3 }} />
      <input className="form-input" placeholder="Year"
        value={item.year} onChange={(e) => onChange("year", e.target.value)} style={{ flex: 1 }} />
      <button type="button" className="btn btn-danger" onClick={onRemove}
        style={{ padding: "10px 14px" }}>✕</button>
    </div>
  );
}

function ExperienceRow({ item, onChange, onRemove }) {
  return (
    <div className="card" style={{ background: "var(--bg3)", padding: "18px", position: "relative" }}>
      <button type="button" className="btn btn-ghost" onClick={onRemove}
        style={{ position: "absolute", top: 12, right: 12, padding: "4px 8px", fontSize: "16px" }}>✕</button>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        <div className="form-group">
          <label className="form-label">Company</label>
          <input className="form-input" value={item.company}
            onChange={(e) => onChange("company", e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Role / Title</label>
          <input className="form-input" value={item.role}
            onChange={(e) => onChange("role", e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Duration</label>
          <input className="form-input" placeholder="Jan 2022 – Dec 2023"
            value={item.duration} onChange={(e) => onChange("duration", e.target.value)} />
        </div>
        <div className="form-group" style={{ gridColumn: "1/-1" }}>
          <label className="form-label">Description</label>
          <textarea className="form-textarea" style={{ minHeight: "70px" }}
            value={item.description} onChange={(e) => onChange("description", e.target.value)} />
        </div>
      </div>
    </div>
  );
}

/* ── Main Form ─────────────────────────────────────────────────────────────── */
export default function PortfolioForm() {
  const navigate     = useNavigate();
  const [data, setData]   = useState(empty());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);
  const [msg, setMsg]         = useState({ text: "", ok: true });
  const [tab, setTab]         = useState(0);

  useEffect(() => {
    getMyPortfolio()
      .then((res) => {
        const p = res.data;
        setData({
          personalInfo: p.personalInfo || empty().personalInfo,
          skills:       p.skills       || [],
          projects:     p.projects     || [],
          achievements: p.achievements || [],
          experience:   p.experience   || [],
        });
      })
      .catch(() => {}) // no portfolio yet
      .finally(() => setLoading(false));
  }, []);

  /* ── Generic updaters ── */
  const updatePersonal = (e) =>
    setData((d) => ({ ...d, personalInfo: { ...d.personalInfo, [e.target.name]: e.target.value } }));

  const updateList = (key, idx, field, val) =>
    setData((d) => {
      const arr = [...d[key]];
      arr[idx] = { ...arr[idx], [field]: val };
      return { ...d, [key]: arr };
    });

  const addItem = (key, template) =>
    setData((d) => ({ ...d, [key]: [...d[key], { ...template }] }));

  const removeItem = (key, idx) =>
    setData((d) => ({ ...d, [key]: d[key].filter((_, i) => i !== idx) }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true); setMsg({ text: "", ok: true });
    try {
      await savePortfolio(data);
      setMsg({ text: "✓ Portfolio saved!", ok: true });
    } catch (err) {
      setMsg({ text: err.response?.data?.detail || "Save failed.", ok: false });
    } finally { setSaving(false); }
  };

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  const TABS = ["Personal Info", "Skills", "Projects", "Achievements", "Experience"];
  const pi   = data.personalInfo;

  return (
    <div className="container fade-up" style={{ maxWidth: 860 }}>
      <div className="flex-between" style={{ marginBottom: "28px" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-head)", fontSize: "30px", fontWeight: 800 }}>
            Edit Portfolio
          </h1>
          <p style={{ color: "var(--muted)", marginTop: "4px" }}>Fill in your information section by section</p>
        </div>
        <button type="button" className="btn btn-outline" onClick={() => navigate("/dashboard")}>
          ← Back
        </button>
      </div>

      {/* Tab bar */}
      <div style={{ display: "flex", gap: "4px", marginBottom: "28px",
        background: "var(--bg2)", padding: "6px", borderRadius: "var(--radius)",
        border: "1px solid var(--border)" }}>
        {TABS.map((t, i) => (
          <button key={t} type="button" onClick={() => setTab(i)}
            style={{ flex: 1, padding: "9px 4px", border: "none", cursor: "pointer",
              borderRadius: "9px", fontSize: "13px", fontWeight: 600,
              fontFamily: "var(--font-head)",
              background: tab === i ? "var(--accent)" : "transparent",
              color: tab === i ? "#fff" : "var(--muted)",
              transition: "all 0.2s" }}>
            {t}
          </button>
        ))}
      </div>

      <form onSubmit={handleSave}>
        {/* ── 0: Personal Info ── */}
        {tab === 0 && (
          <div className="card" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div className="form-group">
              <label className="form-label">Bio / Summary</label>
              <textarea className="form-textarea" name="bio" rows={4}
                placeholder="Tell your story in 2-3 sentences…"
                value={pi.bio} onChange={updatePersonal} />
            </div>
            <Input label="Location" name="location" value={pi.location}
              onChange={updatePersonal} placeholder="Hyderabad, India" />
            <Input label="GitHub URL" name="github" type="url" value={pi.github}
              onChange={updatePersonal} placeholder="https://github.com/you" />
            <Input label="LinkedIn URL" name="linkedin" type="url" value={pi.linkedin}
              onChange={updatePersonal} placeholder="https://linkedin.com/in/you" />
            <Input label="Personal Website" name="website" type="url" value={pi.website}
              onChange={updatePersonal} placeholder="https://yoursite.com" />
          </div>
        )}

        {/* ── 1: Skills ── */}
        {tab === 1 && (
          <div className="card" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div className="flex-between">
              <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700 }}>Skills</h2>
              <button type="button" className="btn btn-outline" style={{ fontSize: "13px" }}
                onClick={() => addItem("skills", { name: "", level: "Intermediate" })}>
                + Add Skill
              </button>
            </div>
            {data.skills.length === 0 && (
              <p style={{ color: "var(--muted)", textAlign: "center", padding: "24px" }}>
                No skills added yet. Click "+ Add Skill".
              </p>
            )}
            {data.skills.map((s, i) => (
              <SkillRow key={i} item={s}
                onChange={(f, v) => updateList("skills", i, f, v)}
                onRemove={() => removeItem("skills", i)} />
            ))}
          </div>
        )}

        {/* ── 2: Projects ── */}
        {tab === 2 && (
          <div className="card" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div className="flex-between">
              <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700 }}>Projects</h2>
              <button type="button" className="btn btn-outline" style={{ fontSize: "13px" }}
                onClick={() => addItem("projects", { name: "", description: "", tech: "", liveUrl: "", githubUrl: "" })}>
                + Add Project
              </button>
            </div>
            {data.projects.length === 0 && (
              <p style={{ color: "var(--muted)", textAlign: "center", padding: "24px" }}>No projects added.</p>
            )}
            {data.projects.map((p, i) => (
              <ProjectRow key={i} item={p}
                onChange={(f, v) => updateList("projects", i, f, v)}
                onRemove={() => removeItem("projects", i)} />
            ))}
          </div>
        )}

        {/* ── 3: Achievements ── */}
        {tab === 3 && (
          <div className="card" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div className="flex-between">
              <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700 }}>Achievements</h2>
              <button type="button" className="btn btn-outline" style={{ fontSize: "13px" }}
                onClick={() => addItem("achievements", { title: "", year: "" })}>
                + Add Achievement
              </button>
            </div>
            {data.achievements.length === 0 && (
              <p style={{ color: "var(--muted)", textAlign: "center", padding: "24px" }}>No achievements yet.</p>
            )}
            {data.achievements.map((a, i) => (
              <AchievementRow key={i} item={a}
                onChange={(f, v) => updateList("achievements", i, f, v)}
                onRemove={() => removeItem("achievements", i)} />
            ))}
          </div>
        )}

        {/* ── 4: Experience ── */}
        {tab === 4 && (
          <div className="card" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div className="flex-between">
              <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700 }}>Experience</h2>
              <button type="button" className="btn btn-outline" style={{ fontSize: "13px" }}
                onClick={() => addItem("experience", { company: "", role: "", duration: "", description: "" })}>
                + Add Experience
              </button>
            </div>
            {data.experience.length === 0 && (
              <p style={{ color: "var(--muted)", textAlign: "center", padding: "24px" }}>No experience added.</p>
            )}
            {data.experience.map((ex, i) => (
              <ExperienceRow key={i} item={ex}
                onChange={(f, v) => updateList("experience", i, f, v)}
                onRemove={() => removeItem("experience", i)} />
            ))}
          </div>
        )}

        {/* ── Footer ── */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px",
          marginTop: "24px", justifyContent: "space-between" }}>
          <div>
            {msg.text && (
              <span style={{ fontSize: "14px", color: msg.ok ? "var(--success)" : "var(--error)" }}>
                {msg.text}
              </span>
            )}
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button type="button" className="btn btn-ghost"
              onClick={() => navigate("/portfolio/preview")}>
              Preview
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving…" : "💾 Save Portfolio"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}