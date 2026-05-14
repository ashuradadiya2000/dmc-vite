import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const MaillistData = async () => {
  const { data, status } = await instance.get("/mail-notification");
  return { data, status };
};

export const AddMailData = async (formData) => {
  const { data, status } = await instance.post("/mail-notification", formData);
  return { data, status };
};

export const UpdateMailData = async (id, formData) => {
  const { data, status } = await instance.post(`/mail-notification/${id}/update`, formData);
  return { data, status };
};

export const MailDataShow = async (id) => {
  const { data, status } = await instance.get(`/mail-notification/${id}`);
  return { data, status };
};

export const DeleteMail = async (id) => {
  const { data, status } = await instance.delete(`/mail-notification/${id}`);
  return { data, status };
};

export const MailStatus = async () => {
  const { data, status } = await instance.get(`/user-mail-status`);
  return { data, status };
};
