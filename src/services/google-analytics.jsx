import { httpService } from './axios';
const instance = new httpService().getServiceInstance();

export const GaGetToken = async (project_id) => {
  const { data, status } = await instance.get(`/ga-re-token/${project_id}`);
  return { data, status };
};

export const GoogleAuthConnect = async () => {
  const { data, status } = await instance.get(`/redirect-to-google-auth`);
  return { data, status };
};

export const GaCallbackUrl = async (code, project_id) => {
  const { data, status } = await instance.get(`/ga-callback-url?code=${code}&projectId=${project_id}`);
  return { data, status };
};

export const GaAccountProperty = async (project_id) => {
  const { data, status } = await instance.get(`/ga-account-and-property/${project_id}`);
  return { data, status };
};

export const GaAccountDashboardProperty = async (project_id, controller) => {
  const { data, status } = await instance.get(`/ga-account-and-property/${project_id}`, { signal: controller.signal });
  return { data, status };
};

export const GaDisconnectAccount = async (project_id) => {
  const { data, status } = await instance.get(`/ga-re-token/${project_id}/disconnect`);
  return { data, status };
};

export const GaPropertyStore = async (project_id, formData) => {
  const { data, status } = await instance.post(`/ga-selected-ac-pr/${project_id}`, formData);
  return { data, status };
};

export const GaPropertyGet = async (project_id) => {
  const { data, status } = await instance.get(`/ga-selected-ac-pr/${project_id}`);
  return { data, status };
};

export const GaMetrics = async (formData) => {
  const { data, status } = await instance.post(`/ga-metrics`, formData);
  return { data, status };
};
export const GaMainMetrics = async (formData, controller) => {
  const { data, status } = await instance.post(`/ga-metrics`, formData, { signal: controller.signal });
  return { data, status };
};

export const GaChannelGroup = async (formData) => {
  const { data, status } = await instance.post(`/ga-default-channel-group`, formData);
  return { data, status };
};

export const GaConversion = async (formData) => {
  const { data, status } = await instance.post(`/ga-conversion`, formData);
  return { data, status };
};

export const GaCountries = async (formData) => {
  const { data, status } = await instance.post(`/ga-countries`, formData);
  return { data, status };
};

export const GaDevice = async (formData) => {
  const { data, status } = await instance.post(`/ga-device`, formData);
  return { data, status };
};

export const GaBrowser = async (formData) => {
  const { data, status } = await instance.post(`/ga-browser`, formData);
  return { data, status };
};

export const GaLandingPage = async (formData) => {
  const { data, status } = await instance.post(`/ga-landing-page`, formData);
  return { data, status };
};

export const GaSourceMedium = async (formData) => {
  const { data, status } = await instance.post(`/ga-source-or-medium`, formData);
  return { data, status };
};

export const GaCampaignAds = async (formData) => {
  const { data, status } = await instance.post(`/ga-google-ads-campaign`, formData);
  return { data, status };
};

export const GaOverview = async () => {
  const { data, status } = await instance.get(`/project-ga-4-overview`);
  return { data, status };
};

export const GaAccountMainProperty = async (project_id, controller) => {
  const { data, status } = await instance.get(`/ga-account-and-property/${project_id}`, { signal: controller.signal });
  return { data, status };
};

export const Ga4Captain = async (project_id, formData) => {
  const { data, status } = await instance.post(`/ga-four/${project_id}/overview-ai`, formData);
  return { data, status };
};