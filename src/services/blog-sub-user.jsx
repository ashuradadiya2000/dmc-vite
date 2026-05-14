import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const BlogSubUsers = async () => {
  const { data, status } = await instance.get("/cms-sub-users");
  return { data, status };
};

export const AddSubUsers = async (payload) => {
  const { data, status } = await instance.post("/cms-sub-users", payload);
  return { data, status };
};

export const UpdateSubUser = async (id, payload) => {
  const { data, status } = await instance.post(`/cms-sub-user/${id}/update`, payload);
  return { data, status };
};

export const BlogSubUserDetails = async (id) => {
  const { data, status } = await instance.get(`/cms-sub-user/${id}/detail`);
  return { data, status };
};

export const DeleteSubUser = async (id) => {
  const { data, status } = await instance.delete(`/cms-sub-user/${id}/destroy`);
  return { data, status };
};

export const BlogAuthorsList = async () => {
  const { data, status } = await instance.get(`/author-list`);
  return { data, status };
};