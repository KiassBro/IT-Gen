
import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Dashboard from "@/pages/Dashboard";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";
import Profile from "@/pages/Profile";
import Users from "@/pages/Users";
import Cotisations from "@/pages/Cotisations";
import Allocations from "@/pages/Allocations";
import Actualites from "@/pages/Actualites";
import ActualiteDetail from "@/pages/ActualiteDetail";
import Commentaires from "@/pages/Commentaires";
import Documentation from "@/pages/Documentation";
import ProtectedRoute from "@/components/ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/dashboard" />} />

      {/* Routes protégées avec DashboardLayout */}
      <Route element={<DashboardLayout />}>
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <Users />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cotisations"
          element={
            <ProtectedRoute>
              <Cotisations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/allocations"
          element={
            <ProtectedRoute>
              <Allocations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/actualites"
          element={
            <ProtectedRoute>
              <Actualites />
            </ProtectedRoute>
          }
        />
        <Route
          path="/actualites/:id"
          element={
            <ProtectedRoute>
              <ActualiteDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/commentaires"
          element={
            <ProtectedRoute>
              <Commentaires />
            </ProtectedRoute>
          }
        />
        <Route
          path="/documentation"
          element={
            <ProtectedRoute>
              <Documentation />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Traitement des routes non trouvées */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
