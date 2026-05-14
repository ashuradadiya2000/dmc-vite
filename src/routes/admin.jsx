import { lazy } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import usePermission from '../helper/usePermission';
const NotesDashboard = lazy(() => import('../pages/Notes/comments-section'));
const UserNotes = lazy(() => import('../pages/Notes'));
const CrmEditPageLayout = lazy(() => import('../pages/CRM/CrmOverview/component/custom-layout'));
const AgencyDashboardPageSection = lazy(() => import('../pages/AgencyDashboard/index-new'));
const AddLeadsPage = lazy(() => import('../pages/CRM/CrmOverview/component/leads/add-leads'));
const CrmPage = lazy(() => import('../pages/CRM/CrmOverview'));
const AccountManagerSection = lazy(() => import('../pages/AccountManager'));
const OptimizationsPage = lazy(() => import('../pages/Seo/components/optimizations-new'));
const ReportPage = lazy(() => import('../pages/Report'));
const CreateReport = lazy(() => import('../pages/Report/create-report'));
const Company = lazy(() => import('../pages/Company'));
const ChatbotAi = lazy(() => import('../pages/Chatbot-ai'));
const SubscriptionPlan = lazy(() => import('../pages/SubscriptionPlanList'));
const KeywordRankingReport = lazy(() => import('../pages/KeywordRanking/Report'));
const Competitor = lazy(() => import('../pages/KeywordRanking/Competitor'));
const KeywordResearch = lazy(() => import('../pages/KeywordResearch'));
const SeoOnPage = lazy(() => import('../pages/Seo'));
const OnpageConnection = lazy(() => import('../pages/Seo/Onpage-Seo'));
const GoogleConsolePage = lazy(() => import('../pages/Analytics/google-console'));
const InternalLinking = lazy(() => import('../pages/Seo/components/pages/InternalLinking'));
const SocialLinking = lazy(() => import('../pages/Seo/components/pages/SocialLinking'));
const ExternalLinking = lazy(() => import('../pages/Seo/components/pages/ExternalLink'));
const Optimizations = lazy(() => import('../pages/Seo/components/optimizations'));
const ResetPassword = lazy(() => import('../pages/auth/reset-password'));
const VerifyEmail = lazy(() => import('../pages/auth/verify-email'));
const VerifyFbMeta = lazy(() => import('../pages/PerformaceMarketing/facebook-page/verification-fb-meta'));
const DashboardPage = lazy(() => import('../pages/Dashboard-page'));
const ProfileManageMent = lazy(() => import('../pages/ProfileManagements'));
const AcceptInvitation = lazy(() => import('../pages/auth/accept-invitation'));
const LogoutWithToken = lazy(() => import('../pages/auth/logout-with-token'));
const SetNewPassword = lazy(() => import('../pages/auth/set-new-password'));
const InstaInsightsPage = lazy(() => import('../pages/SocialMedia/instagram/insights'));
const FbInsights = lazy(() => import('../pages/SocialMedia/facebook/insights'));
const FbSchedulingPage = lazy(() => import('../pages/SocialMedia/facebook/scheduling'));
const VerifyGoogleAnalytics = lazy(() => import('../pages/Analytics/google-analytics/verification-analytics'));
const GoogleAdsPageList = lazy(() => import('../pages/PerformaceMarketing/google-ads-page_new'));
const VerifyGoogleAds = lazy(() => import('../pages/PerformaceMarketing/google-ads-page_new/verification-googleads'));
const BacklinkPage = lazy(() => import('../pages/Backlink'));
const LinkedInInsightsPage = lazy(() => import('../pages/SocialMedia/linkedIn/insights'));
const AllConnections = lazy(() => import('../pages/All-Connections'));
const PaymentPage = lazy(() => import('../pages/Payment'));
const BacklinkDashboardPage = lazy(() => import('../pages/Backlink/backlink-dashboard'));
const YouTubePage = lazy(() => import('../pages/SocialMedia/Youtube'));
const Layout = lazy(() => import('../Layout'));
const ApiDocumentation = lazy(() => import('../pages/CRM/Api-documetion'));
const InquiryTable = lazy(() => import('../pages/CRM/Inquiry/Inquiry'));
const AuditPage = lazy(() => import('../pages/WebsiteAudit'));
const AnalyticsPage = lazy(() => import('../pages/Analytics/google-analytics'));
const FaceBookPage = lazy(() => import('../pages/PerformaceMarketing/facebook-page'));
const KeywordRankingSummary = lazy(() => import('../pages/KeywordRanking/Summary'));
const KeywordRankingDetail = lazy(() => import('../pages/KeywordRanking/Details'));
const AuditDashboardPage = lazy(() => import('../pages/WebsiteAudit/audit-dashboard'));
const AnalyticsDashboardPage = lazy(() => import('../pages/Analytics/google-analytics/analytics-dashboard'));
const ConsoleDashboardPage = lazy(() => import('../pages/Analytics/google-console/console-dashboard'));
const GAdsDashboardPage = lazy(() => import('../pages/PerformaceMarketing/google-ads-page_new/google-ads-dashboard'));
const RankingDashboardPage = lazy(() => import('../pages/KeywordRanking/ranking-dashboard'));
const FbMetaDashboardPage = lazy(() => import('../pages/PerformaceMarketing/facebook-page/fbmeta-dashboard'));
const FacebookDashboardPage = lazy(() => import('../pages/SocialMedia/facebook/facebook-dashboard'));
const InstagramDashboardPage = lazy(() => import('../pages/SocialMedia/instagram/instagram-dashboard'));
const LinkedinDashboardPage = lazy(() => import('../pages/SocialMedia/linkedIn/linkedin-dashboard'));
const YoutubeDashboardPage = lazy(() => import('../pages/SocialMedia/Youtube/youtube-dashboard'));
const ClientDashboard = lazy(() => import('../pages/ClientSideDashboard'));
const CompetitiveResearch = lazy(() => import("../pages/CompetitiveResearch"));

const AdminRoutes = () => {
  const { userPermissions, role, redirectPId } = useSelector((state) => state?.user);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { hasPermissions } = usePermission(userPermissions);
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const planSrc = search.get('src');
  const planOffer = search.get('offer');
  const planUserType = search.get('userType');
  const path_name = search.get('path_name');
  const managerRole = (role === 'manager' && userPermissions?.includes('manager_dashboard'));
  const dashboardPath = userInfo?.email_verified_at ? managerRole ? "/manager-dashboard" : "/projects-dashboard" : "/welcome-dm-cockpit";
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {userInfo?.email_verified_at && managerRole ? <Route path="/" element={<AccountManagerSection />} /> : <Route path="/" element={<AgencyDashboardPageSection />} />}
        <Route path="/companys" element={<Company />} />
        {userInfo?.email_verified_at ? <Route path="/edit-profile" element={<ProfileManageMent />} /> : <Route path="/welcome-dm-cockpit" element={<ProfileManageMent />} />}
        <Route path="/subscription-plan" element={<SubscriptionPlan />} />
        <Route path="/keyword-research" element={<KeywordResearch />} />
        {hasPermissions(['manager_dashboard']) && <Route path="/manager-dashboard" element={<AccountManagerSection />} />}
        {hasPermissions(['competitive_research']) && <Route path="/competitive-research" element={<CompetitiveResearch />} />}
        <Route path="/project/:id/on-page-seo" element={<SeoOnPage />} />
        <Route path="/project/:id/onpage-seo" element={<OnpageConnection />} />
        <Route path="/project/:id/internal-link" element={<InternalLinking />} />
        <Route path="/project/:id/social-link" element={<SocialLinking />} />
        <Route path="/project/:id/external-link" element={<ExternalLinking />} />
        <Route path="/project/:id/optimizations-page" element={<Optimizations />} />
        <Route path="/project/:id/optimizations-pagev1" element={<OptimizationsPage />} />
        <Route path="/verification-fb-callback" element={<VerifyFbMeta />} />
        {hasPermissions(['notes']) && <Route path="/project/:id/notes" element={<UserNotes />} />}
        <Route path="/project/:id/connections" element={<AllConnections />} />
        <Route path="/project/:id/client-dashboard" element={<ClientDashboard />} />
        {hasPermissions(['keyword_ranking', 'view_keyword_ranking']) && <>
          <Route path='/project/:id/summary' element={<KeywordRankingSummary />} />
          <Route path="/project/:id/report" element={<KeywordRankingReport />} />
          <Route path="/project/:id/competitor" element={<Competitor />} />
          <Route path="/project/:id/detail" element={<KeywordRankingDetail />} />
        </>}
        {hasPermissions(['google_ads']) && <Route path="/project/:id/google-ads" element={<GoogleAdsPageList />} />}
        {hasPermissions(['facebook_ads']) && <Route path="/project/:id/facebook" element={<FaceBookPage />} />}
        {hasPermissions(['google_analytics']) && <Route path="/project/:id/google-analytics" element={<AnalyticsPage />} />}
        {hasPermissions(['gsc']) && <Route path="/project/:id/google-console" element={<GoogleConsolePage />} />}
        {hasPermissions(['facebook']) && <Route path="/project/:id/facebook-insights" element={<FbInsights />} />}
        {hasPermissions(['planner', 'view_planner']) && <Route path="/project/:id/fb-scheduling" element={<FbSchedulingPage />} />}
        {hasPermissions(['instagram']) && <Route path="/project/:id/ins-insights" element={<InstaInsightsPage />} />}
        {hasPermissions(['linkedin']) && <Route path="/project/:id/linkedin-insights" element={<LinkedInInsightsPage />} />}
        {hasPermissions(['youtube']) && <Route path="/project/:id/youtube" element={<YouTubePage />} />}
        {hasPermissions(['website_audit', 'view_website_audit']) && <Route path="/project/:id/seo-audit" element={<AuditPage />} />}
        {hasPermissions(['website_audit', 'view_website_audit']) && <Route path="/audit-dashboard" element={<AuditDashboardPage />} />}
        {hasPermissions(['backlinks', 'view_backlinks']) && <Route path="/project/:id/backlink" element={<BacklinkPage />} />}
        {hasPermissions(['backlinks', 'view_backlinks']) && <Route path="/backlink-dashboard" element={<BacklinkDashboardPage />} />}
        {hasPermissions(['google_analytics']) && <Route path="/analytics-dashboard" element={<AnalyticsDashboardPage />} />}
        {hasPermissions(['gsc']) && <Route path="/console-dashboard" element={<ConsoleDashboardPage />} />}
        {hasPermissions(['google_ads']) && <Route path="/google-ads-dashboard" element={<GAdsDashboardPage />} />}
        {hasPermissions(['keyword_ranking', 'view_keyword_ranking']) && <Route path="/ranking-dashboard" element={<RankingDashboardPage />} />}
        {hasPermissions(['facebook_ads']) && <Route path="/fbmeta-dashboard" element={<FbMetaDashboardPage />} />}
        {hasPermissions(['facebook']) && <Route path="/facebook-dashboard" element={<FacebookDashboardPage />} />}
        {hasPermissions(['instagram']) && <Route path="/instagram-dashboard" element={<InstagramDashboardPage />} />}
        {hasPermissions(['linkedin']) && <Route path="/linkedin-dashboard" element={<LinkedinDashboardPage />} />}
        {hasPermissions(['youtube']) && <Route path="/youtube-dashboard" element={<YoutubeDashboardPage />} />}
        {hasPermissions(['notes']) && <Route path="/note-dashboard" element={<NotesDashboard />} />}
        {hasPermissions(['inquiry', 'view_inquiry']) ? <>
          <Route path="/project/:id/api-documentation" element={<ApiDocumentation />} />
          <Route path="/project/:id/inquiry" element={<InquiryTable />} />
          <Route path="/project/:id/crm" element={<CrmPage />} />
          <Route path="/project/:id/add-lead" element={<AddLeadsPage />} />
          <Route path="/project/:id/edit-page-layout" element={<CrmEditPageLayout />} />
        </> : ''}
        {hasPermissions(['agency_dashboard']) && <Route path="/agency-dashboard" element={<AgencyDashboardPageSection />} />}
        <Route path={dashboardPath} element={managerRole ? <AccountManagerSection /> : <AgencyDashboardPageSection />} />
        {hasPermissions(['dm_captain_ai']) && <Route path="/chatbot-ai" element={<ChatbotAi />} />}
        {hasPermissions(['reports']) ? <>
          <Route path="/report-page" element={<ReportPage />} />
          <Route path="/create-report" element={<CreateReport />} />
          <Route path="/update-report/:report_id" element={<CreateReport />} />
        </> : ''}
        <Route path="/reset-password/:token/:email" element={<ResetPassword />} />
        <Route path="/verification-email/:token" element={<VerifyEmail />} />
        <Route path="/verification-googleads" element={<VerifyGoogleAds />} />
        <Route path="/verification-ga-callback" element={<VerifyGoogleAnalytics />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/dashboard-page" element={<DashboardPage />} />
        <Route path="*" element={redirectPId && role === 'client' ? <Navigate to={`/project/${btoa(redirectPId)}/client-dashboard`} /> : path_name ? <Navigate to={`/projects-dashboard?src=${planSrc ?? ''}&offer=${planOffer ?? ''}&userType=${planUserType ?? ''}&path_name=${path_name ?? ''}`} /> : managerRole ? <Navigate to={`/manager-dashboard`} /> : <Navigate to={`/projects-dashboard`} />} />
      </Route>
      <Route path="/accept-invitation/:email" element={<AcceptInvitation />} />
      <Route path="/user-logout/:token" element={<LogoutWithToken />} />
      {/* <Route path="/set-new-password/:id" element={<SetNewPassword />} /> */}
      <Route path="/set-new-password" element={<SetNewPassword />} />
    </Routes>
  );
}

export default AdminRoutes;