import { httpService } from './axios';
const instance = new httpService().getServiceInstance();

export const GSearchAccount = async (project_id) => {
  const { data, status } = await instance.get(`/g-search/${project_id}/property`);
  return { data, status };
};

export const GSearchDisconnect = async (project_id) => {
  const { data, status } = await instance.get(`/g-search/${project_id}/disconnect-property`);
  return { data, status };
};

export const GSearchPropertyStore = async (project_id, formData) => {
  const { data, status } = await instance.post(`/g-search/${project_id}/store-property`, formData);
  return { data, status };
};

export const GSearchPropertyGet = async (project_id) => {
  const { data, status } = await instance.get(`/g-search/${project_id}/selected-property`);
  return { data, status };
};

export const GSearchReport = async (project_id, formData) => {
  const { data, status } = await instance.post(`/g-search/${project_id}/report-data`, formData);
  return { data, status };
};

export const GMetricsReport = async (project_id, formData) => {
  const { data, status } = await instance.post(`/g-search/${project_id}/metrics`, formData);
  return { data, status };
};

export const GSearchMainReport = async (project_id, formData, controller) => {
  const { data, status } = await instance.post(`/g-search/${project_id}/metrics`, formData, { signal: controller.signal });
  return { data, status };
};

export const GscOverview = async () => {
  const { data, status } = await instance.get(`/project-gsc-overview`);
  return { data, status };
};

export const GAdsOverview = async () => {
  const { data, status } = await instance.get(`/project-g-ads-overview`);
  return { data, status };
};

export const GSCGetToken = async (id) => {
  const { data, status } = await instance.get(`/gsc/${id}/connection-flag`);
  return { data, status };
};

export const GSCAuthConnect = async () => {
  const { data, status } = await instance.get(`/gsc-auth-connection`);
  return { data, status };
};

export const GSCCallbackUrl = async (code, project_id) => {
  const { data, status } = await instance.get(`/gsc-callback?code=${code}&projectId=${project_id}`);
  return { data, status };
};

export const GSCCaptain = async (project_id, formData) => {
  const { data, status } = await instance.post(`/gsc/${project_id}/overview-ai`, formData);
  return { data, status };
};