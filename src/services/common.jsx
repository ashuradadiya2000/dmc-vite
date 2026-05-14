import { httpService, authHttpService } from './axios';

const instance = new httpService().getServiceInstance();

export const getAllCountryList = async () => {
  const { data, status } = await instance.get('/country-list');
  return { data, status };
};

export const stateList = async (country_Id) => {
  const { data, status } = await instance.get(`/state-list?country_id=${country_Id}`);
  return { data, status };
};

// export const getAllClient = async (value, search, page, sortColumn, sortOrder) => {
//   const { data, status } = await instance.get(`/dashboard?per_page=${value ?? ''}&search=${search ?? ''}&page=${page ?? ''}&sortColumn=${sortColumn ?? ''}&sortOrder=${sortOrder ?? ''}`);
//   return { data, status };
// };

export const getAllClient = async (value, search, page, sortColumn, sortOrder) => {
  const params = {};

  if (value) params.per_page = value;
  if (search) params.search = search;
  if (page) params.page = page;
  if (sortColumn) params.sortColumn = sortColumn;
  if (sortOrder) params.sortOrder = sortOrder;

  const { data, status } = await instance.get('/dashboard', { params });
  return { data, status };
};


export const GetStatus = async () => {
  const { data, status } = await instance.get('/dashboard-client');
  return { data, status };
};

export const allClientPagination = async (page) => {
  const { data, status } = await instance.get(`/dashboard?page=${page}`);
  return { data, status };
};

export const googleLoginUser = async (formData) => {
  const { data, status } = await authHttpService.post('/login-with-google', formData);
  return { data, status };
};

export const googleLoginUserCms = async (formData) => {
  const { data, status } = await authHttpService.post('/login-with-google', formData, {
    headers: {
      'userType': 'cms'
    }
  });
  return { data, status };
};

export const clientActive = async (id) => {
  const { data, status } = await instance.get(`/client-user/${id}/is-active`);
  return { data, status };
};

export const clientDelete = async (id) => {
  const { data, status } = await instance.delete(`/user/${id}/destroy`);
  return { data, status };
};

export const stateLocationList = async (sort_code, search) => {
  const { data, status } = await instance.get(`/location?country_code=${sort_code}&search=${search}`);
  return { data, status };
};

export const GetLocationList = async (search) => {
  const { data, status } = await instance.get(`/get-location?search=${search}`);
  return { data, status };
};

export const UserDashboardActive = async (id) => {
  const { data, status } = await instance.get(`/account-suspend/${id}`);
  return { data, status };
};

// export const KeywordPlanner = async (region_id,keywords) => {
//   const { data, status } = await instance.get(`/keyword-planner?region_id=${region_id}&keywords=${keywords}`);
//   return { data, status };
// };
export const KeywordPlanner = async (payload) => {
  const { data, status } = await instance.post(`/keyword-planner`, payload);
  return { data, status };
};

export const ProjectSubUser = async (user_id, projectId) => {
  const { data, status } = await instance.get(`/sub-user/${user_id}/list?pId=${projectId ?? ''}`);
  return { data, status };
};

export const ProjectAssignUser = async (project_id, payload) => {
  const { data, status } = await instance.post(`/project-assign/${project_id}/users`, payload);
  return { data, status };
};

export const GetDashboardColumns = async () => {
  const { data, status } = await instance.get(`/superadmin-dashboard-columns`);
  return { data, status };
};

export const DashboardColumns = async (payload) => {
  const { data, status } = await instance.patch(`/superadmin-dashboard-columns`, payload);
  return { data, status };
};

export const TeamsDelete = async (payload) => {
  const { data, status } = await instance.post(`/project-remove-from-teams`, payload);
  return { data, status };
};