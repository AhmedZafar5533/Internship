import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import DashboardLayout from "./Layouts/AdminDashboardLayout";
import { DashboardOverview } from "../src/Pages/AdminDashboard/Overview";
import RecordUpload from "./Pages/AdminDashboard/RecordUplaod";
import UserManagement from "../src/Pages/AdminDashboard/ViewRecords";
import ComplaintManagement from "./Pages/UserDashboard/CompalintManagment";
import NotFoundPage from "./Pages/404Page";
import AnnouncementPage from "./Pages/UserDashboard/AnnouncementPage";
import AnnouncementUploadForm from "../src/Pages/AdminDashboard/AddAnnouncemets";
import Messages from "../src/Pages/AdminDashboard/messages";
import LoginPage from "./Pages/LoginPage";
import MainLayout from "./Layouts/MainLayout";
import MessageForm from "./Pages/Help";
import UserProfilePage from "./Pages/UserDashboard/ProfilePage";
import UserDashboardLayout from "./Layouts/UserDashBoardLayout";
import { Toaster } from "sonner";
import AdminAnnouncementList from "./Pages/AdminDashboard/AnnouncementList";
import AdminComplaintManagement from "./Pages/AdminDashboard/AdminComplaint";
import ComplaintUploadForm from "./Pages/UserDashboard/AddComplaintForm";
import CompletedAdminComplaintManagement from "./Pages/AdminDashboard/resolvedComplaints";
import UserComplaintManagement from "./Pages/UserDashboard/CompalintManagment";
import HomePage from "./Pages/Home";
import { useAuthStore } from "../store/authStore";
import AboutPage from "./Pages/AboutPage";
import PrivacyPolicyPage from "./Pages/PrivacyPage";
import HelpForm from "./Pages/Help";
import ProtectedRoute from "./RoutesProtection/AuthRoutes";

// ScrollToTop for window-level pages
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const mainRef = useRef(null);
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);
  const { pathname } = useLocation();
  useEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0;
  }, [pathname]);

  return (
    <>
      <Toaster position="top-right" richColors closeButton />
      <ScrollToTop />
      <Routes>
        <Route element = {
          <ProtectedRoute>
          </ProtectedRoute>
        }
        >rs</Route>
        <Route element={<DashboardLayout mainRef={mainRef} />}>
          <Route path="/admin/dashboard" element={<DashboardOverview />} />
          <Route path="/admin/dashboard/add/users" element={<RecordUpload />} />
          <Route
            path="/admin/dashboard/add/announcements"
            element={<AnnouncementUploadForm />}
          />
          <Route
            path="/admin/dashboard/view/users-list"
            element={<UserManagement />}
          />
          <Route
            path="/admin/dashboard/view/pending-complaints"
            element={<AdminComplaintManagement />}
          />
          <Route
            path="/admin/dashboard/view/completed-complaints"
            element={<CompletedAdminComplaintManagement />}
          />
          <Route
            path="/admin/dashboard/view/announcements-list"
            element={<AdminAnnouncementList />}
          />
          <Route path="/admin/dashboard/view/messages" element={<Messages />} />
        </Route>

        <Route element={<UserDashboardLayout mainRef={mainRef} />}>
          <Route path="/user/dashboard" element={<UserProfilePage />} />
          <Route
            path="/user/dashboard/view/announcements-list"
            element={<AnnouncementPage />}
          />
          <Route
            path="/user/dashboard/view/complaints"
            element={<UserComplaintManagement />}
          />
          <Route
            path="/user/dashboard/add/complaint"
            element={<ComplaintUploadForm />}
          />

          <Route path="/profile" element={<UserProfilePage />} />
        </Route>

        <Route element={<MainLayout mainRef={mainRef} />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/contact" element={<HelpForm />} />

          <Route path="/Contact" element={<MessageForm />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
