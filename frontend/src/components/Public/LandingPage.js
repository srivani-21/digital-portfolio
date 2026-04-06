import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Feature = ({ icon, title, desc }) => (
  <div className="card" style={{ textAlign: "center" }}>
    <div style={{ fontSize: "40px", marginBottom: "14px" }}>{icon}</div>
    <h3 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "18px", marginBottom: "8px" }}>
      {title}
    </h3>
    <p style={{ color: "var(--muted)", fontSize: "14px", lineHeight: 1.7 }}>{desc}</p>
  </div>
);

const Step = ({ num, title, desc }) => (
  <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
    <div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--accent)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "var(--font-head)", fontWeight: 800, fontSize: "18px", flexShrink: 0 }}>
      {num}
    </div>
    <div>
      <h3 style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: "6px" }}>{title}</h3>
      <p style={{ color: "var(--muted)", fontSize: "14px" }}>{desc}</p>
    </div>
  </div>
);

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="fade-in">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px 60px", textAlign: "center",
        background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(108,99,255,0.15) 0%, transparent 70%)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px",
          background: "rgba(108,99,255,0.12)", border: "1px solid rgba(108,99,255,0.3)",
          borderRadius: "100px", padding: "6px 16px", fontSize: "13px", color: "var(--accent)",
          marginBottom: "28px" }}>
          ✦ Build · Showcase · Get Hired
        </div>
        <h1 style={{ fontFamily: "var(--font-head)", fontSize: "clamp(36px, 6vw, 72px)",
          fontWeight: 800, lineHeight: 1.1, marginBottom: "24px", maxWidth: "800px", margin: "0 auto 24px" }}>
          Your Digital Portfolio,{" "}
          <span style={{ color: "var(--accent)" }}>Professionally Crafted</span>
        </h1>
        <p style={{ color: "var(--muted)", fontSize: "18px", maxWidth: "560px",
          margin: "0 auto 40px", lineHeight: 1.7 }}>
          Create a stunning portfolio that showcases your skills, projects, and achievements.
          Get reviewed and published by our team.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          {user ? (
            <Link to="/dashboard" className="btn btn-primary" style={{ fontSize: "16px", padding: "14px 32px" }}>
              Go to Dashboard →
            </Link>
          ) : (
            <>
              <Link to="/register" className="btn btn-primary" style={{ fontSize: "16px", padding: "14px 32px" }}>
                Get Started Free →
              </Link>
              <Link to="/gallery"  className="btn btn-outline" style={{ fontSize: "16px", padding: "14px 32px" }}>
                Browse Gallery
              </Link>
            </>
          )}
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <section style={{ padding: "60px 24px" }}>
        <div className="container">
          <h2 style={{ fontFamily: "var(--font-head)", fontSize: "32px", fontWeight: 800,
            textAlign: "center", marginBottom: "40px" }}>
            Everything you need
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
            <Feature icon="⚡" title="Skills Showcase"
              desc="Display your technical and soft skills with visual proficiency bars." />
            <Feature icon="🗂" title="Project Gallery"
              desc="Highlight your best work with descriptions, tech stacks, and live links." />
            <Feature icon="🏆" title="Achievements"
              desc="Spotlight certifications, awards, and milestones that set you apart." />
            <Feature icon="💼" title="Work Experience"
              desc="Present your career journey in a clear, professional timeline." />
            <Feature icon="✅" title="Admin Review"
              desc="Every portfolio is reviewed for quality before going live." />
            <Feature icon="🌐" title="Public Gallery"
              desc="Get discovered by recruiters and clients browsing approved portfolios." />
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section style={{ padding: "60px 24px", background: "var(--bg2)", borderTop: "1px solid var(--border)" }}>
        <div className="container" style={{ maxWidth: 640 }}>
          <h2 style={{ fontFamily: "var(--font-head)", fontSize: "32px", fontWeight: 800,
            textAlign: "center", marginBottom: "40px" }}>
            How it works
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <Step num="1" title="Create your account"
              desc="Sign up in seconds — no credit card required." />
            <Step num="2" title="Build your portfolio"
              desc="Add your skills, projects, achievements, and work experience with our guided form." />
            <Step num="3" title="Submit for review"
              desc="Our admin team reviews your portfolio for completeness and quality." />
            <Step num="4" title="Go live!"
              desc="Once approved, your portfolio appears in the public gallery for the world to see." />
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "var(--font-head)", fontSize: "36px", fontWeight: 800,
          marginBottom: "16px" }}>
          Ready to stand out?
        </h2>
        <p style={{ color: "var(--muted)", marginBottom: "32px", fontSize: "16px" }}>
          Join hundreds of professionals showcasing their work.
        </p>
        {!user && (
          <Link to="/register" className="btn btn-primary" style={{ fontSize: "16px", padding: "14px 36px" }}>
            Create your portfolio →
          </Link>
        )}
      </section>
    </div>
  );
}