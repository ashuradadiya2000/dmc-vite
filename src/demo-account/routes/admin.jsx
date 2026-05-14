import React, { lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
const Layout = lazy(() => import( '../Layout'));
const KeywordRankingDetail = lazy(() => import( '../pages/KeywordRanking/Details'));
const FbInsights = lazy(() => import( '../pages/SocialMedia/facebook/insights'));
const InstaInsightsPage = lazy(() => import( '../pages/SocialMedia/instagram/insights'));
const LinkedInInsightsPage = lazy(() => import( '../pages/SocialMedia/linkedIn/insights'));
const YouTubePage = lazy(() => import( '../pages/SocialMedia/Youtube'));
const FbSchedulingPage = lazy(() => import( '../pages/SocialMedia/facebook/scheduling'));
const BacklinkPage = lazy(() => import( '../pages/Backlink'));
const AuditPage = lazy(() => import( '../pages/WebsiteAudit'));
const RankingDashboardPage = lazy(() => import( '../pages/KeywordRanking/ranking-dashboard'));
const BacklinkDashboardPage = lazy(() => import( '../pages/Backlink/backlink-dashboard'));
const FacebookDashboardPage = lazy(() => import( '../pages/SocialMedia/facebook/facebook-dashboard'));
const AuditDashboardPage = lazy(() => import( '../pages/WebsiteAudit/audit-dashboard'));
const FaceBookPage = lazy(() => import( '../pages/PerformaceMarketing/facebook-page'));
const AnalyticsPage = lazy(() => import( '../pages/Analytics/google-analytics'));
const GoogleConsolePage = lazy(() => import( '../pages/Analytics/google-console'));
const GoogleAdsPageList = lazy(() => import( '../pages/PerformaceMarketing/google-ads-page_new'));
const KeywordRankingReport = lazy(() => import( '../pages/KeywordRanking/Report'));
const KeywordRankingSummary = lazy(() => import( '../pages/KeywordRanking/Summary'));
const Competitor = lazy(() => import( '../pages/KeywordRanking/Competitor'));
const YoutubeDashboardPage = lazy(() => import( '../pages/SocialMedia/Youtube/youtube-dashboard'));
const InstagramDashboardPage = lazy(() => import( '../pages/SocialMedia/instagram/instagram-dashboard'));
const LinkedinDashboardPage = lazy(() => import( '../pages/SocialMedia/linkedIn/linkedin-dashboard'));
const GAdsDashboardPage = lazy(() => import( '../pages/PerformaceMarketing/google-ads-page_new/google-ads-dashboard'));
const AnalyticsDashboardPage = lazy(() => import( '../pages/Analytics/google-analytics/analytics-dashboard'));
const ConsoleDashboardPage = lazy(() => import( '../pages/Analytics/google-console/console-dashboard'));
const FbMetaDashboardPage = lazy(() => import( '../pages/PerformaceMarketing/facebook-page/fbmeta-dashboard'));
const PaymentPage = lazy(() => import( '../pages/Payment'));
const ProjectTable = lazy(() => import( '../pages/WhatsappAI/project-table'));
const ProjectModal = lazy(() => import( '../pages/WhatsappAI/project-modal'));
const ProfileManageMent = lazy(() => import( '../pages/ProfileManagements'));
const AllProjectsDashboard = lazy(() => import( '../pages/All-Projects'));
const ClientDashboardDemo = lazy(() => import( '../pages/ClientSideDashboard'));
const AllConnections = lazy(() => import( '../pages/All-Connections'));
const LoginWithToken = lazy(() => import( '../../pages/auth/login-with-token'));
const ClientSignup = lazy(() => import( '../../pages/auth/client-signup'));
const LoginWithGoogle = lazy(() => import( '../../pages/auth/login-with-google'));
const ResetPassword = lazy(() => import( '../../pages/auth/reset-password'));
const LogoutWithToken = lazy(() => import( '../../pages/auth/logout-with-token'));
const SetNewPassword = lazy(() => import( '../../pages/auth/set-new-password'));
const VerifyEmail = lazy(() => import( '../../pages/auth/verify-email'));
const AcceptInvitation = lazy(() => import( '../../pages/auth/accept-invitation'));
const DemoAccountLogin = lazy(() => import( '../../pages/auth/demo-account-login'));
const InquiryTable = lazy(() => import( '../pages/CRM/Inquiry/Inquiry'));
const ApiDocumentation = lazy(() => import( '../pages/CRM/Api-documetion'));
const AgencyDashboardPage = lazy(() => import( '../pages/AgencyDashboard'));

const AdminDemoRoutes = () => {
  return (
    <Routes>
      <Route path='/verification-email/:token' element={<VerifyEmail />} />
      <Route path='/accept-invitation/:email' element={<AcceptInvitation />} />
      <Route path='/reset-password/:token/:email' element={<ResetPassword />} />
      <Route path='/set-new-password/:id' element={<SetNewPassword />} />
      <Route path='/user/:token/:userRoles/:userPermissions' element={<LoginWithToken />} />
      <Route path='/user-logout/:token' element={<LogoutWithToken />} />
      <Route path='/client-signup' element={<ClientSignup />} />
      <Route path='/login-google' element={<LoginWithGoogle />} />
      <Route path='/demo-login' element={<DemoAccountLogin />} />
      <Route path="/demo" element={<Layout />}>
        <Route path="edit-profile" element={<ProfileManageMent />} />
        <Route path="/demo/project/:id/detail" element={<KeywordRankingDetail />} />
        <Route path="/demo/project/:id/report" element={<KeywordRankingReport />} />
        <Route path="/demo/project/:id/summary" element={<KeywordRankingSummary />} />
        <Route path="/demo/project/:id/competitor" element={<Competitor />} />
        <Route path="/demo/project/:id/facebook-insights" element={<FbInsights />} />
        <Route path="/demo/project/:id/fb-scheduling" element={<FbSchedulingPage />} />
        <Route path="/demo/project/:id/ins-insights" element={<InstaInsightsPage />} />
        <Route path="/demo/project/:id/linkedin-insights" element={<LinkedInInsightsPage />} />
        <Route path="/demo/project/:id/youtube" element={<YouTubePage />} />
        <Route path="/demo/project/:id/backlink" element={<BacklinkPage />} />
        <Route path="/demo/project/:id/seo-audit" element={<AuditPage />} />
        <Route path="/demo/project/:id/facebook" element={<FaceBookPage />} />
        <Route path="/demo/project/:id/google-analytics" element={<AnalyticsPage />} />
        <Route path="/demo/project/:id/google-console" element={<GoogleConsolePage />} />
        <Route path="/demo/project/:id/google-ads" element={<GoogleAdsPageList />} />
        <Route path="/demo/project/:id/connections" element={<AllConnections />} />
        <Route path="/demo/project/:id/client-dashboard" element={<ClientDashboardDemo />} />
        <Route path="/demo/project/:id/api-documentation" element={<ApiDocumentation />} />
        <Route path="/demo/project/:id/inquiry" element={<InquiryTable />} />
        <Route path="/demo/projects-dashboard" element={<AllProjectsDashboard />} />
        <Route path="/demo/ranking-dashboard" element={<RankingDashboardPage />} />
        <Route path="/demo/backlink-dashboard" element={<BacklinkDashboardPage />} />
        <Route path="/demo/facebook-dashboard" element={<FacebookDashboardPage />} />
        <Route path="/demo/audit-dashboard" element={<AuditDashboardPage />} />
        <Route path="/demo/youtube-dashboard" element={<YoutubeDashboardPage />} />
        <Route path="/demo/google-ads-dashboard" element={<GAdsDashboardPage />} />
        <Route path="/demo/analytics-dashboard" element={<AnalyticsDashboardPage />} />
        <Route path="/demo/console-dashboard" element={<ConsoleDashboardPage />} />
        <Route path="/demo/fbmeta-dashboard" element={<FbMetaDashboardPage />} />
        <Route path="/demo/instagram-dashboard" element={<InstagramDashboardPage />} />
        <Route path="/demo/linkedin-dashboard" element={<LinkedinDashboardPage />} />
        <Route path="/demo/payment" element={<PaymentPage />} />
        <Route path="/demo/chatbot-project" element={<ProjectTable />} />
        <Route path="/demo/chatbot-project-modal" element={<ProjectModal />} />
        <Route path="/demo/agency-dashboard" element={<AgencyDashboardPage />} />
        <Route path="*" element={<Route path="*" element={<Navigate to="/demo/projects-dashboard" />} />} />
      </Route>
      <Route path="*" element={<Navigate to="/demo/projects-dashboard" />} />
    </Routes>
  );
}

export default AdminDemoRoutes;