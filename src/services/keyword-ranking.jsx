import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();


export const getCountriesList = async (id) => {
    const { data, status } = await instance.get(`/project-detail/${id}/country`);
    return { data, status };
};

export const addKeywords = async (payload) => {
    const { data, status } = await instance.post('/project-detail/summary', payload);
    return { data, status };
};

export const getKeywordsSearch = async (id, formdata, search) => {
    const { data, status } = await instance.post(`/project-detail/${id}/keyword-index?search=${search}`, formdata);
    return { data, status };
};

export const getSummaryChart = async (id, payload) => {
    const { data, status } = await instance.post(`/project-detail/${id}/summary-chart`, payload);
    return { data, status };
};

export const getKeywordsRankingSummary = async (id, formdata) => {
    const { data, status } = await instance.post(`/project-detail/${id}/summary-index`, formdata);
    return { data, status };
}
export const getKeywordsList = async (id, formdata) => {
    const { data, status } = await instance.post(`/project-detail/${id}/keyword-index`, formdata);
    return { data, status };
};

export const getAvailableDate = async (id, formdata) => {
    const { data, status } = await instance.post(`/project-detail/${id}/available-dates`, formdata);
    return { data, status };
};

export const DeleteKeyword = async (id, payload) => {
    const { data, status } = await instance.post(`/project-detail/${id}/delete-keyword`, payload);
    return { data, status };
};

export const addGroupKeyworsInGroup = async (id, payload) => {
    const { data, status } = await instance.post(`/project-detail/${id}/group-keyword`, payload);
    return { data, status };
};

export const addTagKeywors = async (id, payload) => {
    const { data, status } = await instance.post(`/project-detail/${id}/tag-keyword`, payload);
    return { data, status };
};

export const addTargetUrlKeywors = async (id, payload) => {
    const { data, status } = await instance.post(`/project-detail/${id}/target-url-keyword`, payload);
    return { data, status };
};

export const AddKeywords = async (id, payload) => {
    const { data, status } = await instance.post(`/project-detail/${id}/keyword`, payload);
    return { data, status };
};

export const KeywordTopPositions = async (id, payload) => {
    const { data, status } = await instance.post(`/project-detail/${id}/keyword-index`, payload);
    return { data, status };
};

export const userReportSetting = async (payload) => {
    const { data, status } = await instance.post(`/user-report-setting`, payload);
    return { data, status };
};

export const userReportUpdate = async (id) => {
    const { data, status } = await instance.get(`/user-report-setting/${id}`);
    return { data, status };
};

export const SerpPositionChart = async (id, formdata) => {
    const { data, status } = await instance.post(`/project-detail/${id}/serp-in-feature`, formdata);
    return { data, status };
};

export const PositionChartData = async (id, formdata) => {
    const { data, status } = await instance.post(`/project-detail/${id}/chart`, formdata);
    return { data, status };
};

export const addSubmitCompetitor = async (id, payload) => {
    const { data, status } = await instance.post(`/project-detail/${id}/keyword-competitor`, payload);
    return { data, status };
};

export const GetCompetitors = async (id) => {
    const { data, status } = await instance.get(`/project-detail/${id}/get-competitors`);
    return { data, status };
};

export const CompetitorListData = async (id, formdata) => {
    const { data, status } = await instance.post(`/project-detail/${id}/keyword-competitor-index`, formdata);
    return { data, status };
};
export const getCompetitorSearch = async (id, formdata, search) => {
    const { data, status } = await instance.post(`/project-detail/${id}/keyword-competitor-index?search=${search}`, formdata);
    return { data, status };
};

export const CompetitorCount = async (id) => {
    const { data, status } = await instance.get(`/competitors-count/${id}`);
    return { data, status };
};

export const KeywordsRecheck = async (id, payload) => {
    const { data, status } = await instance.post(`/project-detail/${id}/recheck-keywords`, payload);
    return { data, status };
};

export const KeywordRankingCount = async () => {
    const { data, status } = await instance.get(`/created-keyword-count`);
    return { data, status };
};

export const ProjectGroups = async (id) => {
    const { data, status } = await instance.get(`/project/${id}/keyword-groups`);
    return { data, status };
};

export const CompetitorsDetail = async (id) => {
    const { data, status } = await instance.get(`/competitor/${id}/detail`);
    return { data, status };
};

export const CompetitorsUpdate = async (id, formdata) => {
    const { data, status } = await instance.post(`/competitor/${id}/update`, formdata);
    return { data, status };
};

export const CompetitorsDelete = async (id) => {
    const { data, status } = await instance.delete(`/competitor/${id}/delete`);
    return { data, status };
};

export const RankingOverview = async (value, search, page, sortOrder) => {
    const { data, status } = await instance.get(`/project-ranking-overview?per_page=${value ?? ''}&search=${search ?? ''}&page=${page ?? ''}&sortOrder=${sortOrder ?? ''}`);
    return { data, status };
};

export const KeywordSuggestion = async (id) => {
    const { data, status } = await instance.get(`/keyword-suggestion/${id}`);
    return { data, status };
};

export const RankingCaptain = async (project_id, formData) => {
  const { data, status } = await instance.post(`/ranking/${project_id}/ai-overview`, formData);
  return { data, status };
};