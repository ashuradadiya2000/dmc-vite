import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const AuditHealthScore = async (id) => {
  const { data, status } = await instance.get(`/client-dashboard/${id}/audit-health-score`);
  return { data, status };
};

export const KeywordRankingList = async (id, formdata) => {
  const { data, status } = await instance.post(`/client-dashboard/${id}/keyword-ranking`, formdata);
  return { data, status };
};

export const SeoNotification = async (id) => {
  const { data, status } = await instance.get(`/client-dashboard/${id}/seo-notification`);
  return { data, status };
};