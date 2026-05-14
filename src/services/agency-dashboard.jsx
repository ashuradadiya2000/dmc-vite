
import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const GetClientProfile = async (id) => {
  const { data, status } = await instance.get(`/p-client-profile/overview/${id}/detail`);
  return { data, status };
};

export const UpdateClient = async (id, formData) => {
  const { data, status } = await instance.post(`/p-client-profile/overview/${id}/detail-update`, formData);
  return { data, status };
};

export const UpdateProjectTitle = async (id, formData) => {
  const { data, status } = await instance.post(`/project-detail/${id}/up`, formData);
  return { data, status };
};

export const GetProjectBudget = async (id) => {
  const { data, status } = await instance.get(`/project-budget/${id}`);
  return { data, status };
};

export const BudgetStore = async (formData) => {
  const { data, status } = await instance.post(`/project-budget`, formData);
  return { data, status };
};

export const RenewalStatus = async (id, formData) => {
  const { data, status } = await instance.post(`/project-budget/${id}/up-auto-rec`, formData);
  return { data, status };
};

export const GetBudgetDetail = async (id) => {
  const { data, status } = await instance.get(`/project-budget/${id}/detail`);
  return { data, status };
};

export const BudgetUpdate = async (id, formData) => {
  const { data, status } = await instance.post(`/project-budget/${id}/update`, formData);
  return { data, status };
};

export const BudgetDelete = async (id) => {
  const { data, status } = await instance.delete(`/project-budget/${id}`);
  return { data, status };
};

export const ServiceTeamList = async (formData) => {
  const { data, status } = await instance.post(`/service-team-list`, formData);
  return { data, status };
};

export const GetProjectLabel = async (id) => {
  const { data, status } = await instance.get(`/project-label/${id}`);
  return { data, status };
};

export const LabelStore = async (formData) => {
  const { data, status } = await instance.post(`/project-label`, formData);
  return { data, status };
};

export const GetLabelDetail = async (id) => {
  const { data, status } = await instance.get(`/project-label/${id}/detail`);
  return { data, status };
};

export const LabelUpdate = async (id, formData) => {
  const { data, status } = await instance.post(`/project-label/${id}/update`, formData);
  return { data, status };
};

export const LabelDelete = async (id) => {
  const { data, status } = await instance.delete(`/project-label/${id}`);
  return { data, status };
};

export const GetProjectAssigned = async (id) => {
  const { data, status } = await instance.get(`/project-assigned/${id}/user-list`);
  return { data, status };
};

export const GetProjectChecklist = async (id) => {
  const { data, status } = await instance.get(`/project-checklist/${id}`);
  return { data, status };
};

export const ChecklistStore = async (formData) => {
  const { data, status } = await instance.post(`/project-checklist`, formData);
  return { data, status };
};

export const GetChecklistDetail = async (id) => {
  const { data, status } = await instance.get(`/project-checklist/${id}/detail`);
  return { data, status };
};

export const ChecklistUpdate = async (id, formData) => {
  const { data, status } = await instance.post(`/project-checklist/${id}/update`, formData);
  return { data, status };
};

export const ChecklistDelete = async (id) => {
  const { data, status } = await instance.delete(`/project-checklist/${id}`);
  return { data, status };
};


export const GetProjectAttachmentList = async (id) => {
  const { data, status } = await instance.get(`/project-attachment/${id}`);
  return { data, status };
};

export const AttachmentStore = async (formData) => {
  const { data, status } = await instance.post(`/project-attachment`, formData);
  return { data, status };
};

export const AttachmentDelete = async (id) => {
  const { data, status } = await instance.delete(`/project-attachment/${id}`);
  return { data, status };
};

export const AttachmentDownload = async (id) => {
  const { data, status } = await instance.get(`/project-attachment/${id}/download`);
  return { data, status };
};

export const UserInvitationStore = async (formData) => {
  const { data, status } = await instance.post(`/user-invitation`, formData);
  return { data, status };
};

export const ProjectUserList = async (formData) => {
  const { data, status } = await instance.post(`/project-user-list`, formData);
  return { data, status };
};

export const UserExistsUser = async (formData) => {
  const { data, status } = await instance.post(`/project-not-assign-exists-user`, formData);
  return { data, status };
};

export const UserAssignExistsUser = async (formData) => {
  const { data, status } = await instance.post(`/project-assign-to-exist-user`, formData);
  return { data, status };
};

export const ProjectAssignUserDelete = async (formData) => {
  const { data, status } = await instance.post(`/remove-user-from-project-assign`, formData);
  return { data, status };
};


export const GadsChart = async (id, filterType, dateRange) => {
  const { data, status } = await instance.get(`/agency-das-g-ads/${id}/detail?filterType=${filterType?.toLowerCase() ?? ''}&dateRange=${dateRange?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const GadsTopThree = async (filterType) => {
  const { data, status } = await instance.get(`/agency-das-g-ads-top-three?filterType=${filterType?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const MetaAdsChartData = async (id, filterType, dateRange) => {
  const { data, status } = await instance.get(`/agency-das-meta-ads/${id}/detail?filterType=${filterType?.toLowerCase() ?? ''}&dateRange=${dateRange?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const MetaAdsTopThree = async (filterType) => {
  const { data, status } = await instance.get(`/agency-das-meta-ads-top-three?filterType=${filterType?.toLowerCase() ?? ''}`);
  return { data, status };
};


export const FbChartData = async (id, filterType, dateRange) => {
  const { data, status } = await instance.get(`/agency-das-fb-page/${id}/detail?filterType=${filterType?.toLowerCase() ?? ''}&dateRange=${dateRange?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const FbTopThree = async (filterType) => {
  const { data, status } = await instance.get(`/agency-das-fb-page-top-three?filterType=${filterType?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const InstagramChartData = async (id, filterType, dateRange) => {
  const { data, status } = await instance.get(`/agency-das-instagram/${id}/detail?filterType=${filterType?.toLowerCase() ?? ''}&dateRange=${dateRange?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const InstagramTopThree = async (filterType) => {
  const { data, status } = await instance.get(`/agency-das-instagram-top-three?filterType=${filterType?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const LinkedinChartData = async (id, filterType, dateRange) => {
  const { data, status } = await instance.get(`/agency-das-linkedin/${id}/detail?filterType=${filterType?.toLowerCase() ?? ''}&dateRange=${dateRange?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const LinkedinTopThree = async (filterType) => {
  const { data, status } = await instance.get(`/agency-das-linkedin-top-three?filterType=${filterType?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const YoutubeChartData = async (id, filterType, dateRange) => {
  const { data, status } = await instance.get(`/agency-das-youtube/${id}/detail?filterType=${filterType?.toLowerCase() ?? ''}&dateRange=${dateRange?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const YoutubeTopThree = async (filterType) => {
  const { data, status } = await instance.get(`/agency-das-youtube-top-three?filterType=${filterType?.toLowerCase() ?? ''}`);
  return { data, status };
};
export const AnalyticsChartData = async (id, filterType, dateRange) => {
  const { data, status } = await instance.get(`/agency-das-ga-four/${id}/detail?filterType=${filterType?.toLowerCase() ?? ''}&dateRange=${dateRange?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const AnalyticsTopThree = async (filterType) => {
  const { data, status } = await instance.get(`/agency-das-ga-four-top-three?filterType=${filterType?.toLowerCase() ?? ''}`);
  return { data, status };
};
export const GscChartData = async (id, filterType, dateRange) => {
  const { data, status } = await instance.get(`/agency-das-gsc/${id}/detail?filterType=${filterType?.toLowerCase() ?? ''}&dateRange=${dateRange?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const GscTopThree = async (filterType) => {
  const { data, status } = await instance.get(`/agency-das-gsc-top-three?filterType=${filterType?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const KeywordChartData = async (id, filterType, dateRange) => {
  const { data, status } = await instance.get(`/agency-das-kr/${id}/detail?filterType=${filterType?.toLowerCase() ?? ''}&dateRange=${dateRange?.toLowerCase() ?? ''}`);
  return { data, status };
};

export const KeywordTopThree = async (filterType) => {
  const { data, status } = await instance.get(`/agency-das-kr-top-three?filterType=${filterType?.toLowerCase() ?? ''}`);
  return { data, status };
};


export const GetUsersCount = async () => {
  const { data, status } = await instance.get(`/agency-das-users-count`);
  return { data, status };
};

export const GetIncomeCount = async (startDate, endDate) => {
  const { data, status } = await instance.get(`/agency-das-income?startDate=${startDate ?? ''}&endDate=${endDate ?? ''}`);
  return { data, status };
};

export const GetTeamMember = async (startDate, endDate) => {
  const { data, status } = await instance.get(`/agency-das-teams?startDate=${startDate ?? ''}&endDate=${endDate ?? ''}`);
  return { data, status };
};

export const ProjectCountOverview = async (startDate, endDate) => {
  const { data, status } = await instance.get(`/agency-das-projects-count-overview?startDate=${startDate ?? ''}&endDate=${endDate ?? ''}`);
  return { data, status };
};

export const GetBlogList = async (formData) => {
  const { data, status } = await instance.post(`https://online.dmcockpit.com/backend/api/blog-list`, formData);
  return { data, status };
};

export const StoreBillings = async (formData) => {
  const { data, status } = await instance.post(`/store-agency-dashboard-billing`, formData);
  return { data, status };
};

export const getBillindDetails = async () => {
  const { data, status } = await instance.get(`/get-agency-dashboard-billing`);
  return { data, status };
};

export const GetRevenueServices = async (startDate, endDate) => {
  const { data, status } = await instance.get(`/ag-dash-services?startDate=${startDate ?? ''}&endDate=${endDate ?? ''}`);
  return { data, status };
};

export const GetAgProjectOverview = async (startDate, endDate) => {
  const { data, status } = await instance.get(`/ag-dash-project-overview?startDate=${startDate ?? ''}&endDate=${endDate ?? ''}`);
  return { data, status };
};

export const GetAgProjectHealth = async () => {
  const { data, status } = await instance.get(`/ag-dash-project-health`);
  return { data, status };
};

export const GetAgRevenue = async (startDate, endDate) => {
  const { data, status } = await instance.get(`/ag-dash-revenue?startDate=${startDate ?? ''}&endDate=${endDate ?? ''}`);
  return { data, status };
};

export const GetAgUnassignedRevenue = async () => {
  const { data, status } = await instance.get(`/ag-dash-unassigned-rev`);
  return { data, status };
};

export const GetAgUpComingRevenue = async () => {
  const { data, status } = await instance.get(`/ag-dash-project-upcoming-revenue`);
  return { data, status };
};

export const GetAgTeamInsight = async (startDate, endDate) => {
  const { data, status } = await instance.get(`/ag-dash-team-project-insight?startDate=${startDate ?? ''}&endDate=${endDate ?? ''}`);
  return { data, status };
};

export const GetAgTeamMemberList = async (id) => {
  const { data, status } = await instance.get(`/team-member/${id}/list`);
  return { data, status };
};

export const GetAgProjectAnalytic = async (startDate, endDate) => {
  const { data, status } = await instance.get(`/ag-dash-project-analytic?startDate=${startDate ?? ''}&endDate=${endDate ?? ''}`);
  return { data, status };
};

export const AssignManagerProject = async (projectId, formData) => {
  const { data, status } = await instance.post(`/assign-manager-to-project/${projectId}`, formData);
  return { data, status };
};

export const AgHealthStatus = async (projectId, formData) => {
  const { data, status } = await instance.post(`/project-health-status/${projectId}/update`, formData);
  return { data, status };
};

export const AgencyDetails = async () => {
  const { data, status } = await instance.get(`/agency-details`);
  return { data, status };
};

export const GetProjectComments = async (projectId) => {
  const { data, status } = await instance.get(`/project-comments/${projectId}`);
  return { data, status };
};

export const AddProjectComments = async (formData) => {
  const { data, status } = await instance.post(`/project-comment`, formData);
  return { data, status };
};

export const ShowComments = async (id) => {
  const { data, status } = await instance.get(`/project-comment/${id}/show`);
  return { data, status };
};

export const UpdateComments = async (id, payload) => {
  const { data, status } = await instance.post(`/project-comment/${id}/update`, payload);
  return { data, status };
};

export const DeleteProjectComments = async (projectId) => {
  const { data, status } = await instance.delete(`/project-comment/${projectId}/delete`);
  return { data, status };
};

export const GetComments = async (noteType) => {
  const { data, status } = await instance.get(`/comments?noteType=${noteType ?? ''}`);
  return { data, status };
};

export const GetCommentsPinned = async (id) => {
  const { data, status } = await instance.get(`/project-comment/${id}/pinned-status`);
  return { data, status };
};

export const GetRecProjects = async (startDate, endDate, overviewKey, teamId) => {
  const params = {};

  if (startDate) params.startDate = startDate;
  if (endDate) params.endDate = endDate;
  if (overviewKey) params.overviewKey = overviewKey;
  if (teamId) params.teamId = teamId;

  const { data, status } = await instance.get('/ag-dash-over-chart-projects', { params });
  return { data, status };
};

export const GetAgTeamMember = async (id) => {
  const { data, status } = await instance.get(`/ag-team-member/${id}/insight`);
  return { data, status };
};

export const GetHealthProjects = async (healthKey) => {
  const { data, status } = await instance.get(`/ag-dash-project-health-list?healthKey=${healthKey ?? ''}`);
  return { data, status };
};

export const GetProjectsRevenueServices = async (startDate, endDate, serviceKey) => {
  const { data, status } = await instance.get(`/ag-dash-service-project-list?startDate=${startDate ?? ''}&endDate=${endDate ?? ''}&serviceKey=${serviceKey ?? ''}`);
  return { data, status };
};

export const GetTeamProject = async (startDate, endDate, teamId) => {
  const { data, status } = await instance.get(`/ag-dash-team-project-list?startDate=${startDate ?? ''}&endDate=${endDate ?? ''}&teamId=${teamId ?? ''}`);
  return { data, status };
};

export const GetProjectAnalytics = async (payload) => {
  const { data, status } = await instance.post(`/ag-dash-project-any-list`, payload);
  return { data, status };
};