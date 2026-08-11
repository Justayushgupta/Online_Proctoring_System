import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import LandingPage from "../pages/public/LandingPage.jsx";
import LoginPage from "../pages/public/LoginPage.jsx";
import RegisterPage from "../pages/public/RegisterPage.jsx";

import AdminDashboardPage from "../pages/admin/AdminDashboardPage.jsx";
import AdminExamsPage from "../pages/admin/AdminExamsPage.jsx";
import AdminExamDetailsPage from "../pages/admin/AdminExamDetailsPage.jsx";
import AdminCandidatesPage from "../pages/admin/AdminCandidatesPage.jsx";
import AdminAttemptsPage from "../pages/admin/AdminAttemptsPage.jsx";
import AdminViolationsPage from "../pages/admin/AdminViolationsPage.jsx";
import AdminReportsPage from "../pages/admin/AdminReportsPage.jsx";
import AdminProctoringPage from "../pages/admin/AdminProctoringPage.jsx";

import CandidateDashboardPage from "../pages/candidate/CandidateDashboardPage.jsx";
import CandidateExamsPage from "../pages/candidate/CandidateExamsPage.jsx";
import CandidateAttemptsPage from "../pages/candidate/CandidateAttemptsPage.jsx";
import CandidateResultsPage from "../pages/candidate/CandidateResultsPage.jsx";
import CandidateExamPage from "../pages/candidate/CandidateExamPage.jsx";
import CandidateAttemptResultPage from "../pages/candidate/CandidateAttemptResultPage.jsx";

import ProtectedRoute from "./ProtectedRoute.jsx";
import PublicRoute from "./PublicRoute.jsx";

const AdminOnly = ({
  children
}) => {
  return (
    <ProtectedRoute
      allowedRoles={[
        "ADMIN"
      ]}
    >
      {children}
    </ProtectedRoute>
  );
};

const CandidateOnly = ({
  children
}) => {
  return (
    <ProtectedRoute
      allowedRoles={[
        "CANDIDATE"
      ]}
    >
      {children}
    </ProtectedRoute>
  );
};

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          }
        />

        {/* ADMIN */}

        <Route
          path="/admin/dashboard"
          element={
            <AdminOnly>
              <AdminDashboardPage />
            </AdminOnly>
          }
        />

        <Route
          path="/admin/exams"
          element={
            <AdminOnly>
              <AdminExamsPage />
            </AdminOnly>
          }
        />

        <Route
          path="/admin/exams/:examId"
          element={
            <AdminOnly>
              <AdminExamDetailsPage />
            </AdminOnly>
          }
        />

        <Route
          path="/admin/exams/:examId/questions/new"
          element={
            <AdminOnly>
              <AdminExamDetailsPage />
            </AdminOnly>
          }
        />

        <Route
          path="/admin/exams/:examId/questions/:questionId/edit"
          element={
            <AdminOnly>
              <AdminExamDetailsPage />
            </AdminOnly>
          }
        />

        <Route
          path="/admin/candidates"
          element={
            <AdminOnly>
              <AdminCandidatesPage />
            </AdminOnly>
          }
        />

        <Route
          path="/admin/attempts"
          element={
            <AdminOnly>
              <AdminAttemptsPage />
            </AdminOnly>
          }
        />

        <Route
          path="/admin/proctoring"
          element={
            <AdminOnly>
              <AdminProctoringPage />
            </AdminOnly>
          }
        />

        <Route
          path="/admin/violations"
          element={
            <AdminOnly>
              <AdminViolationsPage />
            </AdminOnly>
          }
        />

        <Route
          path="/admin/reports"
          element={
            <AdminOnly>
              <AdminReportsPage />
            </AdminOnly>
          }
        />

        {/* CANDIDATE */}

        <Route
          path="/candidate/dashboard"
          element={
            <CandidateOnly>
              <CandidateDashboardPage />
            </CandidateOnly>
          }
        />

        <Route
          path="/candidate/exams"
          element={
            <CandidateOnly>
              <CandidateExamsPage />
            </CandidateOnly>
          }
        />

        <Route
          path="/candidate/exams/:examId"
          element={
            <CandidateOnly>
              <CandidateExamPage />
            </CandidateOnly>
          }
        />

        <Route
          path="/candidate/attempts"
          element={
            <CandidateOnly>
              <CandidateAttemptsPage />
            </CandidateOnly>
          }
        />

        <Route
          path="/candidate/attempts/:attemptId"
          element={
            <CandidateOnly>
              <CandidateAttemptResultPage />
            </CandidateOnly>
          }
        />

        <Route
          path="/candidate/results"
          element={
            <CandidateOnly>
              <CandidateResultsPage />
            </CandidateOnly>
          }
        />

        <Route
          path="*"
          element={<LandingPage />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;