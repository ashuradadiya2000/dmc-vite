import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const getProjectList = async (value, search, page) => {
  const { data, status } = await instance.get(`/project-detail?per_page=${value ?? ''}&search=${search ?? ''}&page=${page ?? ''}`);
  return { data, status };
};

export const addProject = async (payload) => {
  const { data, status } = await instance.post(`/project-detail`, payload);
  return { data, status };
};

export const fetchProjectId = async (id) => {
  const { data, status } = await instance.get(`/project-detail/${id}`);
  return { data, status };
};
export const projectUpdate = async (id, payload) => {
  const { data, status } = await instance.post(`/project-detail/update/${id}`, payload);
  return { data, status };
};

export const getAllProjectList = async () => {
  const { data, status } = await instance.get('/sidebar-project-list');
  return { data, status };
};
export const deleteProject = async (id) => {
  const { data, status } = await instance.delete(`/project-detail/${id}`);
  return { data, status };
};

export const DemoProjectDelete = async () => {
  const { data, status } = await instance.get(`/destroy-demo-acc-project`);
  return { data, status };
};

export const ProjectCountryList = async (id) => {
  const { data, status } = await instance.get(`/project-country-items/${id}`);
  return { data, status };
};

export const changeProjectStatus = async (id, formData) => {
  const { data, status } = await instance.post(`/project-details-is-active/${id}`, formData);
  return { data, status };
};
// export const SearchProject = async (value,search,page) => {
//     const { data, status } = await instance.get(`/project-detail?per_page=${value}&search=${search}&page=${page}`);
//     return { data, status };
// };

export const ProjectPagination = async (url, value, search) => {
  const { data, status } = await instance.get(`${url}?search=${search ?? ''}&per_page=${value ?? ''}`);
  return { data, status };
};

// export const ProjectOverviews = async (value, search, page, sortOrder, sortColumn, startDate, endDate) => {
//   const { data, status } = await instance.get(`/overviews?per_page=${value ?? ''}&search=${search ?? ''}&page=${page ?? ''}&sortOrder=${sortOrder ?? ''}&sortColumn=${sortColumn ?? ''}&startDate=${startDate ?? ''}&endDate=${endDate ?? ''}`);
//   return { data, status };
// };

export const ProjectOverviews = async (payload) => {
  const { data, status } = await instance.post(`/overviews`, payload);
  return { data, status };
};

export const ProjectAllConnection = async (id) => {
  const { data, status } = await instance.get(`/project-connection/${id}/flags`);
  return { data, status };
};

export const ProjectTrashedList = async () => {
  const { data, status } = await instance.get(`/trashed-project-list`);
  return { data, status };
};

export const ProjectRestoreRequest = async (formData) => {
  const { data, status } = await instance.post(`/project-restore-request`, formData);
  return { data, status };
};

export const ProjectRestoreMain = async (formData) => {
  const { data, status } = await instance.post(`/project-restore`, formData);
  return { data, status };
};

export const ProjectForceDelete = async (project_id) => {
  const { data, status } = await instance.get(`/project/${project_id}/force-delete`);
  return { data, status };
};