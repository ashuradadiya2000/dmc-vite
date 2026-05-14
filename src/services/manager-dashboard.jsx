
import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const AgTeamList = async () => {
  const { data, status } = await instance.get(`/ag-team-list`);
  return { data, status };
};

export const GetProjectOverview = async (startDate, endDate, teamId) => {
  const { data, status } = await instance.get(`/ag-team-dash-ovr?startDate=${startDate ?? ''}&endDate=${endDate ?? ''}&teamId=${teamId ?? ''}`);
  return { data, status };
};

export const GetTeamDash = async (payload) => {
  const { data, status } = await instance.post(`/ag-team-dash-data`,payload);
  return { data, status };
};

export const GetTeamAudit = async (teamId) => {
  const { data, status } = await instance.get(`/ag-team-website-audit/${teamId}`);
  return { data, status };
};

export const GetTeamBacklink = async (teamId) => {
  const { data, status } = await instance.get(`/ag-team-backlink-audit/${teamId}`);
  return { data, status };
};

export const GetTeamGa4 = async (teamId) => {
  const { data, status } = await instance.get(`/ag-team-ga4/${teamId}`);
  return { data, status };
};

export const GetTeamGAds = async (teamId) => {
  const { data, status } = await instance.get(`/ag-team-google-ads/${teamId}`);
  return { data, status };
};

export const GetTeamMetaAds = async (teamId) => {
  const { data, status } = await instance.get(`/ag-team-meta-ads/${teamId}`);
  return { data, status };
};

export const GetTeamGsc = async (teamId) => {
  const { data, status } = await instance.get(`/ag-team-gsc/${teamId}`);
  return { data, status };
};

export const GetTeamFacebook = async (teamId) => {
  const { data, status } = await instance.get(`/ag-team-fb-page/${teamId}`);
  return { data, status };
};

export const GetTeamInsta = async (teamId) => {
  const { data, status } = await instance.get(`/ag-team-insta/${teamId}`);
  return { data, status };
};

export const GetTeamLinkedin = async (teamId) => {
  const { data, status } = await instance.get(`/ag-team-linkedin/${teamId}`);
  return { data, status };
};

export const GetTeamYoutube = async (teamId) => {
  const { data, status } = await instance.get(`/ag-team-youtube/${teamId}`);
  return { data, status };
};