import React, { useEffect, useState } from "react";
import { getAllPortfolios, approvePortfolio, rejectPortfolio } from "../../utils/api";

export default function AdminDashboard() {
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [selected, setSelected]     = useState(null);
  const [reason, setReason]         = useState("");
  const [busy, setBusy]             = useState("");
  const [filter, setFilter]         = useState("all");

  const load = async () => {
    try {
      const res = await getAllPortfolios();
      setPortfolios(res.data);
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleApprove = async (id) => {
    setBusy(id + "_approve");
    try { await approvePortfolio(id); await load(); }
    finally { setBusy(""); }
  };

  const handleReject = async (id) => {
    if (!reason.trim()) { alert("Please enter a rejection reason."); return; }
    setBusy(id + "_reject");
    try { await rejectPortfolio(id, reason); setSelected(null); setReason(""); await load(); }
    finally { setBusy(""); }
  };

  const counts = {
    all:      portfolios.length,
    pending:  portfolios.filter(p => p.status === "pending").length,
    approved: portfolios.filter(p => p.status === "approved").length,
    rejected: portfolios.filter(p => p.status === "rejected").length,
  };

  const filtered = filter === "all" ? portfolios : portfolios.filter(p => p.status === filter);

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  return (
    <div className="container fade-up" style={{ maxWidth: 1000 }}>
      <div style={{ marginBottom: "28px" }}>
        <h1 style={{ fontFamily: "var(--font-head)", fontSize: "32px", fontWeight: 800 }}>
          Admin Dashboard
        </h1>
        <p style={{ color: "var(--muted)", marginTop: "6px" }}>Review and manage submitted portfolios</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" }}>
        {[
          { label: "Total",    count: counts.all,      color: "var(--accent)" },
          { label: "Pending",  count: counts.pending,  color: "var(--warning)" },
          { label: "Approved", count: counts.approved, color: "var(--success)" },
          { label: "Rejected", count: counts.rejected, color: "var(--error)" },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: "center", padding: "20px 12px" }}>
            <div style={{ fontFamily: "var(--font-head)", fontSize: "32px", fontWeight: 800, color: s.color }}>
              {s.count}
            </div>
            <div style={{ color: "var(--muted)", fontSize: "13px", marginTop: "4px" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        {["all", "pending", "approved", "rejected"].map(f => (
          <button key={f} className={`btn ${filter === f ? "btn-primary" : "btn-ghost"}`}
            style={{ textTransform: "capitalize", fontSize: "13px" }}
            onClick={() => setFilter(f)}>
            {f} ({counts[f]})
          </button>
        ))}
      </div>

      {/* Portfolios list */}
      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: "48px" }}>
          <p style={{ color: "var(--muted)" }}>No portfolios in this category.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {filtered.map((p) => (
            <div key={p._id} className="card">
              <div className="flex-between" style={{ flexWrap: "wrap", gap: "16px" }}>
                {/* User info */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "4px" }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%",
                      background: "var(--accent)", display: "flex", alignItems: "center",
                      justifyContent: "center", fontFamily: "var(--font-head)", fontWeight: 700,
                      fontSize: "16px" }}>
                      {p.userName?.[0]?.toUpperCase() || "U"}
                    </div>
                    <div>
                      <h3 style={{ fontFamily: "var(--font-head)", fontWeight: 700 }}>{p.userName || "Unknown"}</h3>
                      <p style={{ color: "var(--muted)", fontSize: "13px" }}>{p.userEmail}</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "10px" }}>
                    <span className={`badge badge-${p.status}`}>{p.status}</span>
                    <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                      Submitted: {p.submittedAt ? new Date(p.submittedAt).toLocaleDateString() : "—"}
                    </span>
                  </div>
                  {p.reject_reason && (
                    <p style={{ fontSize: "13px", color: "var(--error)", marginTop: "8px" }}>
                      Reason: {p.reject_reason}
                    </p>
                  )}
                </div>

                {/* Summary chips */}
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                  {[
                    ["⚡", p.skills?.length, "skills"],
                    ["🗂", p.projects?.length, "projects"],
                    ["🏆", p.achievements?.length, "achievements"],
                    ["💼", p.experience?.length, "exp"],
                  ].map(([icon, n, label]) => (
                    <span key={label} style={{ background: "var(--bg3)", borderRadius: "var(--radius)",
                      padding: "6px 12px", fontSize: "13px" }}>
                      {icon} {n || 0} {label}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                {p.status === "pending" && (
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <button className="btn btn-success"
                      disabled={busy === p._id + "_approve"}
                      onClick={() => handleApprove(p._id)}>
                      {busy === p._id + "_approve" ? "…" : "✓ Approve"}
                    </button>
                    <button className="btn btn-danger"
                      onClick={() => setSelected(selected === p._id ? null : p._id)}>
                      ✕ Reject
                    </button>
                  </div>
                )}
                {p.status === "approved" && (
                  <button className="btn btn-danger"
                    onClick={() => setSelected(selected === p._id ? null : p._id)}>
                    Revoke
                  </button>
                )}
              </div>

              {/* Rejection reason input */}
              {selected === p._id && (
                <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid var(--border)" }}>
                  <div className="form-group" style={{ marginBottom: "12px" }}>
                    <label className="form-label">Reason for rejection</label>
                    <textarea className="form-textarea" rows={2}
                      placeholder="e.g. Incomplete project descriptions…"
                      value={reason} onChange={(e) => setReason(e.target.value)} />
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button className="btn btn-danger" onClick={() => handleReject(p._id)}
                      disabled={busy === p._id + "_reject"}>
                      {busy === p._id + "_reject" ? "Rejecting…" : "Confirm Reject"}
                    </button>
                    <button className="btn btn-ghost" onClick={() => { setSelected(null); setReason(""); }}>
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}