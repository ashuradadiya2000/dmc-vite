import { lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Projects from "../pages/Projects";
const BillingUserDetails = lazy(() => import("../pages/Dashboard/components/billing-details"));
const AuditUserDetails = lazy(() => import("../pages/WebsiteAudit/audit-user-details"));
const BackLinksUserDetails = lazy(() => import("../pages/Backlink/backlink-user-details"));
// const Projects = lazy(() => import("../pages/Projects"));
const UserPermissionsAccess = lazy(() => import("../pages/UserPermissions"));
const ClientDashboard = lazy(() => import("../pages/ClientSideDashboard"));
const Dashboard = lazy(() => import("../pages/Dashboard"));
const CreatePlan = lazy(() => import("../pages/CreatePlans"));
const Coupon = lazy(() => import("../pages/Coupon"));
const UpdatePlans = lazy(() => import("../pages/CreatePlans/Updateplan"));
const UserTransaction = lazy(() => import("../pages/Dashboard/components/user-transaction"));
const CreatePlanFeatures = lazy(() => import("../pages/CreatePlanFeatures"));
const UserLoginHistory = lazy(() => import("../pages/Dashboard/components/user-login-history"));
const GoogleToken = lazy(() => import("../pages/GoogleToken"));
const KeywordRankingReport = lazy(() => import("../pages/KeywordRanking/Report"));
const Competitor = lazy(() => import("../pages/KeywordRanking/Competitor"));
const KeywordRankingDetail = lazy(() => import("../pages/KeywordRanking/Details"));
const ProfileManageMent = lazy(() => import("../pages/ProfileManagements"));
const FaceBookPage = lazy(() => import('../pages/PerformaceMarketing/facebook-page'));
const SeoOnPage = lazy(() => import('../pages/Seo'));
const OnpageConnection = lazy(() => import('../pages/Seo/Onpage-Seo'));
const AnalyticsPage = lazy(() => import('../pages/Analytics/google-analytics'));
const GoogleConsolePage = lazy(() => import('../pages/Analytics/google-console'));
const Layout = lazy(() => import('../Layout'));
const FbInsights = lazy(() => import("../pages/SocialMedia/facebook/insights"));
const FbSchedulingPage = lazy(() => import("../pages/SocialMedia/facebook/scheduling"));
const InstaInsightsPage = lazy(() => import("../pages/SocialMedia/instagram/insights"));
const InternalLinking = lazy(() => import("../pages/Seo/components/pages/InternalLinking"));
const SocialLinking = lazy(() => import("../pages/Seo/components/pages/SocialLinking"));
const ExternalLinking = lazy(() => import("../pages/Seo/components/pages/ExternalLink"));
const Optimizations = lazy(() => import("../pages/Seo/components/optimizations"));
const GoogleAdsPageList = lazy(() => import("../pages/PerformaceMarketing/google-ads-page_new"));
const LinkedInInsightsPage = lazy(() => import("../pages/SocialMedia/linkedIn/insights"));
const AllConnections = lazy(() => import("../pages/All-Connections"));
const BacklinkPage = lazy(() => import("../pages/Backlink"));
const WhatsappPlan = lazy(() => import("../pages/WpCreatePlans"));
const WpKeyUpdate = lazy(() => import("../pages/WpCreatePlans/wp-key"));
const AuditPage = lazy(() => import("../pages/WebsiteAudit"));
const ProjectRestore = lazy(() => import("../pages/ProjectRestore"));
const CompetitiveFailedApis = lazy(() => import("../pages/CompetitiveFailedApis"));
const KeywordRankingSummary = lazy(() => import('../pages/KeywordRanking/Summary'));
const ApiDocumentation = lazy(() => import('../pages/CRM/Api-documetion'));
const InquiryTable = lazy(() => import('../pages/CRM/Inquiry/Inquiry'));
const SuperAdmin = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects-dashboard" element={<Projects />} />
        <Route path="/edit-profile" element={<ProfileManageMent />} />
        <Route path="/create-plan" element={<CreatePlan />} />
        <Route path="/wp-plan" element={<WhatsappPlan />} />
        <Route path="/wp-keys" element={<WpKeyUpdate />} />
        <Route path="/google-token" element={<GoogleToken />} />
        <Route path="/coupon" element={<Coupon />} />
        <Route path="/user-permissions" element={<UserPermissionsAccess />} />
        <Route path="/trash-project" element={<ProjectRestore />} />
        <Route path="/competitive-failed-apis" element={<CompetitiveFailedApis />} />
        <Route path="/website-audit-page" element={<AuditUserDetails />} />
        <Route path="/backlink-page" element={<BackLinksUserDetails />} />
        <Route path="/billing-page" element={<BillingUserDetails />} />
        <Route path="/edit-plan/:plan_id" element={<UpdatePlans />} />
        <Route path="/transaction-history/:user_id/:fullName" element={<UserTransaction />} />
        <Route path="/user-login-history/:user_id/:fullName" element={<UserLoginHistory />} />
        <Route path="/create-plan-features" element={<CreatePlanFeatures />} />
        <Route path="/project/:id/client-dashboard" element={<ClientDashboard />} />
        <Route path="/project/:id/summary" element={<KeywordRankingSummary />} />
        <Route path="/project/:id/report" element={<KeywordRankingReport />} />
        <Route path="/project/:id/competitor" element={<Competitor />} />
        <Route path="/project/:id/detail" element={<KeywordRankingDetail />} />
        {/* <Route path="/project/:id/google-ads" element={<GoogleAdsPage/>} /> */}
        <Route path="/project/:id/seo-audit" element={<AuditPage />} />
        <Route path="/project/:id/google-ads" element={<GoogleAdsPageList />} />
        <Route path="/project/:id/facebook" element={<FaceBookPage />} />
        <Route path="/project/:id/facebook-insights" element={<FbInsights />} />
        <Route path="/project/:id/fb-scheduling" element={<FbSchedulingPage />} />
        <Route path="/project/:id/ins-insights" element={<InstaInsightsPage />} />
        <Route path="/project/:id/linkedin-insights" element={<LinkedInInsightsPage />} />
        <Route path="/project/:id/on-page-seo" element={<SeoOnPage />} />
        <Route path="/project/:id/connections" element={<AllConnections />} />
        <Route path="/project/:id/backlink" element={<BacklinkPage />} />
        <Route path="/project/:id/onpage-seo" element={<OnpageConnection />} />
        <Route path="/project/:id/internal-link" element={<InternalLinking />} />
        <Route path="/project/:id/social-link" element={<SocialLinking />} />
        <Route path="/project/:id/external-link" element={<ExternalLinking />} />
        <Route path="/project/:id/optimizations-page" element={<Optimizations />} />
        <Route path="/project/:id/google-analytics" element={<AnalyticsPage />} />
        <Route path="/project/:id/google-console" element={<GoogleConsolePage />} />
        <Route path="/project/:id/api-documentation" element={<ApiDocumentation />} />
        <Route path="/project/:id/inquiry" element={<InquiryTable />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Route>
    </Routes>
  );
};

export default SuperAdmin;
