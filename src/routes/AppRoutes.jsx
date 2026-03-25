import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// Public / Auth
import Home from "../pages/Home";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

// Learner
import Resources from "../pages/Common/Resources";
import BrowseResources from "../pages/Learner/BrowseResources";
import AlumniContacts from "../pages/Learner/AlumniContacts";
import PlacementJourneys from "../pages/Learner/PlacementJourneys";
import CodingQuestions from "../pages/Learner/CodingQuestions";
import Question from "../pages/Learner/Question";
import Progress from "../pages/Learner/Progress";
import History from "../pages/Learner/History";
import Notifications from "../pages/Learner/Notifications";
import Feedback from "../pages/Learner/Feedback";
import Profile from "../pages/Learner/Profile";
import Settings from "../pages/Learner/Settings";

// Admin
import AdminDashboard from "../pages/Admin/Dashboard";
import ManageUsers from "../pages/Admin/ManageUsers";
import ApproveContent from "../pages/Admin/Approvals";
import Reports from "../pages/Admin/Reports";

// Provider
import ProviderDashboard from "../pages/Provider/Dashboard";
import UploadContent from "../pages/Provider/UploadContent";
import MyUploads from "../pages/Provider/MyUploads";

export default function AppRoutes() {
  const { user } = useAuth();
  const isLoggedIn = Boolean(user);

  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
      </Route>

      {/* Publicly available auth routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Layout: wraps all authenticated pages and enforces login */}
      <Route element={isLoggedIn ? <DashboardLayout /> : <Navigate to="/login" replace />}>
        
        {/* Learner Routes */}
        <Route path="/browse" element={<BrowseResources />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/alumni" element={<AlumniContacts />} />
        <Route path="/journeys" element={<PlacementJourneys />} />
        <Route path="/coding" element={<CodingQuestions />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/history" element={<History />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />

        {/* Unified Questions Route */}
        <Route path="/questions" element={<Question />} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<ManageUsers />} />
        <Route path="/admin/approve" element={<ApproveContent />} />
        <Route path="/admin/reports" element={<Reports />} />

        {/* Provider Routes */}
        <Route path="/provider/dashboard" element={<ProviderDashboard />} />
        <Route path="/upload" element={<UploadContent />} />
        <Route path="/my-uploads" element={<MyUploads />} />
        <Route path="/provider-feedback" element={<Feedback />} />

        {/* Redirect Aliases */}
        <Route path="/provider/questions" element={<Navigate to="/questions" replace />} />
        <Route path="/learner/dashboard" element={<Navigate to="/browse" replace />} />
        <Route path="/learner/resources" element={<Navigate to="/resources" replace />} />
        <Route path="/learner/placement-journeys" element={<Navigate to="/journeys" replace />} />
        <Route path="/learner/coding-questions" element={<Navigate to="/coding" replace />} />
        <Route path="/learner/progress" element={<Navigate to="/progress" replace />} />
        <Route path="/learner/history" element={<Navigate to="/history" replace />} />
        <Route path="/learner/notifications" element={<Navigate to="/notifications" replace />} />
        <Route path="/learner/feedback" element={<Navigate to="/feedback" replace />} />
        <Route path="/learner/profile" element={<Navigate to="/profile" replace />} />
        <Route path="/learner/settings" element={<Navigate to="/settings" replace />} />
        <Route path="/learner/questions" element={<Navigate to="/questions" replace />} />
      </Route>
    </Routes>
  );
}
