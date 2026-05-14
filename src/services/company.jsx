import { httpService } from './axios';
const instance = new httpService().getServiceInstance();

export const getCompany = async () => {
  const { data, status } = await instance.get('/companies');
  return { data, status };
};

export const companyStore = async (formData) => {
  const { data, status } = await instance.post('/companies', formData);
  return { data, status };
};

export const featchCompanyId = async (id) => {
  const { data, status } = await instance.get(`/companies/details/${id}`);
  return { data, status };
};

export const updateCompany = async (id, formData) => {
  const { data, status } = await instance.post(`/companies/update/${id}`, formData);
  return { data, status };
};

export const deleteCompany = async (id) => {
  const { data, status } = await instance.delete(`/companies/destroy/${id}`);
  return { data, status };
};

export const searchCompany = async (search) => {
  const { data, status } = await instance.get(`/companies?search=${search}`);
  return { data, status };
};

export const getAllCompanyList = async () => {
  const { data, status } = await instance.get('/companies?show=true');
  return { data, status };
};
