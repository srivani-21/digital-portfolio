import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();

  const handleLogout = () => { logoutUser(); navigate("/"); };

  const active = (path) =>
    location.pathname === path
      ? { color: "var(--accent)", fontWeight: 600 }
      : {};

  return (
    <nav className="navbar">
      {/* Brand */}
      <Link to="/" className="navbar-brand">
        ◈ Port<span>folio</span>
      </Link>

      {/* Links */}
      <div className="navbar-links">
        <Link to="/gallery" className="btn btn-ghost" style={active("/gallery")}>
          Gallery
        </Link>

        {!user && (
          <>
            <Link to="/login"    className="btn btn-ghost"    style={active("/login")}>Login</Link>
            <Link to="/register" className="btn btn-primary">Get Started</Link>
          </>
        )}

        {user && user.role === "user" && (
          <>
            <Link to="/dashboard"        className="btn btn-ghost" style={active("/dashboard")}>Dashboard</Link>
            <Link to="/portfolio/preview" className="btn btn-ghost">Preview</Link>
          </>
        )}

        {user && user.role === "admin" && (
          <Link to="/admin" className="btn btn-ghost" style={active("/admin")}>Admin Panel</Link>
        )}

        {user && (
          <button onClick={handleLogout} className="btn btn-outline">
            Sign Out
          </button>
        )}
      </div>
    </nav>
  );
}