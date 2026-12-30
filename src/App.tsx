import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { DemoAppProvider } from './context/DemoAppContext';
import { ToastProvider } from './components/common/ToastProvider';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { DonorLayout } from './layouts/DonorLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { FindDonorsPage } from './pages/public/FindDonorsPage';
import { DonorProfilePage } from './pages/public/DonorProfilePage';
import { DonorRegistrationPage } from './pages/public/DonorRegistrationPage';
import { BloodRequestPage } from './pages/public/BloodRequestPage';
import { EmergencyRequestsPage } from './pages/public/EmergencyRequestsPage';
import { ActivitiesPage } from './pages/public/ActivitiesPage';
import { ActivityDetailPage } from './pages/public/ActivityDetailPage';
import { CampaignsPage } from './pages/public/CampaignsPage';
import { CampaignApplicationPage } from './pages/public/CampaignApplicationPage';
import { BloodAwarenessPage } from './pages/public/BloodAwarenessPage';
import { BloodAwarenessDetailPage } from './pages/public/BloodAwarenessDetailPage';
import { EmergencyPosterPage } from './pages/public/EmergencyPosterPage';
import { BloodReportPage } from './pages/public/BloodReportPage';
import { HospitalsPage } from './pages/public/HospitalsPage';
import { VolunteerPage } from './pages/public/VolunteerPage';
import { AboutPage } from './pages/public/AboutPage';
import { ContactPage } from './pages/public/ContactPage';
import { LegalPage } from './pages/public/LegalPage';

// Auth Pages
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';

// Donor Dashboard Pages
import { DonorOverviewPage } from './pages/donor/DonorOverviewPage';
import { DonorProfileSettingsPage } from './pages/donor/DonorProfileSettingsPage';
import { DonorIdCardPage } from './pages/donor/DonorIdCardPage';
import { DonorDonationsPage } from './pages/donor/DonorDonationsPage';
import { DonorNotificationsPage } from './pages/donor/DonorNotificationsPage';

// Admin Dashboard Pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminDonorsPage } from './pages/admin/AdminDonorsPage';
import { AdminBloodRequestsPage } from './pages/admin/AdminBloodRequestsPage';
import { AdminEmergencyRequestsPage } from './pages/admin/AdminEmergencyRequestsPage';
import { AdminActivitiesPage } from './pages/admin/AdminActivitiesPage';
import { AdminCampaignsPage } from './pages/admin/AdminCampaignsPage';
import { AdminBloodReportsPage } from './pages/admin/AdminBloodReportsPage';
import { AdminVolunteersPage } from './pages/admin/AdminVolunteersPage';
import { AdminBeneficiariesPage } from './pages/admin/AdminBeneficiariesPage';
import { AdminFinancePage } from './pages/admin/AdminFinancePage';
import { AdminDirectoryPage } from './pages/admin/AdminDirectoryPage';
import { AdminGratitudePage } from './pages/admin/AdminGratitudePage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminRemindersPage } from './pages/admin/AdminRemindersPage';
import { AdminAnalyticsPage } from './pages/admin/AdminAnalyticsPage';
import { AdminActivityLogsPage } from './pages/admin/AdminActivityLogsPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <DemoAppProvider>
      <ToastProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Public Website */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/find-donors" element={<FindDonorsPage />} />
              <Route path="/donor/:id" element={<DonorProfilePage />} />
              <Route path="/donor-registration" element={<DonorRegistrationPage />} />
              <Route path="/blood-request" element={<BloodRequestPage />} />
              <Route path="/emergency-requests" element={<EmergencyRequestsPage />} />
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/activities/:slug" element={<ActivityDetailPage />} />
              <Route path="/campaigns" element={<CampaignsPage />} />
              <Route path="/campaign-application" element={<CampaignApplicationPage />} />
              <Route path="/blood-awareness" element={<BloodAwarenessPage />} />
              <Route path="/blood-awareness/:slug" element={<BloodAwarenessDetailPage />} />
              <Route path="/emergency-poster" element={<EmergencyPosterPage />} />
              <Route path="/blood-report" element={<BloodReportPage />} />
              <Route path="/hospitals" element={<HospitalsPage />} />
              <Route path="/volunteer" element={<VolunteerPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<LegalPage mode="privacy" />} />
              <Route path="/terms" element={<LegalPage mode="terms" />} />
            </Route>

            {/* Auth UI */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* Donor Dashboard */}
            <Route path="/donor-dashboard" element={<DonorLayout />}>
              <Route index element={<DonorOverviewPage />} />
              <Route path="profile" element={<DonorProfileSettingsPage />} />
              <Route path="id-card" element={<DonorIdCardPage />} />
              <Route path="donations" element={<DonorDonationsPage />} />
              <Route path="notifications" element={<DonorNotificationsPage />} />
            </Route>

            {/* Admin Dashboard */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboardPage />} />
              <Route path="donors" element={<AdminDonorsPage />} />
              <Route path="blood-requests" element={<AdminBloodRequestsPage />} />
              <Route path="emergency-requests" element={<AdminEmergencyRequestsPage />} />
              <Route path="activities" element={<AdminActivitiesPage />} />
              <Route path="campaigns" element={<AdminCampaignsPage />} />
              <Route path="blood-reports" element={<AdminBloodReportsPage />} />
              <Route path="volunteers" element={<AdminVolunteersPage />} />
              <Route path="beneficiaries" element={<AdminBeneficiariesPage />} />
              <Route path="finance" element={<AdminFinancePage />} />
              <Route path="directory" element={<AdminDirectoryPage />} />
              <Route path="gratitude" element={<AdminGratitudePage />} />
              <Route path="users" element={<AdminUsersPage />} />
              <Route path="reminders" element={<AdminRemindersPage />} />
              <Route path="analytics" element={<AdminAnalyticsPage />} />
              <Route path="activity-logs" element={<AdminActivityLogsPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </DemoAppProvider>
  );
}
