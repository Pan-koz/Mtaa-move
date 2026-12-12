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
import MyReportsPage from "./pages/passenger/MyReportsPage";
import FileComplaintPage from "./pages/passenger/FileComplaintPage";
import MyComplaintsPage from "./pages/passenger/MyComplaintsPage";
import AdminHome from "./pages/admin/AdminHome";
import AdminSaccosPage from "./pages/admin/AdminSaccosPage";
import AdminRoutesPage from "./pages/admin/AdminRoutesPage";
import AdminAnalyticsPage from "./pages/admin/AdminAnalyticsPage";
import SaccosPage from "./pages/SaccosPage";
import NotFoundPage from "./pages/NotFoundPage";
import SaccoOnly from "./pages/sacco/SaccoOnly";
import SaccoHome from "./pages/sacco/SaccoHome";
import VehiclesPage from "./pages/sacco/VehiclesPage";
import DriversPage from "./pages/sacco/DriversPage";
import SaccoComplaintsPage from "./pages/sacco/SaccoComplaintsPage";


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
    <BrowserRouter>
    <AuthProvider>
      <Routes>

        {/*Public*/}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/routes" element={<RoutesPage />} />
            <Route path="/routes/:id" element={<RouteDetailPage />} />
            <Route path="/saccos" element={<SaccosPage />} />


          {/*Passenger */}
          <Route path="/passenger" element={<ProtectedRoute roles={["PASSENGER"]}><DashboardLayout /></ProtectedRoute>}>
              <Route index element={<PassengerHome />} />
              <Route path="report-fare" element={<ReportFarePage />} />
              <Route path="reports" element={<MyReportsPage />} />
              <Route path="complaints" element={<MyComplaintsPage />} />
              <Route path="complaints/new" element={<FileComplaintPage />} />
            </Route>
            {/*SACCO admin */}
            <Route path="/sacco" element={<ProtectedRoute roles={["SACCO_ADMIN"]}><DashboardLayout /></ProtectedRoute>}>
              <Route element={<SaccoOnly />}>
                <Route index element={<SaccoHome />} />
                <Route path="vehicles" element={<VehiclesPage />} />
                <Route path="drivers" element={<DriversPage />} />
                <Route path="complaints" element={<SaccoComplaintsPage />} />
              </Route>
            </Route>

            {/*System admin */}    
             <Route path="/admin" element={<ProtectedRoute roles={["SYSTEM_ADMIN"]}><DashboardLayout /></ProtectedRoute>}>
              <Route index element={<AdminHome />} />
              <Route path="saccos" element={<AdminSaccosPage />} />
              <Route path="routes" element={<AdminRoutesPage />} />
              <Route path="complaints" element={<SaccoComplaintsPage title="All complaints" subtitle="Complaints from passengers across every SACCO." />} />
              <Route path="analytics" element={<AdminAnalyticsPage />} />
            </Route>
             <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </AuthProvider>
    </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);