import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const isAuth = localStorage.getItem("auth");
  const role = localStorage.getItem("role");

  if (!isAuth) return <Navigate to="/login" />;
  if (adminOnly && role !== "admin") return <Navigate to="/dashboard" />;

  return children;
}
