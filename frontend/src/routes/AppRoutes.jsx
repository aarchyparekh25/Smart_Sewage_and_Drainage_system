import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "../components/Dashboard.jsx";
import Landing from "../views/Landing.jsx";
import Login from "../views/Login.jsx";
import Register from "../views/Register.jsx";
import { useEffect, useRef } from "react";
import { useAuth, useIsAuthenticated } from "../state/auth.js";

function ProtectedRoute({ children }) {
  const isAuthed = useIsAuthenticated();
  const { loading, token, fetchMe, user } = useAuth();
  const didFetchRef = useRef(false);
  useEffect(() => {
    if (token && !user && !didFetchRef.current) {
      didFetchRef.current = true;
      fetchMe();
    }
  }, [token, user]);
  if (loading || (token && !user)) {
    return (
      <div className="min-h-screen grid place-items-center">
        <div className="animate-pulse text-sm opacity-70">Loading…</div>
      </div>
    );
  }
  return isAuthed ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
