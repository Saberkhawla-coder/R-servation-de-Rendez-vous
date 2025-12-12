import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./Components/Auth/Login";
import Register from "./Components/Auth/Register";
import ProtectedRoute from "./Components/ProtectedRoute";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CreateAppointment from "./pages/CreateAppointment";

function App() {
  const isAuth = localStorage.getItem("auth");
  const role = localStorage.getItem("role");

  return (
    <Routes>
      {/* Redirection par défaut */}
      <Route
        path="/"
        element={
          isAuth ? (
            role === "admin" ? <Navigate to="/dashboard/admin" /> : <Navigate to="/dashboard" />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Dashboard utilisateur */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      {/* Dashboard admin */}
      <Route
        path="/dashboard/admin"
        element={
          <ProtectedRoute adminOnly={true}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Créer rendez-vous */}
      <Route
        path="/appointments/create"
        element={
          <ProtectedRoute>
            <CreateAppointment />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
