import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000/api";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token to every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Auth ──────────────────────────────────────────────────────────────────────
export const register = (data) => api.post("/auth/register", data);
export const login    = (data) => api.post("/auth/login",    data);
export const getMe    = ()     => api.get("/auth/me");

// ── Portfolio (User) ──────────────────────────────────────────────────────────
export const savePortfolio   = (data) => api.post("/portfolio",        data);
export const getMyPortfolio  = ()     => api.get("/portfolio/my");
export const submitPortfolio = ()     => api.post("/portfolio/submit");

// ── Admin ─────────────────────────────────────────────────────────────────────
export const getAllPortfolios   = ()     => api.get("/admin/portfolios");
export const approvePortfolio  = (id)   => api.put(`/admin/portfolio/${id}/approve`);
export const rejectPortfolio   = (id, reason) =>
  api.put(`/admin/portfolio/${id}/reject`, { reason });

// ── Public ────────────────────────────────────────────────────────────────────
export const getApprovedPortfolios = () => api.get("/portfolios/approved");

export default api;