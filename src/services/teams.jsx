import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const GetTeamsList = async () => {
  const { data, status } = await instance.get("/teams");
  return { data, status };
};

export const AddTeamsList = async (formData) => {
  const { data, status } = await instance.post("/teams", formData);
  return { data, status };
};

export const DetailsTeamsList = async (id) => {
  const { data, status } = await instance.get(`/teams/${id}`);
  return { data, status };
};

export const UpdateTeamsList = async (id, formData) => {
  const { data, status } = await instance.post(`/teams/${id}/update`, formData);
  return { data, status };
};

export const DeleteTeamsList = async (id) => {
  const { data, status } = await instance.delete(`/teams/${id}/delete`);
  return { data, status };
};

export const GetTeamsServices = async () => {
  const { data, status } = await instance.get("/teams-services");
  return { data, status };
};