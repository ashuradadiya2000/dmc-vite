import { httpService } from './axios';
const instance = new httpService().getServiceInstance();

export const profileDetail = async () => {
  const { data, status } = await instance.get('/user-profile');
  return { data, status };
};

export const updateProfileDetail = async (formData) => {
  const { data, status } = await instance.post('/user-profile', formData);
  return { data, status };
};

export const UpdateProfileImage = async (formData) => {
  const { data, status } = await instance.post('/up-user-img', formData);
  return { data, status };
};

export const UpdateAgencyLogo = async (formData) => {
  const { data, status } = await instance.post('/update-agency-img', formData);
  return { data, status };
};

export const profilePasswordReset = async (payload) => {
  const { data, status } = await instance.post('/password-reset', payload);
  return { data, status };
};

export const deactivatedAccount = async (id) => {
  const { data, status } = await instance.get(`/active-deactivated-account/${id}`);
  return { data, status };
};

export const KeywordReached = async () => {
  const { data, status } = await instance.get('/keyword-reached');
  return { data, status };
};

export const RefreshKey = async () => {
  const { data, status } = await instance.get('/refresh-api-key');
  return { data, status };
};