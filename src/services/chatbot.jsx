import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const WhatsappSubList = async () => {
  const { data, status } = await instance.get("/v2-whatsapp-sub-list");
  return { data, status };
};

export const WhatsappProjectList = async () => {
  const { data, status } = await instance.get("/project-wp-ai-list");
  return { data, status };
};

export const WhatsappProjectListStore = async (payload) => {
  const { data, status } = await instance.post("/project-wp-ai-list-store", payload);
  return { data, status };
};

export const WhatsappNumbersStore = async (formData) => {
  const { data, status } = await instance.post("/project-wp-ai-numbers-store", formData);
  return { data, status };
};

export const WpProjectDestroy = async (projectId) => {
  const { data, status } = await instance.get(`/get-wp-ai-project-destroy?projectId=${projectId}`);
  return { data, status };
};

export const WpFeaturesList = async () => {
  const { data, status } = await instance.get(`/get-wp-ai-features-list`);
  return { data, status };
};

export const GetWpProjectList = async () => {
  const { data, status } = await instance.get('/wp-project-list');
  return { data, status };
};