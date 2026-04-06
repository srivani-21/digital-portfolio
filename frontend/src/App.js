import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import { AuthProvider, useAuth } from "./context/AuthContext";

// Pages
import LandingPage      from "./components/Public/LandingPage";
import PortfolioGallery from "./components/Public/PortfolioGallery";
import Login            from "./components/Auth/Login";
import Register         from "./components/Auth/Register";
import Dashboard        from "./components/User/Dashboard";
import PortfolioForm    from "./components/User/PortfolioForm";
import PortfolioPreview from "./components/User/PortfolioPreview";
import AdminDashboard   from "./components/Admin/AdminDashboard";
import Navbar           from "./components/Navbar";

/* ── Route Guards ──────────────────────────────────────────────────────────── */
function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  return user ? children : <Navigate to="/login" replace />;
}

function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  if (!user)             return <Navigate to="/login"     replace />;
  if (user.role !== "admin") return <Navigate to="/dashboard" replace />;
  return children;
}

function GuestRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  return !user ? children : <Navigate to="/dashboard" replace />;
}

/* ── App ────────────────────────────────────────────────────────────────── */
function AppRoutes() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <div className="main-content">
        <Routes>
          {/* Public */}
          <Route path="/"         element={<LandingPage />} />
          <Route path="/gallery"  element={<PortfolioGallery />} />

          {/* Guest only */}
          <Route path="/login"    element={<GuestRoute><Login /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

          {/* Authenticated users */}
          <Route path="/dashboard"       element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/portfolio/edit"  element={<PrivateRoute><PortfolioForm /></PrivateRoute>} />
          <Route path="/portfolio/preview" element={<PrivateRoute><PortfolioPreview /></PrivateRoute>} />

          {/* Admin */}
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}