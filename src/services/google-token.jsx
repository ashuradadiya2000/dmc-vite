import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const GoogleList = async () => {
  const { data, status } = await instance.get("/google-token");
  return { data, status };
};

export const AddTokenDetail = async (formData) => {
  const { data, status } = await instance.post("/google-token", formData);
  return { data, status };
};

export const UpdateTokenDetail = async (id, formData) => {
  const { data, status } = await instance.post(`/google-token/${id}/update`, formData);
  return { data, status };
};

export const TokenDataShow = async (id) => {
  const { data, status } = await instance.get(`/google-token/${id}`);
  return { data, status };
};

export const DeleteToken = async (id) => {
  const { data, status } = await instance.delete(`/google-token/${id}`);
  return { data, status };
};
