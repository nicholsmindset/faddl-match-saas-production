import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import LandingPage from './pages/landing';
import ProfileBrowse from './pages/profile-browse';
import ChatInterface from './pages/chat-interface';
import MembershipManagement from './pages/membership-management';
import GuardianPortal from './pages/guardian-portal';
import ProfileDetails from './pages/profile-details';
import UserDashboard from './pages/user-dashboard';
import OnboardingWizard from './pages/onboarding-wizard';
import PaymentSuccessPage from './pages/success';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/profile-browse" element={<ProfileBrowse />} />
        <Route path="/chat-interface" element={<ChatInterface />} />
        <Route path="/membership-management" element={<MembershipManagement />} />
        <Route path="/guardian-portal" element={<GuardianPortal />} />
        <Route path="/profile-details" element={<ProfileDetails />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/onboarding-wizard" element={<OnboardingWizard />} />
        {/* Payment Success/Cancel Routes */}
        <Route path="/success" element={<PaymentSuccessPage />} />
        <Route path="/payment-success" element={<PaymentSuccessPage />} />
        <Route path="/payment-cancel" element={<PaymentSuccessPage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;