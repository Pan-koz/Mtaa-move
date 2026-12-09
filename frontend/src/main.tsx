import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import LandingPage from "./pages/LandingPage";
import { queryClient } from "./lib/queryClient";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import RoutesPage from "./pages/RoutesPage"
import RouteDetailPage from "./pages/RouteDetailPage"
import PassengerHome from "./pages/passenger/PassengerHome";
import ReportFarePage from "./pages/passenger/ReportFarePage";
import DashboardPlaceholder from "./pages/DashboardPlaceholder";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
    <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/routes" element={<RoutesPage />} />
            <Route path="/routes/:id" element={<RouteDetailPage />} />

          <Route path="/passenger" element={<ProtectedRoute roles={["PASSENGER"]}><DashboardLayout /></ProtectedRoute>}>
              <Route index element={<PassengerHome />} />
              <Route path="report-fare" element={<ReportFarePage />} />
            </Route>

           <Route path="/sacco" element={<ProtectedRoute roles={["SACCO_ADMIN"]}><DashboardPlaceholder title="SACCO" /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute roles={["SYSTEM_ADMIN"]}><DashboardPlaceholder title="Admin" /></ProtectedRoute>} />
      </Routes>
      </AuthProvider>
    </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);