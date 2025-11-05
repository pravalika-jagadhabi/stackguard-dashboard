import { Routes, Route, Navigate } from "react-router-dom";
import SignUp from "./components/SignUp";
import SignIn from "./components/SignIn";
import Dashboard from "./components/dashboard";
import Config from "./components/config";
import ProtectedRoute from "./components/protectedRoot";



function App() {
  const isLoggedIn = localStorage.getItem("loggedIn") === "yes";
  const hasKey = !!localStorage.getItem("publicKey");

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<SignUp />} />
      <Route path="/signin" element={<SignIn />} />

      {/* Protected Routes */}
      <Route
        path="/config"
        element={
          <ProtectedRoute isAllowed={isLoggedIn} redirectTo="/signin">
            <Config />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute isAllowed={isLoggedIn && hasKey} redirectTo="/config">
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

