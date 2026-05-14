import { httpService } from './axios';
const instance = new httpService().getServiceInstance();

export const userLogin = async (payload) => {
  const { data, status } = await instance.post('/login', payload);
  return { data, status };
};
export const userLoginCms = async (payload) => {
  const { data, status } = await instance.post('/login', payload, {
    headers: {
      'userType': 'cms'
    }
  });
  return { data, status };
};
export const userLogout = async () => {
  const { data, status } = await instance.get('/logout');
  return { data, status };
};

export const userForgetPassword = async (formData) => {
  const { data, status } = await instance.post('/forgot-password', formData);
  return { data, status };
};

export const userRegister = async (formData) => {
  const { data, status } = await instance.post('/register', formData);
  return { data, status };
};

export const userVerificationEmail = async (token) => {
  const { data, status } = await instance.get(`/verification-email?email=${token}`);
  return { data, status };
};

export const sendVerificationEmail = async () => {
  const { data, status } = await instance.get(`/send-verification-email`);
  return { data, status };
};

export const PasswordReset = async (formData) => {
  const { data, status } = await instance.post('/reset-password', formData);
  return { data, status };
};

export const acceptInvitation = async (formData) => {
  const { data, status } = await instance.post(`/accept-invitation`, formData);
  return { data, status };
};

export const SetNeWPassword = async (formData) => {
  const { data, status } = await instance.post('/set-new-password', formData);
  return { data, status };
};

export const CheckWpUser = async () => {
  const { data, status } = await instance.get('/check-user-wp-ai-exists');
  return { data, status };
};