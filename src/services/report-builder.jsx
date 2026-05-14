import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const ReportBuilderStore = async (payload) => {
  const { data, status } = await instance.post("/report-builder", payload);
  return { data, status };
};

export const GetReportBuilder = async () => {
  const { data, status } = await instance.get("/report-builder");
  return { data, status };
};

export const GetReportBuilderDetails = async (id) => {
  const { data, status } = await instance.get(`/report-builder/${id}/detail`);
  return { data, status };
};

export const UpdateReportBuilder = async (id, payload) => {
  const { data, status } = await instance.post(`/report-builder/${id}/update`, payload);
  return { data, status };
};

export const DeleteReport = async (id) => {
  const { data, status } = await instance.delete(`/report-builder/${id}`);
  return { data, status };
};


export const RankMetrics = async (payload) => {
  const { data, status } = await instance.post("/rb-rank-metrics", payload);
  return { data, status };
};

export const RankAllKeywords = async (payload) => {
  const { data, status } = await instance.post("/rb-all-keywords", payload);
  return { data, status };
};

export const ReportPdfGen = async (id) => {
  const { data, status } = await instance.get(`/report-builder/${id}/pdf-gen`);
  return { data, status };
};

export const ReportGadsOverview = async (payload) => {
  const { data, status } = await instance.post("/rb-gads-overview", payload);
  return { data, status };
};

export const ReportGadsCampaigns = async (payload) => {
  const { data, status } = await instance.post("/rb-gads-campaigns", payload);
  return { data, status };
};

export const ReportGadsKeywords = async (payload) => {
  const { data, status } = await instance.post("/rb-gads-keywords", payload);
  return { data, status };
};

export const ReportGadsCities = async (payload) => {
  const { data, status } = await instance.post("/rb-gads-cities", payload);
  return { data, status };
};

export const ReportGadsDevices = async (payload) => {
  const { data, status } = await instance.post("/rb-gads-devices", payload);
  return { data, status };
};