import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import LandingPage from "./pages/LandingPage";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPlaceholder from "./pages/DashboardPlaceholder";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route path="/passenger" element={<ProtectedRoute roles={["PASSENGER"]}><DashboardPlaceholder title="Passenger" /></ProtectedRoute>} />
          <Route path="/sacco" element={<ProtectedRoute roles={["SACCO_ADMIN"]}><DashboardPlaceholder title="SACCO" /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute roles={["SYSTEM_ADMIN"]}><DashboardPlaceholder title="Admin" /></ProtectedRoute>} />
      </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);